import userModel from "../models/user.model.js";
import Submission from "../models/submission.model.js";
import Question from "../models/question.model.js";

export const getLeaderboard = async (req, res) => {
  try {
    const {userId} = req.user;
    
    // 1. Pagination parameters
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);

    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit, 10) || 10),
    );

    const skip = (page - 1) * limit;

    // 2. Count all published questions
    const totalQuestions = await Question.countDocuments({
      isPublished: true,
    });

    // 3. Get all students with their statistics
    const leaderboard = await userModel.aggregate([
      {
        $match: {
          role: "student",
        },
      },

      {
        $lookup: {
          from: Submission.collection.name,
          let: { studentId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$user", "$$studentId"],
                },
              },
            },
            {
              $facet: {
                points: [
                  {
                    $group: {
                      _id: null,
                      total: {
                        $sum: { $ifNull: ["$pointsAwarded", 0] },
                      },
                    },
                  },
                ],

                solved: [
                  {
                    $match: {
                      verdict: "ACCEPTED",
                    },
                  },
                  {
                    $group: {
                      _id: "$question",
                    },
                  },
                  {
                    $count: "total",
                  },
                ],
              },
            },
          ],
          as: "submissionStats",
        },
      },

      // Extract points and solved questions
      {
        $addFields: {
          totalPoints: {
            $ifNull: [
              {
                $arrayElemAt: [
                  { $arrayElemAt: ["$submissionStats.points.total", 0] },
                  0,
                ],
              },
              0,
            ],
          },

          solvedQuestions: {
            $ifNull: [
              {
                $arrayElemAt: [
                  { $arrayElemAt: ["$submissionStats.solved.total", 0] },
                  0,
                ],
              },
              0,
            ],
          },
        },
      },

      // Calculate question progress
      {
        $addFields: {
          totalQuestions: { $literal: totalQuestions },

          remainingQuestions: {
            $max: [0, { $subtract: [totalQuestions, "$solvedQuestions"] }],
          },

          completionPercentage: {
            $cond: [
              { $gt: [totalQuestions, 0] },
              {
                $round: [
                  {
                    $multiply: [
                      { $divide: ["$solvedQuestions", totalQuestions] },
                      100,
                    ],
                  },
                  1,
                ],
              },
              0,
            ],
          },
        },
      },

      // Select required fields
      {
        $project: {
          _id: 0,
          userId: "$_id",
          name: 1,
          totalPoints: 1,
          totalQuestions: 1,
          solvedQuestions: 1,
          remainingQuestions: 1,
          completionPercentage: 1,
        },
      },

      // Sort by points
      {
        $sort: {
          totalPoints: -1,
          name: 1,
        },
      },
    ]);

    // 4. Calculate global competition ranking
    let currentRank = 0;
    let previousPoints = null;

    const rankedLeaderboard = leaderboard.map((student, index) => {
      if (student.totalPoints !== previousPoints) {
        currentRank = index + 1;
        previousPoints = student.totalPoints;
      }

      return {
        rank: currentRank,
        ...student,
      };
    });

    // Find logged-in student's global standing
    const currentUserStats =
      rankedLeaderboard.find(
        (student) => String(student.userId) === String(userId),
      ) || null;

    // 5. Apply pagination AFTER ranking
    const totalStudents = rankedLeaderboard.length;
    const totalPages = Math.ceil(totalStudents / limit);

    const paginatedLeaderboard = rankedLeaderboard.slice(skip, skip + limit);

    // 6. Send response
    return res.status(200).json({
      success: true,
      data: paginatedLeaderboard,

      currentUserStats,

      pagination: {
        currentPage: page,
        totalPages,
        totalStudents,
        limit,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1 && totalPages > 0,
      },
    });
  } catch (error) {
    console.error("Leaderboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch leaderboard",
    });
  }
};
