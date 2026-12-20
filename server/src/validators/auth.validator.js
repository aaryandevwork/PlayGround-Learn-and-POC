import {body, validationResult} from 'express-validator';

export const registerValidator = [
    body("name")
        .exists().withMessage("Name is required").bail()
        .isString().withMessage("Name must be String").bail()
        .trim()
        .isLength({min : 3, max : 50}).withMessage("Name must be between 3 to 50 character"),
    body("email")
        .exists().withMessage("Email is required").bail()
        .isString().withMessage("Email must be String").bail()
        .trim()
        .normalizeEmail()
        .isLowercase().withMessage("Email must be in lowerCase")
        .isEmail().withMessage("Enter a valid email address"),
    body("studentId")
        .exists().withMessage("Student ID is required").bail()
        .isString().withMessage("Student ID must be a string").bail()
        .trim()
        .isLength({min : 1, max : 50}).withMessage("Student ID must be between 1 and 50 characters"),
    body("academicSection")
        .exists().withMessage("Academic section is required").bail()
        .isString().withMessage("Academic section must be a string").bail()
        .trim()
        .isLength({min : 1, max : 100}).withMessage("Academic section must be between 1 and 100 characters"),
    body("password")
        .exists().withMessage("Password is required").bail()
        .isString().withMessage("Password must be String").bail()
        .isLength({min : 8}).withMessage("Password must be minimum 8 characters"),
    body("confirmPassword")
        .exists().withMessage("confirmPassword is required").bail()
        .isString().withMessage("confirmPassword must be String").bail()
        .isLength({min : 8}).withMessage("confirmPassword must be minimum 8 characters").bail()
        .custom((value, {req}) => {
            if(value !== req.body.password){
                throw new Error("password do not match");
            }

            return true;
        }),

    (req, res, next) => {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                message : "Invalid request",
                errors : errors.array().map((err) => ({
                    field : err.path,
                    message : err.msg
                }))
            })
        }

        next();
    }
]

export const loginValidator = [
    body("email")
        .exists().withMessage("Email is required").bail()
        .isString().withMessage("Email must be String").bail()
        .trim()
        .normalizeEmail()
        .isEmail().withMessage("Enter a valid email address"),
    body("password")
        .exists().withMessage("Password is required").bail()
        .isString().withMessage("Password must be String").bail()
        .isLength({min : 8}).withMessage("Password must be minimum 8 characters"),

    (req, res, next) => {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                message : "Invalid request",
                errors : errors.array().map((err) => ({
                    field : err.path,
                    message : err.msg
                }))
            })
        }

        next();
    }
]