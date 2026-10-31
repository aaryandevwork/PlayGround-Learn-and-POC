import crypto from "node:crypto";

import pool from "../config/postgresql.db.js";
import Workspace from "../models/workspace.model.js";
import { encrypt } from "../utils/encryption.util.js";
import dotenv_config from "../config/dotenv.config.js";

// Safely quote PostgreSQL identifiers such as role and schema names.
const quoteIdentifier = (value) => {
  return `"${value.replaceAll('"', '""')}"`;
};

// Safely quote PostgreSQL string literals.
const quoteLiteral = (value) => {
  return `'${value.replaceAll("'", "''")}'`;
};


export const createStudentWorkspace = async (userId) => {
  const studentId = userId.toString();

  if (!/^[a-fA-F0-9]{24}$/.test(studentId)) {
    throw new Error("Invalid student ID");
  }

  const dbUsername = `student_${studentId}`;
  const schemaName = `workspace_${studentId}`;

  const roleIdentifier = quoteIdentifier(dbUsername);
  const schemaIdentifier = quoteIdentifier(schemaName);

  const dbPassword = crypto.randomBytes(32).toString("base64url");
  const passwordLiteral = quoteLiteral(dbPassword);

  const client = await pool.connect();

  let lockAcquired = false;
  let roleCreated = false;
  let schemaCreated = false;

  try {
    // 1. Acquire a lock for this specific student
    await client.query(
      `SELECT pg_advisory_lock(hashtextextended($1, 0))`,
      [studentId]
    );

    lockAcquired = true;

    // 2. Check workspace AFTER acquiring the lock
    const existingWorkspace = await Workspace.findOne({
      user: userId,
    });

    if (existingWorkspace) {
      return existingWorkspace;
    }

    // 3. Create PostgreSQL role
    await client.query(`
      CREATE ROLE ${roleIdentifier}
      LOGIN
      PASSWORD ${passwordLiteral}
      NOSUPERUSER
      NOCREATEDB
      NOCREATEROLE
      NOREPLICATION
    `);

    roleCreated = true;

    // 4. Grant database connection permission
    await client.query(
      `GRANT CONNECT ON DATABASE ${quoteIdentifier(dotenv_config.PG_DATABASE)} TO ${roleIdentifier}`
    );

    // 5. Create student's private schema
    await client.query(`
      CREATE SCHEMA ${schemaIdentifier}
      AUTHORIZATION ${roleIdentifier}
    `);

    schemaCreated = true;

    // 6. Encrypt the password
    const encryptedPassword = encrypt(dbPassword);

    // 7. Save workspace metadata in MongoDB
    const workspace = await Workspace.create({
      user: userId,
      schemaName,
      dbUsername,
      encryptedPassword,
    });

    return workspace;

  } catch (error) {
    console.error("Workspace creation failed:", error);

    // Cleanup resources created by this request
    if (schemaCreated) {
      await client.query(
        `DROP SCHEMA IF EXISTS ${schemaIdentifier} CASCADE`
      ).catch((err) => {
        console.error("Schema cleanup failed:", err);
      });
    }

    if (roleCreated) {
      await client.query(
        `DROP ROLE IF EXISTS ${roleIdentifier}`
      ).catch((err) => {
        console.error("Role cleanup failed:", err);
      });
    }

    throw error;

  } finally {
    // 8. Release the student-specific lock
    if (lockAcquired) {
      await client.query(
        `SELECT pg_advisory_unlock(hashtextextended($1, 0))`,
        [studentId]
      ).catch((err) => {
        console.error("Advisory lock release failed:", err);
      });
    }

    client.release();
  }
};

