
import userModel from "../models/user.model.js";
import Submission from "../models/submission.model.js";

export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await userModel.aggregate([
      // Only students should appear
      {
        $match: {
          role: "student",
        },
      },

      // Get each student's submissions
      {
        $lookup: {
          from: Submission.collection.name,
          localField: "_id",
          foreignField: "user",
          as: "submissions",
        },
      },

      // Calculate total awarded points
      {
        $addFields: {
          totalPoints: {
            $sum: "$submissions.pointsAwarded",
          },
        },
      },

      // Return only required fields
      {
        $project: {
          _id: 0,
          userId: "$_id",
          name: 1,
          totalPoints: 1,
        },
      },

      // Highest points first
      {
        $sort: {
          totalPoints: -1,
          name: 1,
        },
      },
    ]);

    // Competition ranking: 1, 1, 3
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

    return res.status(200).json({
      success: true,
      data: rankedLeaderboard,
    });
  } catch (error) {
    console.error("Leaderboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch leaderboard",
    });
  }
};
