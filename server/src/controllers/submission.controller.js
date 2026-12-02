import mongoose from "mongoose";
import Submission from "../models/submission.model.js";

export const getMySubmissions = async (req, res) => {
  try {
    const userId = req.user?.userId;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const { questionId } = req.query;

    // Validate questionId only when provided
    if (questionId && !mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid questionId",
      });
    }

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      50,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 10),
    );

    // Always restrict results to the authenticated user
    const filter = { user: userId };

    // Optional question-specific filter
    if (questionId) {
      filter.question = questionId;
    }

    const [submissions, total, accepted, failed] = await Promise.all([
      Submission.find(filter)
        .populate("question", "title type difficulty")
        .select("-__v")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Submission.countDocuments(filter),

      Submission.countDocuments({
        ...filter,
        verdict: "ACCEPTED",
      }),

      Submission.countDocuments({
        ...filter,
        verdict: { $ne: "ACCEPTED" },
      }),
    ]);

    const acceptanceRate =
      total > 0 ? Number(((accepted / total) * 100).toFixed(1)) : 0;

    return res.status(200).json({
      success: true,
      data: submissions,
      stats: {
        total,
        accepted,
        failed,
        acceptanceRate,
      },
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("getMySubmissions error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch submission history",
    });
  }
};

export const getSubmissionById = async (req, res) => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid submission ID",
      });
    }

    const submission = await Submission.findOne({
      _id: id,
      user: userId,
    })
      .populate("question", "title type difficulty description examples")
      .select("-__v")
      .lean();

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: submission,
    });
  } catch (error) {
    console.error("getSubmissionById error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch submission",
    });
  }
};

export const getAllSubmissions = async (req, res) => {
  try {
    const { verdict, language, userId, questionId } = req.query;

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      50,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 10),
    );

    const validVerdicts = [
      "ACCEPTED",
      "WRONG_ANSWER",
      "RUNTIME_ERROR",
      "TIME_LIMIT_EXCEEDED",
      "OUTPUT_LIMIT_EXCEEDED",
    ];

    const validLanguages = ["python", "sql"];

    // Validate verdict
    if (verdict && !validVerdicts.includes(verdict)) {
      return res.status(400).json({
        success: false,
        message: "Invalid verdict",
      });
    }

    // Validate language
    if (language && !validLanguages.includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Invalid language",
      });
    }

    // Validate userId
    if (userId && !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid userId",
      });
    }

    // Validate questionId
    if (questionId && !mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid questionId",
      });
    }

    // Build filters dynamically
    const filter = {};

    if (verdict) filter.verdict = verdict;
    if (language) filter.language = language;
    if (userId) filter.user = userId;
    if (questionId) filter.question = questionId;

    const [submissions, total] = await Promise.all([
      Submission.find(filter)
        .populate("user", "name email")
        .populate("question", "title type difficulty")
        .select("-code -__v")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Submission.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: submissions,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("getAllSubmissions error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
    });
  }
};

export const getAdminSubmissionById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid submission ID",
      });
    }

    const submission = await Submission.findById(id)
      .populate("user", "name email")
      .populate("question", "title type difficulty description examples")
      .select("-__v")
      .lean();

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: submission,
    });
  } catch (error) {
    console.error("getAdminSubmissionById error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch submission",
    });
  }
};
