import { body, param, validationResult } from "express-validator";

const respondWithValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Invalid user request",
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  return next();
};

const userIdValidation = () =>
  param("id").isMongoId().withMessage("Invalid user ID");

export const userIdValidator = [
  userIdValidation(),
  respondWithValidationErrors,
];

export const updateUserValidator = [
  userIdValidation(),
  body("name")
    .exists()
    .withMessage("Name is required")
    .bail()
    .isString()
    .withMessage("Name must be a string")
    .bail()
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage("Name must be between 3 and 50 characters"),
  body("email")
    .exists()
    .withMessage("Email is required")
    .bail()
    .isString()
    .withMessage("Email must be a string")
    .bail()
    .trim()
    .normalizeEmail()
    .isEmail()
    .withMessage("Enter a valid email address"),
  body("studentId")
    .exists()
    .withMessage("Student ID is required")
    .bail()
    .isString()
    .withMessage("Student ID must be a string")
    .bail()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage("Student ID must be between 1 and 50 characters"),
  body("academicSection")
    .exists()
    .withMessage("Academic section is required")
    .bail()
    .isString()
    .withMessage("Academic section must be a string")
    .bail()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage("Academic section must be between 1 and 100 characters"),
  body("role")
    .exists()
    .withMessage("Role is required")
    .bail()
    .isString()
    .withMessage("Role must be a string")
    .bail()
    .isIn(["student", "admin", "team"])
    .withMessage("Role must be student, admin, or team"),
  respondWithValidationErrors,
];

export const changeUserPasswordValidator = [
  userIdValidation(),
  body("password")
    .exists()
    .withMessage("Password is required")
    .bail()
    .isString()
    .withMessage("Password must be a string")
    .bail()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters")
    .bail()
    .custom((value) => Buffer.byteLength(value, "utf8") <= 72)
    .withMessage("Password must not exceed 72 UTF-8 bytes"),
  respondWithValidationErrors,
];
