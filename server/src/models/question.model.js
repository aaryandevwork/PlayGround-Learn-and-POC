
import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["python", "sql"],
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["easy", "medium", "hard"],
      default: "easy",
    },

    description: {
      type: String,
      required: true,
    },

    examples: [
      {
        input: String,
        output: String,
        explanation: String,
      },
    ],

    constraints: [String],

    starterCode: {
      type: String,
      default: "",
    },

    // Python questions ke hidden test cases
    testCases: [
      {
        input: String,
        expectedOutput: String,
      },
    ],

    // SQL questions ke liye initial database setup
    setupSql: {
      type: String,
      default: "",
    },

    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Question = mongoose.model("Questions", questionSchema);

export default Question;
