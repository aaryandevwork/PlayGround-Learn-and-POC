import mongoose from "mongoose";

import dotenv_config from "../config/dotenv.config.js";
import { createStudentWorkspace } from "../services/workspace.service.js";
import User from "../models/user.model.js";

const runTest = async () => {
  try {
    await mongoose.connect(dotenv_config.MONGO_URI);
    console.log("MongoDB connected");

    // Student B ki email se user find karo
    const studentB = await User.findOne({
      email: "aaryan@gmail.com",
    });

    if (!studentB) {
      throw new Error("Student B not found. Register Student B first.");
    }

    // Create PostgreSQL workspace
    const workspace = await createStudentWorkspace(studentB._id);

    console.log("Student B workspace created/found:");
    console.log({
      userId: studentB._id,
      schemaName: workspace.schemaName,
      dbUsername: workspace.dbUsername,
      status: workspace.status,
    });

  } catch (error) {
    console.error("Test failed:", error);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};

runTest();