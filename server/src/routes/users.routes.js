import express from "express";
import { getAllUsersController } from "../controllers/users.controller.js";
import { authenticate, authorizeAdmin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", authenticate, authorizeAdmin, getAllUsersController);

export default router;