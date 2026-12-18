import express from "express";
import {
  changeUserPasswordController,
  deleteUserController,
  getAllUsersController,
  updateUserController,
} from "../controllers/users.controller.js";
import {
  authenticate,
  authorizeAdmin,
} from "../middlewares/auth.middleware.js";
import {
  changeUserPasswordValidator,
  updateUserValidator,
  userIdValidator,
} from "../validators/user.validator.js";

const router = express.Router();

router.get("/", authenticate, authorizeAdmin, getAllUsersController);
router.patch(
  "/:id/password",
  authenticate,
  authorizeAdmin,
  changeUserPasswordValidator,
  changeUserPasswordController,
);
router.patch(
  "/:id",
  authenticate,
  authorizeAdmin,
  updateUserValidator,
  updateUserController,
);
router.delete(
  "/:id",
  authenticate,
  authorizeAdmin,
  userIdValidator,
  deleteUserController,
);

export default router;
