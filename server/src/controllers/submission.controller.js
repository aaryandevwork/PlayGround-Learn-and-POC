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

    const {
      questionId,
      search: searchQuery,
      searchTerm,
      language: languageQuery,
      languageFilter,
      verdict: verdictQuery,
      verdictFilter,
      dateFilter,
      date,
      sort,
      sortOrder,
      newestFirst,
    } = req.query;

    // Validate questionId only when provided
    if (questionId && !mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid questionId",
      });
    }

    const languageValue = languageQuery ?? languageFilter;
    if (languageValue !== undefined && typeof languageValue !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid language",
      });
    }
    const language = languageValue?.trim().toLowerCase();
    const validLanguages = ["python", "sql"];
    if (language && language !== "all" && !validLanguages.includes(language)) {
      return res.status(400).json({
        success: false,
        message: "Invalid language",
      });
    }

    const verdictValue = verdictQuery ?? verdictFilter;
    if (verdictValue !== undefined && typeof verdictValue !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid verdict",
      });
    }
    const validVerdicts = [
      "ACCEPTED",
      "WRONG_ANSWER",
      "RUNTIME_ERROR",
      "TIME_LIMIT_EXCEEDED",
      "OUTPUT_LIMIT_EXCEEDED",
    ];
    const normalizedVerdict = verdictValue?.trim().toLowerCase();
    const verdict =
      normalizedVerdict && normalizedVerdict !== "all"
        ? normalizedVerdict.toUpperCase()
        : null;
    if (verdict && !validVerdicts.includes(verdict)) {
      return res.status(400).json({
        success: false,
        message: "Invalid verdict",
      });
    }

    const searchValue = searchQuery ?? searchTerm ?? "";
    if (typeof searchValue !== "string" || searchValue.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Invalid search term",
      });
    }
    const search = searchValue.trim();

    const dateValue = dateFilter ?? date ?? "all";
    if (typeof dateValue !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid date filter",
      });
    }
    const normalizedDate = String(dateValue)
      .toLowerCase()
      .replace(/[\s_-]/g, "");
    const dateDaysByFilter = {
      7: 7,
      last7days: 7,
      30: 30,
      last30days: 30,
      all: null,
      alltime: null,
    };
    if (
      !Object.prototype.hasOwnProperty.call(dateDaysByFilter, normalizedDate)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid date filter",
      });
    }
    const dateDays = dateDaysByFilter[normalizedDate];

    const sortValue = sort ?? sortOrder;
    if (
      (sortValue !== undefined && typeof sortValue !== "string") ||
      (newestFirst !== undefined &&
        typeof newestFirst !== "string" &&
        typeof newestFirst !== "boolean")
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid sort order",
      });
    }
    let sortDirection = -1;
    if (sortValue !== undefined) {
      if (["newest", "desc", "-1"].includes(String(sortValue).toLowerCase())) {
        sortDirection = -1;
      } else if (
        ["oldest", "asc", "1"].includes(String(sortValue).toLowerCase())
      ) {
        sortDirection = 1;
      } else {
        return res.status(400).json({
          success: false,
          message: "Invalid sort order",
        });
      }
    } else if (newestFirst !== undefined) {
      const newestFirstValue = String(newestFirst).toLowerCase();
      if (!["true", "false"].includes(newestFirstValue)) {
        return res.status(400).json({
          success: false,
          message: "Invalid sort order",
        });
      }
      sortDirection = newestFirstValue === "true" ? -1 : 1;
    }

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      50,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 10),
    );

    // Keep summary statistics scoped to the user and optional question.
    const scopeFilter = { user: userId };

    // Optional question-specific filter
    if (questionId) {
      scopeFilter.question = questionId;
    }

    const filter = { ...scopeFilter };
    if (language && language !== "all") {
      filter.language = language;
    }
    if (verdict) {
      filter.verdict = verdict;
    }
    if (dateDays !== null) {
      filter.createdAt = {
        $gte: new Date(Date.now() - dateDays * 24 * 60 * 60 * 1000),
      };
    }

    if (search?.trim()) {
      const searchTerm = search.trim();

      const escapedSearch = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchPattern = new RegExp(escapedSearch, "i");

      const verdictSearchPattern = new RegExp(
        escapedSearch.replace(/\s+/g, "[_\\s]+"),
        "i",
      );

      const searchConditions = [];

      // Search by submission number
      const submissionNumberMatch = searchTerm.match(/^(?:SUB-?)?0*(\d+)$/i);

      if (submissionNumberMatch) {
        const number = Number(submissionNumberMatch[1]);

        if (Number.isSafeInteger(number) && number > 0) {
          searchConditions.push({
            submissionNumber: number,
          });
        }
      } else {
        // Search by language and verdict
        searchConditions.push(
          { language: searchPattern },
          { verdict: verdictSearchPattern },
        );

        // Search by MongoDB ObjectId
        const submissionId = searchTerm.replace(/^#/, "");

        if (mongoose.isValidObjectId(submissionId)) {
          searchConditions.push({
            _id: new mongoose.Types.ObjectId(submissionId),
          });
        }

        // Search by test case ratio
        const testRatio = searchTerm.match(/^(\d+)\s*\/\s*(\d+)$/);

        if (testRatio) {
          searchConditions.push({
            passedTestCases: Number(testRatio[1]),
            totalTestCases: Number(testRatio[2]),
          });
        } else if (/^\d+$/.test(searchTerm)) {
          searchConditions.push({
            $or: [
              { passedTestCases: Number(searchTerm) },
              { totalTestCases: Number(searchTerm) },
            ],
          });
        }

        // Search by question title
        const Question = mongoose.models.Questions;

        if (Question) {
          const matchingQuestionIds = await Question.find({
            title: searchPattern,
          }).distinct("_id");

          searchConditions.push({
            question: { $in: matchingQuestionIds },
          });
        }
      }

      filter.$or = searchConditions;
    }

    const [submissions, total, statsTotal, accepted, failed] =
      await Promise.all([
        Submission.find(filter)
          .populate("question", "title type difficulty")
          .select("-__v")
          .sort({ createdAt: sortDirection, _id: sortDirection })
          .skip((page - 1) * limit)
          .limit(limit)
          .lean(),

        Submission.countDocuments(filter),

        Submission.countDocuments(scopeFilter),

        Submission.countDocuments({
          ...scopeFilter,
          verdict: "ACCEPTED",
        }),

        Submission.countDocuments({
          ...scopeFilter,
          verdict: { $ne: "ACCEPTED" },
        }),
      ]);

    const acceptanceRate =
      statsTotal > 0 ? Number(((accepted / statsTotal) * 100).toFixed(1)) : 0;

    return res.status(200).json({
      success: true,
      data: submissions,
      stats: {
        total: statsTotal,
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
