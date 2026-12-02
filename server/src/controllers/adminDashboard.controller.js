import User from "../models/user.model.js";
import Question from "../models/question.model.js";
import Submission from "../models/submission.model.js";

export const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalStudents,
      totalQuestions,
      pythonQuestions,
      sqlQuestions,
      totalSubmissions,

      easy,
      medium,
      hard,
      published,
      drafts,

      recentSubmissions,
    ] = await Promise.all([
      // User statistics
      User.countDocuments({ role: "student" }),

      // Question statistics
      Question.countDocuments(),
      Question.countDocuments({ type: "python" }),
      Question.countDocuments({ type: "sql" }),

      // Submission statistics
      Submission.countDocuments(),

      // Difficulty statistics
      Question.countDocuments({ difficulty: "easy" }),
      Question.countDocuments({ difficulty: "medium" }),
      Question.countDocuments({ difficulty: "hard" }),

      // Published / Draft statistics
      Question.countDocuments({ isPublished: true }),
      Question.countDocuments({ isPublished: false }),

      // Latest 5 submissions
      Submission.find()
        .populate("user", "name email")
        .populate("question", "title type difficulty")
        .select("-code -__v")
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        stats: {
          totalStudents,
          totalQuestions,
          pythonQuestions,
          sqlQuestions,
          totalSubmissions,
        },

        questionOverview: {
          easy,
          medium,
          hard,
          published,
          drafts,
        },

        recentSubmissions,
      },
    });
  } catch (error) {
    console.error("getAdminDashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch admin dashboard data",
    });
  }
};
