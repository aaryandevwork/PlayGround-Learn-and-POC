import { matchedData } from "express-validator";
import Question from "../models/question.model.js";
import mongoose from "mongoose";
import Submission from "../models/submission.model.js";
import { getNextQuestionNumber } from "../utils/numberGenerator.js";

export const createQuestions = async (req, res) => {
  try {
    const data = matchedData(req, {
      locations: ["body"],
    });

    // 1. Check duplicate question
    const existingQuestion = await Question.findOne({
      title: data.title,
      type: data.type,
    });

    if (existingQuestion) {
      return res.status(409).json({
        success: false,
        message: "Question with this title and type already exists",
      });
    }

    // 2. Validate question before generating number
    const validationQuestion = new Question({
      ...data,
      questionNumber: 0,
    });

    await validationQuestion.validate();

    // 3. Generate next global question number
    const questionNumber = await getNextQuestionNumber();

    // 4. Save question with generated number
    const question = await Question.create({
      ...data,
      questionNumber,
    });

    // 5. Send response
    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: {
        _id: question._id,
        questionNumber: question.questionNumber,
        title: question.title,
        type: question.type,
        difficulty: question.difficulty,
        description: question.description,
        points: question.points,
        isPublished: question.isPublished,
        createdAt: question.createdAt,
      },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Question validation failed",
        errors: Object.values(error.errors).map((item) => item.message),
      });
    }

    console.error("Create question error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create question",
    });
  }
};

export const getQuestions = async (req, res) => {
  try {
    const {
      type,
      difficulty,
      search,
      status,
      userStatus,
      page = 1,
      limit = 10,
    } = req.query;

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));

    const validTypes = ["python", "sql"];
    const validDifficulties = ["easy", "medium", "hard"];
    const validStatuses = ["published", "draft"];
    const validUserStatuses = ["solved", "attempted", "not-started"];

    // Validate filters
    if (type && !validTypes.includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question type",
      });
    }

    if (difficulty && !validDifficulties.includes(difficulty)) {
      return res.status(400).json({
        success: false,
        message: "Invalid difficulty",
      });
    }

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question status",
      });
    }

    if (userStatus && !validUserStatuses.includes(userStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user status",
      });
    }

    // Base question filter
    const filter = {};

    // Students can see only published questions
    if (req.user.role !== "admin") {
      filter.isPublished = true;
    }

    if (type) {
      filter.type = type;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    // Search in both title and description
    // Search in title, description and question number
    if (search?.trim()) {
      const searchTerm = search.trim();

      const escapedSearch = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      const searchConditions = [
        { title: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ];

      // Support Q-0012 and 12 formats
      const questionNumber = searchTerm.match(/^(?:Q-)?0*(\d+)$/i);

      if (questionNumber) {
        searchConditions.push({
          questionNumber: Number(questionNumber[1]),
        });
      }

      filter.$or = searchConditions;
    }

    // Admin publication status filter
    if (req.user.role === "admin" && status) {
      filter.isPublished = status === "published";
    }

    // Student progress filter
    let solvedQuestionIds = new Set();
    let attemptedQuestionIds = new Set();
    let submittedQuestionIds = new Set();

    if (req.user.role !== "admin") {
      const userId = req.user?.userId;

      const progress = await Submission.aggregate([
        {
          $match: {
            user: new mongoose.Types.ObjectId(userId),
          },
        },
        {
          $group: {
            _id: "$question",
            hasAccepted: {
              $max: {
                $cond: [{ $eq: ["$verdict", "ACCEPTED"] }, 1, 0],
              },
            },
          },
        },
      ]);

      for (const item of progress) {
        const questionId = item._id.toString();

        submittedQuestionIds.add(questionId);

        if (item.hasAccepted) {
          solvedQuestionIds.add(questionId);
        } else {
          attemptedQuestionIds.add(questionId);
        }
      }

      // Apply progress filter before pagination
      if (userStatus === "solved") {
        filter._id = { $in: [...solvedQuestionIds] };
      }

      if (userStatus === "attempted") {
        filter._id = { $in: [...attemptedQuestionIds] };
      }

      if (userStatus === "not-started") {
        filter._id = { $nin: [...submittedQuestionIds] };
      }
    }

    // Fetch questions and count in parallel
    const [questions, totalQuestions] = await Promise.all([
      Question.find(filter)
        .select("-testCases -sqlTestCases")
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize)
        .lean(),

      Question.countDocuments(filter),
    ]);

    // Attach student progress to each question
    const formattedQuestions = questions.map((question) => {
      let progressStatus = "not-started";

      const questionId = question._id.toString();

      if (solvedQuestionIds.has(questionId)) {
        progressStatus = "solved";
      } else if (attemptedQuestionIds.has(questionId)) {
        progressStatus = "attempted";
      }

      return {
        ...question,
        userStatus: progressStatus,
      };
    });

    return res.status(200).json({
      success: true,
      count: formattedQuestions.length,
      totalQuestions,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalQuestions / pageSize),
      data: formattedQuestions,
    });
  } catch (error) {
    console.error("Get questions error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch questions",
    });
  }
};

