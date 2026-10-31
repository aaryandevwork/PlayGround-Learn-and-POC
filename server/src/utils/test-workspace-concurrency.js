import mongoose from "mongoose";
import dotenv_config from "../config/dotenv.config.js";
import { createStudentWorkspace } from "../services/workspace.service.js";
import Workspace from "../models/workspace.model.js";

const testConcurrency = async () => {
  try {
    await mongoose.connect(dotenv_config.MONGO_URI);
    console.log("MongoDB connected");

    // Use a NEW valid MongoDB ObjectId for this test.
    const testStudentId = new mongoose.Types.ObjectId();

    console.log("Testing student:", testStudentId.toString());

    const [resultA, resultB] = await Promise.all([
      createStudentWorkspace(testStudentId),
      createStudentWorkspace(testStudentId),
    ]);

    console.log(
      "Same workspace returned:",
      resultA._id.toString() === resultB._id.toString()
    );

    const workspaceCount = await Workspace.countDocuments({
      user: testStudentId,
    });

    console.log("Workspace documents:", workspaceCount);

    console.log(
      "Concurrency test:",
      resultA._id.toString() === resultB._id.toString() &&
      workspaceCount === 1
        ? "PASSED"
        : "FAILED"
    );

  } catch (error) {
    console.error("Concurrency test failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

testConcurrency();
