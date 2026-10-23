import express from 'express';
import { createQuestions, getQuestions } from '../controllers/question.controller.js';

const router = express.Router();

//create question api
router.post("/",createQuestions);

//get all question
router.get("/", getQuestions);


export default router;