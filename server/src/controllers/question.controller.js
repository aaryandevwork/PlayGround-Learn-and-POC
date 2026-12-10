import { matchedData } from "express-validator";
import Question from "../models/question.model.js";
import mongoose from "mongoose";
import Submission from "../models/submission.model.js";

export const createQuestions = async (req, res) => {
  try {
    const data = matchedData(req, {
      locations: ["body"],
    });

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

    const question = await Question.create({
      ...data,
      createdBy: req.user.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: {
        _id: question._id,
        title: question.title,
        type: question.type,
        difficulty: question.difficulty,
        description: question.description,
        points: question.points,
        isPublished: question.isPublished,
        createdBy: question.createdBy,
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

// export const getQuestions = async (req, res) => {
//   try {
//     const questions = await Question.find()
//       .select("-testCases -setupSql")
//       .sort({ createdAt: -1 });

//     return res.status(200).json({
//       success: true,
//       count: questions.length,
//       data: questions,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch questions",
//     });
//   }
// };

// export const getQuestions = async (req, res) => {
//   try {
//     const {
//       type,
//       difficulty,
//       search,
//       status,
//       page = 1,
//       limit = 10,
//     } = req.query;

//     const pageNumber = Math.max(1, Number(page) || 1);
//     const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));

//     const validTypes = ["python", "sql"];
//     const validDifficulties = ["easy", "medium", "hard"];

//     if (type && !validTypes.includes(type)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid question type",
//       });
//     }

//     if (difficulty && !validDifficulties.includes(difficulty)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid difficulty",
//       });
//     }

//     if (status && !["published", "draft"].includes(status)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid question status",
//       });
//     }

//     const filter = {};

//     // Students can see only published questions.
//     if (req.user.role !== "admin") {
//       filter.isPublished = true;
//     }

//     // Type filter
//     if (type) {
//       filter.type = type;
//     }

//     // Difficulty filter
//     if (difficulty) {
//       filter.difficulty = difficulty;
//     }

//     // Search by question title
//     if (search?.trim()) {
//       filter.title = {
//         $regex: search.trim(),
//         $options: "i",
//       };
//     }

//     // Status filter (admin only)
//     if (req.user.role === "admin" && status) {
//       filter.isPublished = status === "published";
//     }

//     const [questions, totalQuestions] = await Promise.all([
//       Question.find(filter)
//         .select("-testCases -sqlTestCases")
//         .sort({ createdAt: -1 })
//         .skip((pageNumber - 1) * pageSize)
//         .limit(pageSize),

//       Question.countDocuments(filter),
//     ]);

//     return res.status(200).json({
//       success: true,
//       count: questions.length,
//       totalQuestions,
//       currentPage: pageNumber,
//       totalPages: Math.ceil(totalQuestions / pageSize),
//       data: questions,
//     });
//   } catch (error) {
//     console.error("Get questions error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Failed to fetch questions",
//     });
//   }
// };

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
    if (search?.trim()) {
      const escapedSearch = search
        .trim()
        .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: escapedSearch, $options: "i" } },
        { description: { $regex: escapedSearch, $options: "i" } },
      ];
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

    const duplicateQuestion = await Question.findOne({
      _id: { $ne: question._id },
      title: newTitle,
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

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid question ID",
      });
    }

    const question = await Question.findByIdAndDelete(id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Question deleted successfully",
      data: {
        _id: question._id,
        title: question.title,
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
              $cond: [
                { $eq: ["$verdict", "ACCEPTED"] },
                1,
                0,
              ],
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
      publishedQuestions.map((question) => question._id.toString())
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