export const updateQuestionPublishStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isPublished } = req.body;

    if (typeof isPublished !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isPublished must be a boolean",
      });
    }

    const question = await Question.findByIdAndUpdate(
      id,
      { isPublished },
      { new: true, runValidators: true },
    ).select("_id title type difficulty isPublished");

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: isPublished
        ? "Question published successfully"
        : "Question unpublished successfully",
      data: question,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    console.error("Update publish status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update question publish status",
    });
  }
};

export const getQuestionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await Question.findById(id).select(
      "-testCases -sqlTestCases",
    );

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    if (req.user.role !== "admin" && !question.isPublished) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: question,
    });
  } catch (error) {
    console.error("getQuestionById error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAdminQuestionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await Question.findById(id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: question,
    });
  } catch (error) {
    console.error("Get admin question error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch question",
    });
  }
};

export const updateQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Allowed fields
    const allowedFields = [
      "title",
      "type",
      "difficulty",
      "description",
      "examples",
      "constraints",
      "starterCode",
      "testCases",
      "sqlTestCases",
      "sampleSetupSql",
      "points",
      "isPublished",
    ];

    // 2. Reject unknown fields
    const invalidFields = Object.keys(req.body).filter(
      (field) => !allowedFields.includes(field),
    );

    if (invalidFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid fields provided",
        fields: invalidFields,
      });
    }

    // 3. Reject empty update
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update",
      });
    }

    // 4. Find existing question
    const question = await Question.findById(id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    // 5. Check duplicate title + type
    const newTitle = req.body.title ?? question.title;
    const newType = req.body.type ?? question.type;

    const normalizedTitle = newTitle.trim();

    const duplicateQuestion = await Question.findOne({
      _id: { $ne: question._id },
      title: {
        $regex: `^${escapeRegex(normalizedTitle)}$`,
        $options: "i",
      },
      type: newType,
    });

    if (duplicateQuestion) {
      return res.status(409).json({
        success: false,
        message: "Question with this title and type already exists",
      });
    }

    // 6. Update only allowed fields
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        question.set(field, req.body[field]);
      }
    }

    // 7. Validate final question structure
    if (question.type === "python") {
      if (!question.testCases || question.testCases.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Python questions must have at least one test case",
        });
      }

      if (
        question.sqlTestCases?.length > 0 ||
        question.sampleSetupSql?.trim()
      ) {
        return res.status(400).json({
          success: false,
          message: "Python questions cannot contain SQL-specific fields",
        });
      }
    }

    if (question.type === "sql") {
      if (!question.sampleSetupSql?.trim()) {
        return res.status(400).json({
          success: false,
          message: "SQL questions must have sample setup SQL",
        });
      }

      if (!question.sqlTestCases || question.sqlTestCases.length === 0) {
        return res.status(400).json({
          success: false,
          message: "SQL questions must have at least one SQL test case",
        });
      }

      if (question.testCases?.length > 0) {
        return res.status(400).json({
          success: false,
          message: "SQL questions cannot contain Python test cases",
        });
      }
    }

    // 8. Run Mongoose schema validation
    await question.validate();

    // 9. Save updated question
    await question.save();

    return res.status(200).json({
      success: true,
      message: "Question updated successfully",
      data: question,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Question validation failed",
        errors: Object.values(error.errors).map((item) => item.message),
      });
    }

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    console.error("Update question error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update question",
    });
  }
};

