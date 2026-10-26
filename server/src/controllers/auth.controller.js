import { matchedData } from "express-validator";
import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs"

export const registerUserController = async (req, res) => {
  const { name, email, password } = matchedData(req);

  const isUserAllreadyExists = await userModel.findOne({ email });

  if (isUserAllreadyExists) {
    return res.status(400).json({
      message: "User allready exists with this Email address",
      errors: [
        {
          field: "email",
          message : "User allready exists with this Email address",
        },
      ],
    });
  }

  const user = await userModel.create({
    name,
    email,
    passwordHash : await bcrypt.hash(password,12),
  })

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
