import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { getMySubmissions, getSubmissionById } from "../controllers/submission.controller.js";

const router = express.Router();

router.get("/me", authenticate ,getMySubmissions);

router.get("/:id", authenticate, getSubmissionById)

export default router;