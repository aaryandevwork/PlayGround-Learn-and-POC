
import Submission from "../models/submission.model.js";

export const calculateSubmissionScore = async ({
  userId,
  questionId,
  verdict,
  questionPoints,
}) => {
  // Count all previous valid submissions
  const previousAttempts = await Submission.countDocuments({
    user: userId,
    question: questionId,
  });

  const attemptNumber = previousAttempts + 1;

  // Check whether the student has already received points
  const alreadyAccepted = await Submission.exists({
    user: userId,
    question: questionId,
    verdict: "ACCEPTED",
    pointsAwarded: { $gt: 0 },
  });

  let pointsAwarded = 0;

  if (verdict === "ACCEPTED" && !alreadyAccepted) {
    if (attemptNumber === 1) {
      pointsAwarded = questionPoints;
    } else if (attemptNumber === 2) {
      pointsAwarded = Math.floor(questionPoints / 2);
    }
  }

  return {
    attemptNumber,
    pointsAwarded,
  };
};
