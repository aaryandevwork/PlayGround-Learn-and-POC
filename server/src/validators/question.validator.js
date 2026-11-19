import { body, validationResult } from "express-validator";

export const createQuestionValidator = [
  // Common fields
  body("title")
    .exists()
    .withMessage("Title is required")
    .bail()
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 200 })
    .withMessage("Title must not exceed 200 characters"),

  body("type")
    .exists()
    .withMessage("Question type is required")
    .bail()
    .isString()
    .withMessage("Type must be a string")
    .bail()
    .isIn(["python", "sql"])
    .withMessage("Type must be python or sql"),

  body("difficulty")
    .optional()
    .isString()
    .withMessage("Difficulty must be a string")
    .bail()
    .isIn(["easy", "medium", "hard"])
    .withMessage("Difficulty must be easy, medium, or hard"),

  body("description")
    .exists()
    .withMessage("Description is required")
    .bail()
    .isString()
    .withMessage("Description must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Description cannot be empty"),

  body("examples")
    .exists()
    .withMessage("Examples are required")
    .bail()
    .isArray({ min: 1 })
    .withMessage("At least one example is required"),

  body("examples.*")
    .isObject({ strict: true })
    .withMessage("Each example must be an object"),

  body("examples.*.input")
    .exists()
    .withMessage("Example input is required")
    .bail()
    .isString()
    .withMessage("Example input must be a string"),

  body("examples.*.output")
    .exists()
    .withMessage("Example output is required")
    .bail()
    .isString()
    .withMessage("Example output must be a string"),

  body("examples.*.explanation")
    .optional()
    .isString()
    .withMessage("Example explanation must be a string"),

  body("constraints")
    .optional()
    .isArray()
    .withMessage("Constraints must be an array"),

  body("constraints.*")
    .optional()
    .isString()
    .withMessage("Each constraint must be a string"),

  body("starterCode")
    .optional()
    .isString()
    .withMessage("Starter code must be a string"),

  body("sampleSetupSql")
    .if((value, { req }) => req.body.type === "sql")
    .exists()
    .withMessage("Sample setup SQL is required")
    .bail()
    .isString()
    .withMessage("Sample setup SQL must be a string")
    .bail()
    .notEmpty()
    .withMessage("Sample setup SQL cannot be empty"),

  // Python test cases
  body("testCases")
    .if((value, { req }) => req.body.type === "python")
    .exists()
    .withMessage("Python test cases are required")
    .bail()
    .isArray({ min: 1 })
    .withMessage("At least one Python test case is required"),

  body("testCases.*")
    .if((value, { req }) => req.body.type === "python")
    .isObject({ strict: true })
    .withMessage("Each Python test case must be an object"),

  body("testCases.*.input")
    .if((value, { req }) => req.body.type === "python")
    .exists()
    .withMessage("Test case input is required")
    .bail()
    .isString()
    .withMessage("Test case input must be a string"),

  body("testCases.*.expectedOutput")
    .if((value, { req }) => req.body.type === "python")
    .exists()
    .withMessage("Expected output is required")
    .bail()
    .isString()
    .withMessage("Expected output must be a string"),

  // SQL test cases
  body("sqlTestCases")
    .if((value, { req }) => req.body.type === "sql")
    .exists()
    .withMessage("SQL test cases are required")
    .bail()
    .isArray({ min: 1 })
    .withMessage("At least one SQL test case is required"),

  body("sqlTestCases.*")
    .if((value, { req }) => req.body.type === "sql")
    .isObject({ strict: true })
    .withMessage("Each SQL test case must be an object"),

  body("sqlTestCases.*.setupSql")
    .if((value, { req }) => req.body.type === "sql")
    .exists()
    .withMessage("Setup SQL is required")
    .bail()
    .isString()
    .withMessage("Setup SQL must be a string")
    .bail()
    .notEmpty()
    .withMessage("Setup SQL cannot be empty"),

  body("sqlTestCases.*.expectedColumns")
    .if((value, { req }) => req.body.type === "sql")
    .exists()
    .withMessage("Expected columns are required")
    .bail()
    .isArray({ min: 1 })
    .withMessage("At least one expected column is required"),

  body("sqlTestCases.*.expectedColumns.*")
    .if((value, { req }) => req.body.type === "sql")
    .isString()
    .withMessage("Each expected column must be a string"),

  body("sqlTestCases.*.expectedRows")
    .if((value, { req }) => req.body.type === "sql")
    .exists()
    .withMessage("Expected rows are required")
    .bail()
    .isArray()
    .withMessage("Expected rows must be an array"),

  body("sqlTestCases.*.expectedRows.*")
    .if((value, { req }) => req.body.type === "sql")
    .isArray()
    .withMessage("Each expected row must be an array"),

  body("sqlTestCases.*")
  .if((value, { req }) => req.body.type === "sql")
  .custom((testCase) => {
    if (!Array.isArray(testCase.expectedColumns)) {
      return true;
    }

    if (!Array.isArray(testCase.expectedRows)) {
      return true;
    }

    const columnCount = testCase.expectedColumns.length;

    const validRows = testCase.expectedRows.every(
      (row) => Array.isArray(row) && row.length === columnCount,
    );

    if (!validRows) {
      throw new Error(
        "Each expected row must match the number of expected columns",
      );
    }

    return true;
  }),

  body("sqlTestCases.*.orderMatters")
    .if((value, { req }) => req.body.type === "sql")
    .optional()
    .isBoolean()
    .withMessage("orderMatters must be a boolean"),

  // Python question cannot contain SQL test cases
  body("sqlTestCases").custom((value, { req }) => {
    if (req.body.type === "python" && value !== undefined) {
      throw new Error("Python questions cannot have SQL test cases");
    }
    return true;
  }),

  // SQL question cannot contain Python test cases
  body("testCases").custom((value, { req }) => {
    if (req.body.type === "sql" && value !== undefined) {
      throw new Error("SQL questions cannot have Python test cases");
    }
    return true;
  }),

  // Python question cannot contain sampleSetupSql
  body("sampleSetupSql").custom((value, { req }) => {
    if (req.body.type === "python" && value !== undefined) {
      throw new Error("Python questions cannot have sampleSetupSql");
    }
    return true;
  }),

  // Common optional field
  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),

  body("points")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Points must be a non-negative integer")
    .toInt(),

  // Validation error handler
  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Invalid request",
        errors: errors.array().map((error) => ({
          field: error.path,
          message: error.msg,
        })),
      });
    }

    next();
  },
];


