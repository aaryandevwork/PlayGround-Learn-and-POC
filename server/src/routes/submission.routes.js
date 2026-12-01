import express from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js";
import { getAllSubmissions, getMySubmissions, getSubmissionById } from "../controllers/submission.controller.js";

const router = express.Router();

// Student submission history
router.get("/me", authenticate ,getMySubmissions);

// Admin submissions — keep before /:id
router.get("/admin", authenticate, authorizeAdmin, getAllSubmissions)

// Specific submission
router.get("/:id", authenticate, getSubmissionById)



export default router;