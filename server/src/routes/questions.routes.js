import express from 'express';
import { createQuestions, getAdminQuestionById, getQuestionById, getQuestions, updateQuestionPublishStatus } from '../controllers/question.controller.js';
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js"
import { createQuestionValidator } from '../validators/question.validator.js';

const router = express.Router();

//create question api
router.post("/",authenticate, authorizeAdmin,createQuestionValidator ,createQuestions);

//get all question
router.get("/", authenticate, getQuestions);


//publish and unPublish Question
router.patch("/:id/publish-status",authenticate, authorizeAdmin, updateQuestionPublishStatus);

//get single published question
router.get("/:id",authenticate,getQuestionById);

router.get("/admin/:id", authenticate, authorizeAdmin, getAdminQuestionById)

export default router;  