export const deleteQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Validate question ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    // 2. Check whether question exists
    const question = await Question.findById(id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    // 3. Delete all submissions related to this question
    const deletedSubmissions = await Submission.deleteMany({
      question: question._id,
    });

    // 4. Delete the question
    await Question.deleteOne({
      _id: question._id,
    });

    // 5. Send response
    return res.status(200).json({
      success: true,
      message: "Question and related submissions deleted successfully",
      data: {
        _id: question._id,
        questionNumber: question.questionNumber,
        title: question.title,
        deletedSubmissions: deletedSubmissions.deletedCount,
      },
    });
  } catch (error) {
    console.error("Delete question error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete question",
    });
  }
};

export const getQuestionStats = async (req, res) => {
  try {
    const userId = req.user.userId;

    // 1. Count all published questions
    const totalQuestions = await Question.countDocuments({
      isPublished: true,
    });

    // 2. Get each question attempted by the current student
    const progress = await Submission.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(userId),
        },
      },
      {
        $group: {
          _id: "$question",
          hasAccepted: {
            $max: {
              $cond: [{ $eq: ["$verdict", "ACCEPTED"] }, 1, 0],
            },
          },
        },
      },
    ]);

    // 3. Get only published questions from these submissions
    const questionIds = progress.map((item) => item._id);

    const publishedQuestions = await Question.find({
      _id: { $in: questionIds },
      isPublished: true,
    })
      .select("_id")
      .lean();

    const publishedQuestionIds = new Set(
      publishedQuestions.map((question) => question._id.toString()),
    );

    // 4. Calculate completed and attempted counts
    let completed = 0;
    let attempted = 0;

    for (const item of progress) {
      const questionId = item._id.toString();

      if (!publishedQuestionIds.has(questionId)) continue;

      if (item.hasAccepted) {
        completed++;
      } else {
        attempted++;
      }
    }

    return res.status(200).json({
      success: true,
      data: {
        totalQuestions,
        completed,
        attempted,
      },
    });
  } catch (error) {
    console.error("Get question stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch question statistics",
    });
  }
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const importQuestions = async (req, res) => {
  try {
    const { questions } = req.body;

    const imported = [];
    const failed = [];
    const duplicates = [];

    for (const [index, question] of questions.entries()) {
      // 1. Check validation errors for this question
      const validationErrors = req.importValidationErrors?.[index];

      if (validationErrors?.length) {
        failed.push({
          index,
          title: question?.title || null,
          errors: validationErrors,
        });

        continue;
      }

      // 2. Normalize title
      const normalizedTitle = question.title.trim();

      // 3. Check duplicate in database
      const existingQuestion = await Question.findOne({
        title: {
          $regex: `^${escapeRegex(normalizedTitle)}$`,
          $options: "i",
        },
        type: question.type,
      });

      if (existingQuestion) {
        duplicates.push({
          index,
          title: normalizedTitle,
          type: question.type,
          reason: "Question with this title and type already exists",
        });

        continue;
      }

      // 4. Prepare allowed question fields
      const questionData = {
        title: normalizedTitle,
        type: question.type,
        difficulty: question.difficulty ?? "easy",
        description: question.description.trim(),
        examples: question.examples,
        constraints: question.constraints ?? [],
        starterCode: question.starterCode ?? "",
        points: question.points ?? 10,
        isPublished: question.isPublished ?? false,
      };

      // Add Python-specific fields
      if (question.type === "python") {
        questionData.testCases = question.testCases;
      }

      // Add SQL-specific fields
      if (question.type === "sql") {
        questionData.sampleSetupSql = question.sampleSetupSql;
        questionData.sqlTestCases = question.sqlTestCases;
      }

      try {
        // 5. Validate question before allocating a number
        const validationQuestion = new Question({
          ...questionData,
          questionNumber: 0,
        });

        await validationQuestion.validate();

        // 6. Generate global question number
        const questionNumber = await getNextQuestionNumber();

        // 7. Save question with generated number
        const createdQuestion = await Question.create({
          ...questionData,
          questionNumber,
        });

        imported.push({
          index,
          _id: createdQuestion._id,
          questionNumber: createdQuestion.questionNumber,
          title: createdQuestion.title,
          type: createdQuestion.type,
        });
      } catch (error) {
        failed.push({
          index,
          title: normalizedTitle,
          errors: [
            {
              message:
                error.name === "ValidationError"
                  ? Object.values(error.errors)
                      .map((item) => item.message)
                      .join(", ")
                  : "Failed to save question",
            },
          ],
        });
      }
    }

    // 8. Return import summary
    return res.status(200).json({
      success: true,
      message: "Question import completed",
      summary: {
        total: questions.length,
        imported: imported.length,
        failed: failed.length,
        duplicates: duplicates.length,
      },
      data: {
        imported,
        failed,
        duplicates,
      },
    });
  } catch (error) {
    console.error("Import questions error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to import questions",
    });
  }
};

