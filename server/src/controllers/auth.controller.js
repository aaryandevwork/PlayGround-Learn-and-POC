import { matchedData } from "express-validator";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateAccessToken, generateRefreshToken } from "../utils/auth.util.js";

export const registerUserController = async (req, res) => {
  const { name, email, password } = matchedData(req);

  const isUserAllreadyExists = await userModel.findOne({ email });

  if (isUserAllreadyExists) {
    return res.status(400).json({
      message: "User allready exists with this Email address",
      errors: [
        {
          field: "email",
          message: "User allready exists with this Email address",
        },
      ],
    });
  }

  const user = await userModel.create({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 12),
  });

  res.status(201).json({
    message: "User registered successfully",
    data: {
      user: {
        name: user.name,
        email: user.email,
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
    userId : user._id,
    role : user.role
  });

  const refreshToken = generateRefreshToken({
    userId : user._id,
    role : user.role
  })

  await userModel.findByIdAndUpdate(user._id, {
    refreshToken
  })

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  })

  res.status(200).json({
    message: "User login successfully",
    data: {
      user: {
        email: user.email,
        name: user.name,
        id: user._id,
      },
      accessToken,
    },
  });
};
