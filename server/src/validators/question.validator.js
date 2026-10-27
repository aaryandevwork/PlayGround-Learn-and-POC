import {body , validationResult} from "express-validator"

export const createQuestionValidator = [
    body("title")
        .exists().withMessage("Title is required").bail()
        .isString().withMessage("Title must be a String").bail()
        .trim()
        .notEmpty().withMessage("Title can not be empty")
        .isLength({max : 200}).withMessage("Title must not exceed 200 characters"),

     body("type")
        .exists().withMessage("Question type is required").bail()
        .isString().withMessage("Type must be a string").bail()
        .isIn(["python", "sql"]).withMessage("Type must be python or sql"),

    body("difficulty")
        .optional()
        .isString().withMessage("Difficulty must be a string").bail()
        .isIn(["easy", "medium", "hard"]).withMessage("Difficulty must be easy, medium, or hard"),

    body("description")
        .exists().withMessage("Description is required").bail()
        .isString().withMessage("Description must be a string").bail()
        .trim()
        .notEmpty().withMessage("Description cannot be empty"),

    body("examples")
        .exists().withMessage("Examples is required").bail()
        .isArray({ min: 1 }).withMessage("At least one Example is required"),
    
    body("examples.*")
        .isObject({ strict: true }).withMessage("Each example must be an object"),

     body("examples.*.input")
        .exists().withMessage("Example input is required").bail()
        .isString().withMessage("Example input must be a string"),

    body("examples.*.output")
        .exists().withMessage("Example output is required").bail()
        .isString().withMessage("Example output must be a string"),

    body("examples.*.explanation")
        .optional()
        .isString().withMessage("Example explanation must be a string"),

    body("constraints")
        .optional()
        .isArray().withMessage("Constraints must be an array"),

    body("constraints.*")
        .optional()
        .isString().withMessage("Each constraint must be a string"),

    body("starterCode")
        .optional()
        .isString().withMessage("Starter code must be a string"),

    body("testCases")
        .exists().withMessage("Test cases are required").bail()
        .isArray({ min: 1 }).withMessage("At least one test case is required"),

    body("testCases.*")
        .isObject({ strict: true }).withMessage("Each test case must be an object"),

    body("testCases.*.input")
        .exists().withMessage("Test case input is required").bail()
        .isString().withMessage("Test case input must be a string"),

    body("testCases.*.expectedOutput")
        .exists().withMessage("Expected output is required").bail()
        .isString().withMessage("Expected output must be a string"),

    body("setupSql")
        .optional()
        .isString().withMessage("Setup SQL must be a string"),

    body("isPublished")
        .optional()
        .isBoolean().withMessage("isPublished must be a boolean"),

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
]