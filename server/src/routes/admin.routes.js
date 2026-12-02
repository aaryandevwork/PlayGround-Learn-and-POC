import express from 'express'
import { authenticate, authorizeAdmin } from '../middlewares/auth.middleware.js'
import { getAdminDashboard } from '../controllers/adminDashboard.controller.js';


const router = express.Router();

router.get("/dashboard",authenticate, authorizeAdmin, getAdminDashboard)

export default router;