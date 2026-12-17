import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    submissionNumber: {
      type: Number,
      required: true,
      unique: true,
      immutable: true,
      min: 1,
      validate: Number.isInteger,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
      index: true,
    },

    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Questions",
      required: true,
      index: true,
    },

    language: {
      type: String,
      enum: ["python", "sql"],
      default: "python",
      required: true,
    },

    code: {
      type: String,
      required: true,
    },

    verdict: {
      type: String,
      enum: [
        "ACCEPTED",
        "WRONG_ANSWER",
        "RUNTIME_ERROR",
        "TIME_LIMIT_EXCEEDED",
        "OUTPUT_LIMIT_EXCEEDED",
      ],
      required: true,
    },

    attemptNumber: {
      type: Number,
      min: 1,
    },

    pointsAwarded: {
      type: Number,
      default: 0,
      min: 0,
    },

    passedTestCases: {
      type: Number,
      default: 0,
      min: 0,
    },

    totalTestCases: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  { timestamps: true },
);

const Submission = mongoose.model("Submissions", submissionSchema);

export default Submission;
