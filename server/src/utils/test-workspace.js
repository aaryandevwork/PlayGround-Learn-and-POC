import mongoose from "mongoose";
import pg from "pg";

import dotenv_config from "../config/dotenv.config.js";
import Workspace from "../models/workspace.model.js";
import { decrypt } from "./encryption.util.js";

const { Client } = pg;

const testWorkspace = async () => {
  let studentClient;

  try {
    // 1. Connect MongoDB
    await mongoose.connect(dotenv_config.MONGO_URI);
    console.log("MongoDB connected");

    const studentId = "6adf6693a03489f3c29c418b";

    // 2. Retrieve existing workspace
    const workspace = await Workspace.findOne({
      user: studentId,
    });

    if (!workspace) {
      throw new Error("Student workspace not found");
    }

    // 3. Decrypt student password
    const studentPassword = decrypt(workspace.encryptedPassword);

    // 4. Create direct PostgreSQL connection as student
    studentClient = new Client({
      user: workspace.dbUsername,
      password: studentPassword,
      host: dotenv_config.PG_HOST,
      port: dotenv_config.PG_PORT,
      database: dotenv_config.PG_DATABASE,
    });

    await studentClient.connect();

    console.log("Student PostgreSQL connection successful");

    // 5. Test own schema access
    const ownSchema = workspace.schemaName;

    const quoteIdentifier = (value) => `"${value.replaceAll('"', '""')}"`;

    await studentClient.query(`
      CREATE TABLE ${quoteIdentifier(ownSchema)}.workspace_test (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100)
      )
    `);

    console.log("Own schema table creation: PASSED");

    // 6. Test public schema restriction
    try {
      await studentClient.query(`
    CREATE TABLE public.unauthorized_test (
      id INT
    )
  `);

      throw new Error("Public schema restriction FAILED");
    } catch (error) {
      if (error.code === "42501") {
        console.log("Public schema restriction: PASSED");
      } else {
        throw error;
      }
    }

    // 7. Remove test table
    await studentClient.query(`
      DROP TABLE ${quoteIdentifier(ownSchema)}.workspace_test
    `);

    // 8. Test access to another student's schema
    try {
      await studentClient.query(`
    SELECT * FROM student_b.isolation_test
  `);

      console.log("Cross-student READ restriction: FAILED");
    } catch (error) {
      if (error.code === "42501") {
        console.log("Cross-student READ restriction: PASSED");
      } else {
        throw error;
      }
    }

    // 9. Test writing into another student's schema
    try {
      await studentClient.query(`
    INSERT INTO student_b.isolation_test (id, secret)
    VALUES (2, 'Unauthorized Data')
  `);

      console.log("Cross-student WRITE restriction: FAILED");
    } catch (error) {
      if (error.code === "42501") {
        console.log("Cross-student WRITE restriction: PASSED");
      } else {
        throw error;
      }
    }

    console.log("Workspace permission test completed");
  } catch (error) {
    console.error("Workspace test failed:", error.message);
  } finally {
    if (studentClient) {
      await studentClient.end();
    }

    await mongoose.disconnect();
  }
};

testWorkspace();