export const updateQuestionValidator = [
  // Common fields
  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 200 })
    .withMessage("Title must not exceed 200 characters"),

  body("type")
    .optional()
    .isString()
    .withMessage("Type must be a string")
    .bail()
    .isIn(["python", "sql"])
    .withMessage("Type must be python or sql"),

  body("difficulty")
    .optional()
    .isString()
    .bail()
    .isIn(["easy", "medium", "hard"])
    .withMessage("Invalid difficulty"),

  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Description cannot be empty"),

  body("examples")
    .optional()
    .isArray({ min: 1 })
    .withMessage("At least one example is required"),

  body("examples.*")
    .isObject({ strict: true })
    .withMessage("Each example must be an object"),

  body("examples.*.input")
    .exists()
    .withMessage("Example input is required")
    .bail()
    .isString()
    .withMessage("Example input must be a string"),

  body("examples.*.output")
    .exists()
    .withMessage("Example output is required")
    .bail()
    .isString()
    .withMessage("Example output must be a string"),

  body("examples.*.explanation")
    .optional()
    .isString()
    .withMessage("Example explanation must be a string"),

  // Optional fields
  body("constraints")
    .optional()
    .isArray()
    .withMessage("Constraints must be an array"),

  body("constraints.*")
    .isString()
    .withMessage("Each constraint must be a string"),

  body("starterCode")
    .optional()
    .isString()
    .withMessage("Starter code must be a string"),

  body("sampleSetupSql")
    .optional()
    .isString()
    .withMessage("Sample setup SQL must be a string")
    .bail()
    .notEmpty()
    .withMessage("Sample setup SQL cannot be empty"),

  // Python test cases
  body("testCases")
    .optional()
    .isArray({ min: 1 })
    .withMessage("At least one Python test case is required"),

  body("testCases.*")
    .isObject({ strict: true })
    .withMessage("Each Python test case must be an object"),

  body("testCases.*.input")
    .exists()
    .withMessage("Test case input is required")
    .bail()
    .isString()
    .withMessage("Test case input must be a string"),

  body("testCases.*.expectedOutput")
    .exists()
    .withMessage("Expected output is required")
    .bail()
    .isString()
    .withMessage("Expected output must be a string"),

  // SQL test cases
  body("sqlTestCases")
    .optional()
    .isArray({ min: 1 })
    .withMessage("At least one SQL test case is required"),

  body("sqlTestCases.*")
    .isObject({ strict: true })
    .withMessage("Each SQL test case must be an object"),

  body("sqlTestCases.*.setupSql")
    .exists()
    .withMessage("Setup SQL is required")
    .bail()
    .isString()
    .withMessage("Setup SQL must be a string")
    .bail()
    .notEmpty()
    .withMessage("Setup SQL cannot be empty"),

  body("sqlTestCases.*.expectedColumns")
    .exists()
    .withMessage("Expected columns are required")
    .bail()
    .isArray({ min: 1 })
    .withMessage("At least one expected column is required"),

  body("sqlTestCases.*.expectedColumns.*")
    .isString()
    .withMessage("Each expected column must be a string"),

  body("sqlTestCases.*.expectedRows")
    .exists()
    .withMessage("Expected rows are required")
    .bail()
    .isArray()
    .withMessage("Expected rows must be an array"),

  body("sqlTestCases.*.expectedRows.*")
    .isArray()
    .withMessage("Each expected row must be an array"),

  body("sqlTestCases.*.orderMatters")
    .optional()
    .isBoolean()
    .withMessage("orderMatters must be a boolean"),

  // SQL expected row column count validation
  body("sqlTestCases.*").custom((testCase) => {
    if (
      !Array.isArray(testCase.expectedColumns) ||
      !Array.isArray(testCase.expectedRows)
    ) {
      return true;
    }

    const columnCount = testCase.expectedColumns.length;

    const validRows = testCase.expectedRows.every(
      (row) => Array.isArray(row) && row.length === columnCount,
    );

    if (!validRows) {
      throw new Error(
        "Each expected row must match the number of expected columns",
      );
    }

    return true;
  }),

  // Common fields
  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),

  body("points")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Points must be a non-negative integer")
    .toInt(),

  // Validation error handler
  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: "Invalid request",
        errors: errors.array().map((error) => ({
          field: error.path,
          message: error.msg,
        })),
      });
    }

    next();
  },
];
