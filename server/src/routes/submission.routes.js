import express from "express";
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js";
import {
  deleteAdminSubmissions,
  getAdminSubmissionById,
  getAllSubmissions,
  getMySubmissions,
  getSubmissionById,
} from "../controllers/submission.controller.js";

const router = express.Router();

// Student submission history
router.get("/me", authenticate ,getMySubmissions);

// Admin submissions — keep before /:id
router.get("/admin", authenticate, authorizeAdmin, getAllSubmissions);
router.delete("/admin", authenticate, authorizeAdmin, deleteAdminSubmissions);

// admin get submission by id
router.get("/admin/:id", authenticate, authorizeAdmin, getAdminSubmissionById)

// Specific submission
router.get("/:id", authenticate, getSubmissionById)



export default router;