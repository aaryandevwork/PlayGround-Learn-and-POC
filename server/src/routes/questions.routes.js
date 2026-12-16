import express from 'express';
import { createQuestions, deleteQuestion, exportQuestions, getAdminQuestionById, getQuestionById, getQuestions, getQuestionStats, importQuestions, updateQuestion, updateQuestionPublishStatus } from '../controllers/question.controller.js';
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js"
import { createQuestionValidator, importQuestionsValidator, updateQuestionValidator } from '../validators/question.validator.js';

const router = express.Router();

//create question api
router.post("/",authenticate, authorizeAdmin,createQuestionValidator ,createQuestions);

//get all question
router.get("/", authenticate, getQuestions);


//publish and unPublish Question
router.patch("/:id/publish-status",authenticate, authorizeAdmin, updateQuestionPublishStatus);

// Get student question statistics
router.get("/stats", authenticate, getQuestionStats);

// add bulk question
router.post("/import", authenticate, authorizeAdmin, importQuestionsValidator, importQuestions)

//retrive Bulk question
router.get("/export", authenticate, authorizeAdmin, exportQuestions)

//get single published question
router.get("/:id",authenticate,getQuestionById);

//get question to admin by id (give all data,  also user prevented data) 
router.get("/admin/:id", authenticate, authorizeAdmin, getAdminQuestionById)

//update
router.patch("/:id", authenticate, authorizeAdmin, updateQuestionValidator , updateQuestion)

//delete
router.delete("/:id", authenticate, authorizeAdmin, deleteQuestion)


export default router;  