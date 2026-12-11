import express from 'express'
import { authenticate, authorizeAdmin } from '../middlewares/auth.middleware.js'
import { getAdminDashboard, getStudentDashboard } from '../controllers/dashboard.controller.js';


const router = express.Router();

router.get("/admin",authenticate, authorizeAdmin, getAdminDashboard)

router.get("/student",authenticate, getStudentDashboard)

export default router;