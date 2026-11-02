import mongoose from "mongoose";
import { Client } from "pg";
import Cursor from "pg-cursor";
import { performance } from "node:perf_hooks";

import Workspace from "../models/workspace.model.js";
import { decrypt } from "../utils/encryption.util.js";
import dotenv_config from "../config/dotenv.config.js";

const MAX_ROWS = 1000;
const BATCH_SIZE = 25;

const MAX_RESPONSE_BYTES = 1024 * 1024;
const MAX_ROWS_BYTES = 900 * 1024;

// Safely quote PostgreSQL identifiers.
const quoteIdentifier = (value) => {
  return `"${value.replaceAll('"', '""')}"`;
};

// Convert cursor.read() callback into a Promise.
const readCursor = (cursor, count) => {
  return new Promise((resolve, reject) => {
    cursor.read(count, (error, rows, result) => {
      if (error) {
        reject(error);
        return;
      }

      resolve({ rows, result });
    });
  });
};

// Close cursor safely.
const closeCursor = (cursor) => {
  return new Promise((resolve) => {
    cursor.close((error) => {
      if (error) {
        console.error("Cursor cleanup error:", error);
      }

      resolve();
    });
  });
};

export const executeSQL = async (req, res) => {
  let client;
  let cursor;

  try {
    // 1. Get authenticated student ID
    const userId = req.user?.userId;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // 2. Validate SQL query
    const { query } = req.body;

    if (typeof query !== "string" || !query.trim()) {
      return res.status(400).json({
        success: false,
        message: "SQL query is required",
      });
    }

    if (query.length > 10000) {
      return res.status(400).json({
        success: false,
        message: "SQL query is too large",
      });
    }

    // 3. Find student's workspace
    const workspace = await Workspace.findOne({
      user: userId,
    }).lean();

    console.log("Authenticated User ID:", userId);

console.log("Workspace User ID:", workspace?.user?.toString());

console.log("Workspace Schema:", workspace?.schemaName);

console.log("Workspace DB Username:", workspace?.dbUsername);

    if (!workspace) {
      return res.status(404).json({
        success: false,
        message: "Student workspace not found",
      });
    }

    if (workspace.status !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "Student workspace is inactive",
      });
    }

    // 4. Decrypt student's PostgreSQL password
    const dbPassword = decrypt(workspace.encryptedPassword);

    // 5. Create student-specific PostgreSQL connection
    client = new Client({
      user: workspace.dbUsername,
      password: dbPassword,
      host: dotenv_config.PG_HOST,
      port: Number(dotenv_config.PG_PORT),
      database: dotenv_config.PG_DATABASE,

      connectionTimeoutMillis: 5000,

      options:
        "-c statement_timeout=5000 -c lock_timeout=2000 -c idle_in_transaction_session_timeout=5000",
    });

    await client.connect();

    // 6. Set student's own schema as default
    await client.query(
      `SET search_path TO ${quoteIdentifier(workspace.schemaName)}`,
    );

    // 7. Execute query using cursor
    const startTime = performance.now();

    cursor = client.query(new Cursor(query));

    const rows = [];
    let columns = [];
    let command = null;
    let affectedRowCount = null;

    let rowsBytes = 0;
    let truncated = false;

    while (true) {
      const remainingRows = MAX_ROWS - rows.length;

      // Check whether more than MAX_ROWS exist.
      if (remainingRows === 0) {
        const probe = await readCursor(cursor, 1);

        if (probe.rows.length > 0) {
          truncated = true;
        }

        if (probe.result?.fields?.length) {
          columns = probe.result.fields.map((field) => field.name);
        }

        if (probe.result?.command) {
          command = probe.result.command;
        }

        if (probe.result?.rowCount != null) {
          affectedRowCount = probe.result.rowCount;
        }

        break;
      }

      const currentBatchSize = Math.min(BATCH_SIZE, remainingRows);

      const { rows: batchRows, result } = await readCursor(
        cursor,
        currentBatchSize,
      );

      // Capture query metadata.
      if (result?.fields) {
        columns = result.fields.map((field) => field.name);
      }

      if (result?.command) {
        command = result.command;
      }

      if (result?.rowCount != null) {
        affectedRowCount = result.rowCount;
      }

      // No more rows.
      if (batchRows.length === 0) {
        break;
      }

      // Add rows while respecting the result-size limit.
      for (const row of batchRows) {
        const serializedRow = JSON.stringify(row);
        const rowBytes = Buffer.byteLength(serializedRow, "utf8");

        const separatorBytes = rows.length > 0 ? 1 : 0;

        if (rowsBytes + rowBytes + separatorBytes > MAX_ROWS_BYTES) {
          truncated = true;
          break;
        }

        rows.push(row);
        rowsBytes += rowBytes + separatorBytes;
      }

      // Stop fetching if the byte limit was reached.
      if (truncated) {
        break;
      }

      // Fewer rows than requested means the cursor is exhausted.
      if (batchRows.length < currentBatchSize) {
        break;
      }
    }

    const executionTime = Math.round(performance.now() - startTime);

    // 8. Prepare API response.
    const responseData = {
      rows,
      columns,

      rowCount:
        command === "SELECT" || (command === null && columns.length > 0)
          ? rows.length
          : (affectedRowCount ?? rows.length),

      command,
      executionTime,
      truncated,
    };

    const responseBody = JSON.stringify({
      success: true,
      data: responseData,
    });

    // Final exact response-size check.
    if (Buffer.byteLength(responseBody, "utf8") > MAX_RESPONSE_BYTES) {
      return res.status(413).json({
        success: false,
        message: "Query result metadata is too large",
      });
    }

    return res.status(200).type("application/json").send(responseBody);
  } catch (error) {
    console.error("SQL execution error:", error);

    return res.status(400).json({
      success: false,
      message:
        error.code === "57014" ? "Query execution timed out" : error.message,
      code: error.code,
    });
  } finally {
    // 9. Always close cursor first.
    if (cursor) {
      await closeCursor(cursor);
    }

    // 10. Always close PostgreSQL connection.
    if (client) {
      await client.end().catch((error) => {
        console.error("PostgreSQL connection cleanup error:", error);
      });
    }
  }
};
