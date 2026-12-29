import { EventEmitter } from "events";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../models/question.model.js", () => ({
  default: { findOne: vi.fn() },
}));

vi.mock("../models/submission.model.js", () => ({
  default: { create: vi.fn() },
}));

vi.mock("../services/pythonExecution.service.js", () => ({
  executePython: vi.fn(),
}));

vi.mock("../utils/submissionScoring.js", () => ({
  calculateSubmissionScore: vi.fn(),
}));

vi.mock("../utils/numberGenerator.js", () => ({
  getNextSubmissionNumber: vi.fn(),
}));

import Question from "../models/question.model.js";
import { executePython } from "../services/pythonExecution.service.js";
import {
  executePythonController,
  submitPythonController,
} from "../controllers/python.controller.js";

const createRequest = (body, user = undefined) => {
  const req = new EventEmitter();
  req.body = body;
  req.user = user;
  req.aborted = false;
  return req;
};

const createResponse = () => {
  const res = new EventEmitter();
  res.statusCode = 200;
  res.body = null;
  res.destroyed = false;
  res.writableEnded = false;
  res.status = function (code) {
    this.statusCode = code;
    return this;
  };
  res.json = function (body) {
    this.body = body;
    this.writableEnded = true;
    return this;
  };
  return res;
};

describe("Python execution controllers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns HTTP 503 when the Run API queue is full", async () => {
    const req = createRequest({ code: "print('hello')" });
    const res = createResponse();
    const queueError = {
      success: false,
      type: "QUEUE_FULL",
      message: "Python execution queue is full. Please try again shortly.",
    };
    executePython.mockResolvedValue(queueError);

    await executePythonController(req, res);

    expect(res.statusCode).toBe(503);
    expect(res.body).toEqual(queueError);
  });

  it("returns HTTP 503 when a Submit API test case cannot enter the queue", async () => {
    const req = createRequest(
      {
        questionId: "507f1f77bcf86cd799439011",
        code: "print('hello')",
      },
      { userId: "507f1f77bcf86cd799439012" },
    );
    const res = createResponse();
    const question = {
      _id: "507f1f77bcf86cd799439011",
      testCases: [{ input: "", expectedOutput: "hello" }],
    };
    const queueError = {
      success: false,
      type: "QUEUE_TIMEOUT",
      message: "Python execution did not start before the queue wait limit. Please try again.",
    };
    Question.findOne.mockReturnValue({
      select: vi.fn().mockResolvedValue(question),
    });
    executePython.mockResolvedValue(queueError);

    await submitPythonController(req, res);

    expect(res.statusCode).toBe(503);
    expect(res.body).toEqual(queueError);
  });
});
