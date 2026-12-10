
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../models/submission.model.js", () => ({
  default: {
    countDocuments: vi.fn(),
    exists: vi.fn(),
  },
}));

import Submission from "../models/submission.model.js";
import { calculateSubmissionScore } from "../utils/submissionScoring.js";

describe("calculateSubmissionScore", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should award full points on first accepted attempt", async () => {
    Submission.countDocuments.mockResolvedValue(0);
    Submission.exists.mockResolvedValue(null);

    const result = await calculateSubmissionScore({
      userId: "user1",
      questionId: "question1",
      verdict: "ACCEPTED",
      questionPoints: 10,
    });

    expect(result).toEqual({
      attemptNumber: 1,
      pointsAwarded: 10,
    });
  });

  it("should award zero points for first wrong attempt", async () => {
    Submission.countDocuments.mockResolvedValue(0);
    Submission.exists.mockResolvedValue(null);

    const result = await calculateSubmissionScore({
      userId: "user1",
      questionId: "question1",
      verdict: "WRONG_ANSWER",
      questionPoints: 10,
    });

    expect(result.pointsAwarded).toBe(0);
  });

  it("should award half points on second accepted attempt", async () => {
    Submission.countDocuments.mockResolvedValue(1);
    Submission.exists.mockResolvedValue(null);

    const result = await calculateSubmissionScore({
      userId: "user1",
      questionId: "question1",
      verdict: "ACCEPTED",
      questionPoints: 10,
    });

    expect(result).toEqual({
      attemptNumber: 2,
      pointsAwarded: 5,
    });
  });

  it("should award zero if student already received points", async () => {
    Submission.countDocuments.mockResolvedValue(1);
    Submission.exists.mockResolvedValue({ _id: "previousSubmission" });

    const result = await calculateSubmissionScore({
      userId: "user1",
      questionId: "question1",
      verdict: "ACCEPTED",
      questionPoints: 10,
    });

    expect(result.pointsAwarded).toBe(0);
  });

  it("should award zero on third or later attempt", async () => {
    Submission.countDocuments.mockResolvedValue(2);
    Submission.exists.mockResolvedValue(null);

    const result = await calculateSubmissionScore({
      userId: "user1",
      questionId: "question1",
      verdict: "ACCEPTED",
      questionPoints: 10,
    });

    expect(result).toEqual({
      attemptNumber: 3,
      pointsAwarded: 0,
    });
  });
});
