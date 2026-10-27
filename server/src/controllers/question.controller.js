import { matchedData } from "express-validator";
import Question from "../models/question.model.js";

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

    const question = await Question.create(data);

    return res.status(201).json({
      success: true,
      message: "Question created successfully",
      data: {
        _id: question._id,
        title: question.title,
        type: question.type,
        difficulty: question.difficulty,
        description: question.description,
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
        .select("-testCases -setupSql")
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

