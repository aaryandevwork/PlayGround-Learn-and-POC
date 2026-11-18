import { matchedData } from "express-validator";
import Question from "../models/question.model.js";
import mongoose from "mongoose";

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

export const getQuestions = async (req, res) => {
  try {
    const { type, difficulty, page = 1, limit = 10 } = req.query;

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 10));

    const validTypes = ["python", "sql"];
    const validDifficulties = ["easy", "medium", "hard"];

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

    const filter = {};

    // Students can see only published questions.
    // Admins can see both published and unpublished questions.
    if (req.user.role !== "admin") {
      filter.isPublished = true;
    }

    if (type) {
      filter.type = type;
    }

    if (difficulty) {
      filter.difficulty = difficulty;
    }

    const [questions, totalQuestions] = await Promise.all([
      Question.find(filter)
        .select("-testCases -sqlTestCases")
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize),

      Question.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      count: questions.length,
      totalQuestions,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalQuestions / pageSize),
      data: questions,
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