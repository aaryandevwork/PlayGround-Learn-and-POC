import express from 'express';
import { createQuestions, getQuestions } from '../controllers/question.controller.js';
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js"
import { createQuestionValidator } from '../validators/question.validator.js';

const router = express.Router();

//create question api
router.post("/",authenticate, authorizeAdmin,createQuestionValidator ,createQuestions);

//get all question
router.get("/", authenticate, getQuestions);


export default router;  