export const exportQuestions = async (req, res) => {
  try {
    const { type = "all", download = "false" } = req.query;
    const isDownload = download === "true";

    // Validate question type
    if (!["all", "python", "sql"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Type must be all, python, or sql",
      });
    }

    // Pagination
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      200,
      Math.max(1, parseInt(req.query.limit, 10) || 100),
    );

    const skip = (page - 1) * limit;

    // Build filter
    const filter = {};

    if (type !== "all") {
      filter.type = type;
    }

    // Fetch questions and total count
    const questionsQuery = Question.find(filter)
      .select(
        "title type difficulty description examples constraints starterCode testCases sampleSetupSql sqlTestCases points questionNumber",
      )
      .sort({ createdAt: -1, _id: 1 });

    if (!isDownload) {
      questionsQuery.skip(skip).limit(limit);
    }

    const [questions, total] = await Promise.all([
      questionsQuery.lean(),
      Question.countDocuments(filter),
    ]);

    const exportData = questions.map((question) => {
      const commonData = {
        title: question.title,
        type: question.type,
        difficulty: question.difficulty,
        description: question.description,

        examples: (question.examples || []).map(
          ({ input, output, explanation }) => ({
            input,
            output,
            ...(explanation !== undefined && { explanation }),
          }),
        ),

        constraints: question.constraints,
        points: question.points,
        questionNumber: question.questionNumber,
      };

      if (question.type === "python") {
        return {
          ...commonData,
          starterCode: question.starterCode,
          testCases: question.testCases.map(({ input, expectedOutput }) => ({
            input,
            expectedOutput,
          })),
        };
      }

      return {
        ...commonData,
        sampleSetupSql: question.sampleSetupSql,
        sqlTestCases: question.sqlTestCases.map(
          ({ setupSql, expectedColumns, expectedRows, orderMatters }) => ({
            setupSql,
            expectedColumns,
            expectedRows,
            orderMatters,
          }),
        ),
      };
    });

    if (isDownload) {
      const fileName = `playground-questions-${type}.json`;

      return res
        .status(200)
        .setHeader("Content-Type", "application/json")
        .setHeader("Content-Disposition", `attachment; filename="${fileName}"`)
        .send(
          JSON.stringify(
            {
              success: true,
              data: {
                questions: exportData,
              },
            },
            null,
            2,
          ),
        );
    }

    return res.status(200).json({
      success: true,
      message: "Questions exported successfully",
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasNextPage: page * limit < total,
      },
      data: {
        questions: exportData,
      },
    });
  } catch (error) {
    console.error("Export questions error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to export questions",
    });
  }
};
