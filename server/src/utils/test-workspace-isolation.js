import mongoose from "mongoose";
import pg from "pg";

import dotenv_config from "../config/dotenv.config.js";
import Workspace from "../models/workspace.model.js";
import { decrypt } from "../utils/encryption.util.js";

const { Client } = pg;

const STUDENT_A_ID = "6adf6693a03489f3c29c418b";
const STUDENT_B_ID = "6adf635e8a4ad01c3f4c594d";

const quoteIdentifier = (value) => {
  return `"${value.replaceAll('"', '""')}"`;
};

const testIsolation = async () => {
  let studentAClient;

  try {
    await mongoose.connect(dotenv_config.MONGO_URI);
    console.log("MongoDB connected");

    // 1. Retrieve both workspaces
    const [workspaceA, workspaceB] = await Promise.all([
      Workspace.findOne({ user: STUDENT_A_ID }),
      Workspace.findOne({ user: STUDENT_B_ID }),
    ]);

    if (!workspaceA || !workspaceB) {
      throw new Error("One or both student workspaces not found");
    }

    console.log("Both student workspaces found");

    // 2. Connect using Student A credentials
    studentAClient = new Client({
      user: workspaceA.dbUsername,
      password: decrypt(workspaceA.encryptedPassword),
      host: dotenv_config.PG_HOST,
      port: Number(dotenv_config.PG_PORT),
      database: dotenv_config.PG_DATABASE,
    });

    await studentAClient.connect();

    console.log("Student A PostgreSQL connection successful");

    await studentAClient.query(
      `SET search_path TO ${quoteIdentifier(workspaceA.schemaName)}`,
    );

    // 3. Check Student A own schema access
    const ownResult = await studentAClient.query(`
      SELECT current_user, current_schema()
    `);

    console.log("Own workspace access: PASSED");
    console.log(ownResult.rows);

    const schemaB = quoteIdentifier(workspaceB.schemaName);

    // 4. Test cross-student READ
    try {
      await studentAClient.query(`
        SELECT * FROM ${schemaB}.isolation_test
      `);

      throw new Error("Cross-student READ restriction FAILED");
    } catch (error) {
      if (error.code === "42501") {
        console.log("Cross-student READ restriction: PASSED");
      } else {
        throw error;
      }
    }

    // 5. Test cross-student WRITE
    try {
      await studentAClient.query(`
        INSERT INTO ${schemaB}.isolation_test (id, secret)
        VALUES (2, 'Unauthorized Data')
      `);

      throw new Error("Cross-student WRITE restriction FAILED");
    } catch (error) {
      if (error.code === "42501") {
        console.log("Cross-student WRITE restriction: PASSED");
      } else {
        throw error;
      }
    }

    console.log("Student isolation test completed");
  } catch (error) {
    console.error("Isolation test failed:", error.message);
  } finally {
    if (studentAClient) {
      await studentAClient.end();
    }

    await mongoose.disconnect();
  }
};

testIsolation();
