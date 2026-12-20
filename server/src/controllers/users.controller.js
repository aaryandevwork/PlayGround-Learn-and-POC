import mongoose from "mongoose";
import { matchedData } from "express-validator";
import bcrypt from "bcryptjs";
import userModel from "../models/user.model.js";

const allowedRoles = ["student", "admin", "team"];

// Escape special regex characters
const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

export const getAllUsersController = async (req, res) => {
  const { search = "", role, page = "1", limit = "10" } = req.query;

  // Validate pagination
  if (!/^\d+$/.test(page) || !/^\d+$/.test(limit)) {
    return res.status(400).json({
      message: "Page and limit must be valid positive numbers",
    });
  }

  const currentPage = Number(page);
  const pageSize = Number(limit);

  if (currentPage < 1 || pageSize < 1 || pageSize > 50) {
    return res.status(400).json({
      message: "Page must be >= 1 and limit must be between 1 and 50",
    });
  }

  // Validate role
  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({
      message: "Invalid role filter",
    });
  }

  // Validate search
  if (typeof search !== "string") {
    return res.status(400).json({
      message: "Search must be a string",
    });
  }

  const filter = {};

  if (search.trim()) {
    const safeSearch = escapeRegex(search.trim());

    filter.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { email: { $regex: safeSearch, $options: "i" } },
      { studentId: { $regex: safeSearch, $options: "i" } },
      { academicSection: { $regex: safeSearch, $options: "i" } },
    ];
  }

  if (role) {
    filter.role = role;
  }

  const skip = (currentPage - 1) * pageSize;

  const [users, totalUsers] = await Promise.all([
    userModel
      .find(filter)
      .select("name email studentId academicSection role createdAt updatedAt")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(pageSize)
      .lean(),

    userModel.countDocuments(filter),
  ]);

  res.status(200).json({
    message: "Users fetched successfully",
    data: {
      users,
      pagination: {
        totalUsers,
        currentPage,
        totalPages: Math.ceil(totalUsers / pageSize),
        pageSize,
      },
    },
  });
};

export const updateUserController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const { name, email, studentId, academicSection, role } = matchedData(req, {
      locations: ["body"],
    });
    const existingUser = await userModel.findById(id).select("role");

    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (id === req.user?.userId && existingUser.role !== role) {
      return res.status(403).json({
        success: false,
        message: "You cannot change your own role",
      });
    }

    const update = {
      $set: { name, email, studentId, academicSection, role },
    };

    if (existingUser.role !== role) {
      update.$unset = { refreshToken: 1 };
    }

    const updatedUser = await userModel
      .findByIdAndUpdate(id, update, {
        new: true,
        runValidators: true,
      })
      .select("name email studentId academicSection role createdAt updatedAt");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: { user: updatedUser },
    });
  } catch (error) {
    if (error.code === 11000) {
      const field = error.keyPattern?.studentId ? "student ID" : "email address";

      return res.status(409).json({
        success: false,
        message: `A user with this ${field} already exists`,
      });
    }

    console.error("updateUserController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update user",
    });
  }
};

export const changeUserPasswordController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    if (String(req.user?.userId) === id) {
      return res.status(403).json({
        success: false,
        message: "You can only change another user's password",
      });
    }

    const { password } = matchedData(req, {
      locations: ["body"],
    });
    const existingUser = await userModel.findById(id).select("_id");

    if (!existingUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      {
        $set: { passwordHash },
        $unset: { refreshToken: 1 },
      },
      { runValidators: true },
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User password changed successfully",
    });
  } catch (error) {
    console.error("changeUserPasswordController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to change user password",
    });
  }
};

export const deleteUserController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    if (id === req.user?.userId) {
      return res.status(403).json({
        success: false,
        message: "You cannot delete your own account",
      });
    }

    const deletedUser = await userModel.findByIdAndDelete(id).select("_id");

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: { id: deletedUser._id },
    });
  } catch (error) {
    console.error("deleteUserController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete user",
    });
  }
};