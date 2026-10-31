
import mongoose from "mongoose";

import dotenv_config from "../config/dotenv.config.js";
import pool from "../config/postgresql.db.js";
import Workspace from "../models/workspace.model.js";

const cleanup = async () => {
  let client;

  try {
    await mongoose.connect(dotenv_config.MONGO_URI);
    console.log("MongoDB connected");

    const testStudentId = "6ae5ac4760745b7903bc51ca";

    const workspace = await Workspace.findOne({
      user: testStudentId,
    });

    if (!workspace) {
      console.log("Test workspace not found");
      return;
    }

    const quoteIdentifier = (value) =>
      `"${value.replaceAll('"', '""')}"`;

    client = await pool.connect();

    // Remove the test schema and its objects.
    await client.query(
      `DROP SCHEMA IF EXISTS ${quoteIdentifier(workspace.schemaName)} CASCADE`
    );

    console.log("Test schema deleted");

    // Remove the database connection privilege.
    await client.query(
      `REVOKE CONNECT ON DATABASE ${quoteIdentifier(dotenv_config.PG_DATABASE)} FROM ${quoteIdentifier(workspace.dbUsername)}`
    );

    // Remove the test role.
    await client.query(
      `DROP ROLE IF EXISTS ${quoteIdentifier(workspace.dbUsername)}`
    );

    console.log("Test PostgreSQL role deleted");

    // Remove the MongoDB workspace record.
    await Workspace.deleteOne({ _id: workspace._id });

    console.log("Test MongoDB workspace deleted");
    console.log("Cleanup completed successfully");

  } catch (error) {
    console.error("Cleanup failed:", error.message);
  } finally {
    if (client) client.release();

    await pool.end();
    await mongoose.disconnect();
  }
};

cleanup();
