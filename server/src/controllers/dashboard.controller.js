import User from "../models/user.model.js";
import Question from "../models/question.model.js";
import Submission from "../models/submission.model.js";
import mongoose from "mongoose";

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

export const getStudentDashboard = async (req, res) => {
  try {
    const userId = req.user?.userId;

    // Validate authenticated user
    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access",
      });
    }

    // 1. Get published question counts
    const questionStatsPromise = Question.aggregate([
      {
        $match: {
          isPublished: true,
        },
      },
      {
        $group: {
          _id: null,
          totalQuestions: { $sum: 1 },
          pythonQuestions: {
            $sum: {
              $cond: [{ $eq: ["$type", "python"] }, 1, 0],
            },
          },
          sqlQuestions: {
            $sum: {
              $cond: [{ $eq: ["$type", "sql"] }, 1, 0],
            },
          },
        },
      },
    ]);

    // 2. Get logged-in student's submission statistics
    const submissionStatsPromise = Submission.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(userId),
        },
      },
      {
        $facet: {
          // Total submissions and accepted submissions
          acceptanceStats: [
            {
              $group: {
                _id: null,
                totalSubmissions: { $sum: 1 },
                acceptedSubmissions: {
                  $sum: {
                    $cond: [
                      { $eq: ["$verdict", "ACCEPTED"] },
                      1,
                      0,
                    ],
                  },
                },
              },
            },
          ],

          // Count unique solved questions by language
          solvedStats: [
            {
              $match: {
                verdict: "ACCEPTED",
              },
            },
            {
              $lookup: {
                from: Question.collection.name,
                localField: "question",
                foreignField: "_id",
                as: "questionData",
              },
            },
            {
              $unwind: "$questionData",
            },
            {
              $match: {
                "questionData.isPublished": true,
              },
            },
            {
              $group: {
                _id: {
                  type: "$questionData.type",
                  question: "$questionData._id",
                },
              },
            },
            {
              $group: {
                _id: "$_id.type",
                solved: { $sum: 1 },
              },
            },
          ],
        },
      },
    ]);

    // Execute both queries simultaneously
    const [questionStatsResult, submissionStatsResult] =
      await Promise.all([
        questionStatsPromise,
        submissionStatsPromise,
      ]);

    const questions = questionStatsResult[0] || {};
    const submissions = submissionStatsResult[0] || {};

    const acceptanceStats =
      submissions.acceptanceStats?.[0] || {};

    const solvedStats = submissions.solvedStats || [];

    // 3. Extract solved counts
    const pythonSolved =
      solvedStats.find((item) => item._id === "python")?.solved || 0;

    const sqlSolved =
      solvedStats.find((item) => item._id === "sql")?.solved || 0;

    const totalSolved = pythonSolved + sqlSolved;

    // 4. Extract question counts
    const totalQuestions = questions.totalQuestions || 0;

    const pythonQuestions = questions.pythonQuestions || 0;

    const sqlQuestions = questions.sqlQuestions || 0;

    // 5. Calculate acceptance rate
    const totalSubmissions =
      acceptanceStats.totalSubmissions || 0;

    const acceptedSubmissions =
      acceptanceStats.acceptedSubmissions || 0;

    const acceptanceRate =
      totalSubmissions > 0
        ? Number(
            ((acceptedSubmissions / totalSubmissions) * 100).toFixed(1)
          )
        : 0;

    // 6. Calculate completion percentage
    const completionPercentage =
      totalQuestions > 0
        ? Number(
            ((totalSolved / totalQuestions) * 100).toFixed(1)
          )
        : 0;

    // 7. Send response
    return res.status(200).json({
      success: true,
      message: "Student dashboard statistics fetched successfully",
      data: {
        totalQuestions,
        pythonQuestions,
        sqlQuestions,

        totalSolved,
        completionPercentage,

        totalSubmissions,
        acceptedSubmissions,
        acceptanceRate,

        pythonSolved,
        sqlSolved,
      },
    });
  } catch (error) {
    console.error("Student dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
