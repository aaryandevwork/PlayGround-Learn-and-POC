import mongoose from "mongoose";
import Submission from "../models/submission.model.js";

const VALID_LANGUAGES = ["python", "sql"];
const VALID_VERDICTS = [
  "ACCEPTED",
  "WRONG_ANSWER",
  "RUNTIME_ERROR",
  "TIME_LIMIT_EXCEEDED",
  "OUTPUT_LIMIT_EXCEEDED",
];
const DATE_DAYS_BY_FILTER = {
  7: 7,
  last7days: 7,
  30: 30,
  last30days: 30,
  all: null,
  alltime: null,
};

const parseSubmissionQueryParams = (query) => {
  const {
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
  } = query;

  const languageValue = languageQuery ?? languageFilter;
  if (languageValue !== undefined && typeof languageValue !== "string") {
    return { error: "Invalid language" };
  }
  const language = languageValue?.trim().toLowerCase();
  if (language && language !== "all" && !VALID_LANGUAGES.includes(language)) {
    return { error: "Invalid language" };
  }

  const verdictValue = verdictQuery ?? verdictFilter;
  if (verdictValue !== undefined && typeof verdictValue !== "string") {
    return { error: "Invalid verdict" };
  }
  const normalizedVerdict = verdictValue?.trim().toLowerCase();
  const verdict =
    normalizedVerdict && normalizedVerdict !== "all"
      ? normalizedVerdict.toUpperCase()
      : null;
  if (verdict && !VALID_VERDICTS.includes(verdict)) {
    return { error: "Invalid verdict" };
  }

  const searchValue = searchQuery ?? searchTerm ?? "";
  if (typeof searchValue !== "string" || searchValue.length > 100) {
    return { error: "Invalid search term" };
  }
  const search = searchValue.trim();

  const dateValue = dateFilter ?? date ?? "all";
  if (typeof dateValue !== "string") {
    return { error: "Invalid date filter" };
  }
  const normalizedDate = String(dateValue)
    .toLowerCase()
    .replace(/[\s_-]/g, "");
  if (!Object.prototype.hasOwnProperty.call(DATE_DAYS_BY_FILTER, normalizedDate)) {
    return { error: "Invalid date filter" };
  }
  const dateDays = DATE_DAYS_BY_FILTER[normalizedDate];

  const sortValue = sort ?? sortOrder;
  if (
    (sortValue !== undefined && typeof sortValue !== "string") ||
    (newestFirst !== undefined &&
      typeof newestFirst !== "string" &&
      typeof newestFirst !== "boolean")
  ) {
    return { error: "Invalid sort order" };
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
      return { error: "Invalid sort order" };
    }
  } else if (newestFirst !== undefined) {
    const newestFirstValue = String(newestFirst).toLowerCase();
    if (!["true", "false"].includes(newestFirstValue)) {
      return { error: "Invalid sort order" };
    }
    sortDirection = newestFirstValue === "true" ? -1 : 1;
  }

  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(
    50,
    Math.max(1, Number.parseInt(query.limit, 10) || 10),
  );

  return {
    language,
    verdict,
    search,
    dateDays,
    sortDirection,
    page,
    limit,
  };
};

const buildSubmissionFilter = async ({
  scopeFilter = {},
  language,
  verdict,
  dateDays,
  search,
  includeUserSearch = false,
}) => {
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

  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchPattern = new RegExp(escapedSearch, "i");
    const verdictSearchPattern = new RegExp(
      escapedSearch.replace(/\s+/g, "[_\\s]+"),
      "i",
    );

    const searchConditions = [];

    // Search by submission number
    const submissionNumberMatch = search.match(/^(?:SUB-?)?0*(\d+)$/i);
    if (submissionNumberMatch) {
      const number = Number(submissionNumberMatch[1]);
      if (Number.isSafeInteger(number) && number > 0) {
        searchConditions.push({ submissionNumber: number });
      }
    } else {
      searchConditions.push(
        { language: searchPattern },
        { verdict: verdictSearchPattern },
      );

      // Search by MongoDB ObjectId
      const submissionId = search.replace(/^#/, "");
      if (mongoose.isValidObjectId(submissionId)) {
        searchConditions.push({
          _id: new mongoose.Types.ObjectId(submissionId),
        });
      }

      // Search by test case ratio
      const testRatio = search.match(/^(\d+)\s*\/\s*(\d+)$/);
      if (testRatio) {
        searchConditions.push({
          passedTestCases: Number(testRatio[1]),
          totalTestCases: Number(testRatio[2]),
        });
      } else if (/^\d+$/.test(search)) {
        searchConditions.push({
          $or: [
            { passedTestCases: Number(search) },
            { totalTestCases: Number(search) },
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

      // Search by student name or email (admin scope)
      if (includeUserSearch) {
        const User = mongoose.models.User;
        if (User) {
          const matchingUserIds = await User.find({
            $or: [{ name: searchPattern }, { email: searchPattern }],
          }).distinct("_id");

          searchConditions.push({
            user: { $in: matchingUserIds },
          });
        }
      }
    }

    filter.$or = searchConditions;
  }

  return filter;
};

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
    if (questionId && !mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid questionId",
      });
    }

    const parsed = parseSubmissionQueryParams(req.query);
    if (parsed.error) {
      return res.status(400).json({
        success: false,
        message: parsed.error,
      });
    }

    const { language, verdict, search, dateDays, sortDirection, page, limit } =
      parsed;

    const scopeFilter = { user: userId };
    if (questionId) {
      scopeFilter.question = questionId;
    }

    const filter = await buildSubmissionFilter({
      scopeFilter,
      language,
      verdict,
      dateDays,
      search,
    });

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
    const { userId, questionId } = req.query;

    if (userId && !mongoose.isValidObjectId(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid userId",
      });
    }

    if (questionId && !mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid questionId",
      });
    }

    const parsed = parseSubmissionQueryParams(req.query);
    if (parsed.error) {
      return res.status(400).json({
        success: false,
        message: parsed.error,
      });
    }

    const { language, verdict, search, dateDays, sortDirection, page, limit } =
      parsed;

    const scopeFilter = {};
    if (userId) scopeFilter.user = userId;
    if (questionId) scopeFilter.question = questionId;

    const filter = await buildSubmissionFilter({
      scopeFilter,
      language,
      verdict,
      dateDays,
      search,
      includeUserSearch: true,
    });

    const [submissions, total, statsTotal, accepted, failed] =
      await Promise.all([
        Submission.find(filter)
          .populate("user", "name email")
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
    console.error("getAllSubmissions error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
    });
  }
};

export const deleteAdminSubmissions = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one submission ID to delete.",
      });
    }

    const invalidId = ids.find((id) => !mongoose.isValidObjectId(id));
    if (invalidId) {
      return res.status(400).json({
        success: false,
        message: "One or more submission IDs are invalid.",
      });
    }

    const result = await Submission.deleteMany({ _id: { $in: ids } });

    return res.status(200).json({
      success: true,
      message: `${result.deletedCount} submission(s) deleted successfully.`,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    console.error("deleteAdminSubmissions error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete submissions",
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
