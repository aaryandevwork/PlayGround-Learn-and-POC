import { matchedData } from "express-validator";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
  readRefreshToken,
} from "../utils/auth.util.js";

const REFRESH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

const getRefreshCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
  };
};

export const registerUserController = async (req, res) => {
  const { name, email, studentId, academicSection, password } = matchedData(req);

  const existingUser = await userModel.findOne({
    $or: [{ email }, { studentId }],
  });

  if (existingUser) {
    const duplicateField = existingUser.email === email ? "email" : "studentId";
    const message =
      duplicateField === "email"
        ? "User already exists with this email address"
        : "A user with this student ID already exists";

    return res.status(400).json({
      message,
      errors: [
        {
          field: duplicateField,
          message,
        },
      ],
    });
  }

  let user;

  try {
    user = await userModel.create({
      name,
      email,
      studentId,
      academicSection,
      passwordHash: await bcrypt.hash(password, 12),
    });
  } catch (error) {
    if (error.code === 11000) {
      const duplicateField = error.keyPattern?.studentId ? "studentId" : "email";
      const message =
        duplicateField === "email"
          ? "User already exists with this email address"
          : "A user with this student ID already exists";

      return res.status(409).json({
        message,
        errors: [{ field: duplicateField, message }],
      });
    }

    throw error;
  }

  res.status(201).json({
    message: "User registered successfully",
    data: {
      user: {
        name: user.name,
        email: user.email,
        studentId: user.studentId,
        academicSection: user.academicSection,
        id: user._id,
      },
    },
  });
};

export const loginUserController = async (req, res) => {
  const { email, password } = matchedData(req);

  const user = await userModel.findOne({ email }).select("+passwordHash");

  if (!user) {
    return res.status(400).json({
      message: "Invalid email and password",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid email and password",
    });
  }

  const accessToken = generateAccessToken({
    userId: user._id,
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    userId: user._id,
    role: user.role,
  });

  await userModel.findByIdAndUpdate(user._id, {
    refreshToken,
  });

  res.cookie("refreshToken", refreshToken, {
    ...getRefreshCookieOptions(),
    maxAge: REFRESH_COOKIE_MAX_AGE,
  });

  res.status(200).json({
    message: "User login successfully",
    data: {
      user: {
        email: user.email,
        name: user.name,
        studentId: user.studentId,
        academicSection: user.academicSection,
        id: user._id,
        role : user.role
      },
      accessToken,
    },
  });
};

export const getMeController = async (req, res) => {
  const { userId } = req.user;

  const user = await userModel.findById(userId);

  if (!user) {
    return res.status(404).json({
      message: "User not found",
    });
  }

  res.status(200).json({
    message: "User data fetched successfully",
    data: {
      email: user.email,
      name: user.name,
      studentId: user.studentId,
      academicSection: user.academicSection,
      id: user._id,
      role: user.role,
    },
  });
};

export const refreshController = async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({
      message: "Refresh token is required",
    });
  }

  try {
    const decoded = readRefreshToken(refreshToken);

    const { userId, role } = decoded;

    const user = await userModel.findById(userId).select("+refreshToken");

    if (!user) {
      return res.status(401).json({
        message: "Invalid refresh token",
      });
    }

    if (user.refreshToken !== refreshToken) {
      await userModel.findByIdAndUpdate(user._id, {
        refreshToken: null,
      });

      return res.status(401).json({
        message: "Refresh token mismatch",
      });
    }

    const accessToken = generateAccessToken({ userId, role });

    const newRefreshToken = generateRefreshToken({ userId, role });

    await userModel.findByIdAndUpdate(user._id, {
      refreshToken: newRefreshToken,
    });

    res.cookie("refreshToken", newRefreshToken, {
      ...getRefreshCookieOptions(),
      maxAge: REFRESH_COOKIE_MAX_AGE,
    });

    res.status(200).json({
      message: "token rotated successfully",
      data: {
        user: {
          name: user.name,
          email: user.email,
          studentId: user.studentId,
          academicSection: user.academicSection,
          id: user._id,
          role: user.role,
        },
        accessToken,
      },
    });
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired refresh token",
    });
  }
};


export const logoutController = async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;

  try {
    if (refreshToken) {
      const { userId } = readRefreshToken(refreshToken);

      const user = await userModel
        .findById(userId)
        .select("+refreshToken");

      // Invalidate only if this is the currently stored token.
      if (user && user.refreshToken === refreshToken) {
        user.refreshToken = undefined;
        await user.save();
      }
    }
  } catch (error) {
    // Invalid or expired tokens should not prevent local logout.
    console.error("Logout token validation failed:", error.message);
  }

  res.clearCookie("refreshToken", getRefreshCookieOptions());

  return res.status(200).json({
    message: "Logged out successfully",
  });
};
