import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { getMySubmissions } from "../controllers/submission.controller.js";

const router = express.Router();

router.get("/me", authenticate ,getMySubmissions);

export default router;