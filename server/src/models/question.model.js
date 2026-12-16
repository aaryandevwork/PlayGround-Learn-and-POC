import mongoose from "mongoose";

const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    questionNumber: {
      type: Number,
      required: true,
      immutable: true,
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

    // SQL hidden test cases
    sqlTestCases: [
      {
        setupSql: {
          type: String,
          required: true,
        },
        expectedColumns: {
          type: [String],
          required: true,
        },
        expectedRows: {
          type: [[mongoose.Schema.Types.Mixed]],
          required: true,
        },
        orderMatters: {
          type: Boolean,
          default: false,
        },
      },
    ],

    sampleSetupSql: {
      type: String,
      default: "",
    },

    points: {
      type: Number,
      default: 10,
      min: 0,
    },

    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

questionSchema.index({ questionNumber: 1 }, { unique: true });

const Question = mongoose.model("Questions", questionSchema);

export default Question;
