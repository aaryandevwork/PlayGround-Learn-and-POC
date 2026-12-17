import mongoose from "mongoose";
import { Client } from "pg";
import Cursor from "pg-cursor";
import { performance } from "node:perf_hooks";

import Workspace from "../models/workspace.model.js";
import { decrypt } from "../utils/encryption.util.js";
import dotenv_config from "../config/dotenv.config.js";

import Question from "../models/question.model.js";
import Submission from "../models/submission.model.js";

import {
  cleanupSqlEvaluationEnvironment,
  createSqlEvaluationEnvironment,
} from "../services/sqlEvaluationEnvironment.service.js";

import { executeStudentQuery } from "../services/sqlExecution.service.js";
import { compareSqlResults } from "../services/sqlJudge.service.js";
import { getSQLSchema } from "../services/sqlSchema.service.js";
import { calculateSubmissionScore } from "../utils/submissionScoring.js";
import { getNextSubmissionNumber } from "../utils/numberGenerator.js";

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

export const submitSQL = async (req, res) => {
  try {
    // 1. Validate authenticated user
    const userId = req.user?.userId;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // 2. Validate request body
    const { questionId, query } = req.body;

    if (!mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Valid question ID is required",
      });
    }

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

    // 3. Find published SQL question
    const question = await Question.findOne({
      _id: questionId,
      type: "sql",
      isPublished: true,
    })
      .select("sqlTestCases points")
      .lean();

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "SQL question not found",
      });
    }

    const testCases = question.sqlTestCases;

    if (!Array.isArray(testCases) || testCases.length === 0) {
      return res.status(500).json({
        success: false,
        message: "Question has no valid test cases",
      });
    }

    // 4. Evaluate student query against hidden test cases
    let passedTestCases = 0;
    let verdict = "ACCEPTED";

    for (const testCase of testCases) {
      let environment;

      try {
        // Create a fresh environment for this test case
        environment = await createSqlEvaluationEnvironment(testCase.setupSql);

        let actualResult;

        try {
          // Execute query using the restricted PostgreSQL role
          actualResult = await executeStudentQuery({
            query,
            connectionConfig: environment.connectionConfig,
            schemaName: environment.schemaName,
          });
        } catch (error) {
          console.error("Student SQL execution failed:", error);

          if (error.code === "57014") {
            verdict = "TIME_LIMIT_EXCEEDED";
          } else if (error.code === "OUTPUT_LIMIT_EXCEEDED") {
            verdict = "OUTPUT_LIMIT_EXCEEDED";
          } else if (
            error.code === "42601" ||
            error.code === "42703" ||
            error.code === "42P01"
          ) {
            // Common student SQL errors:
            // 42601: Syntax error
            // 42703: Undefined column
            // 42P01: Undefined table
            verdict = "RUNTIME_ERROR";
          } else {
            // Unknown errors may be infrastructure failures.
            throw error;
          }

          break;
        }

        // MVP currently evaluates SELECT queries only
        if (actualResult.command !== "SELECT") {
          verdict = "WRONG_ANSWER";
          break;
        }

        // Compare actual result with expected result
        const comparison = compareSqlResults(actualResult, testCase);

        if (!comparison.passed) {
          verdict = "WRONG_ANSWER";
          break;
        }

        passedTestCases++;
      } finally {
        // Always remove the temporary environment
        if (environment) {
          await cleanupSqlEvaluationEnvironment(environment);
        }
      }
    }

    // 5. Calculate submission score
    const { attemptNumber, pointsAwarded } = await calculateSubmissionScore({
      userId,
      questionId: question._id,
      verdict,
      questionPoints: question.points,
    });

    // 6. Generate global submission number
    const submissionNumber = await getNextSubmissionNumber();

    // 7. Save submission
    const submission = await Submission.create({
      submissionNumber,
      user: userId,
      question: question._id,
      language: "sql",
      code: query,
      verdict,
      passedTestCases,
      totalTestCases: testCases.length,
      attemptNumber,
      pointsAwarded,
    });

    return res.status(201).json({
      success: true,
      message: "SQL submission evaluated successfully",
      data: {
        submissionId: submission._id,
        submissionNumber : submission.submissionNumber,
        verdict,
        passedTestCases,
        totalTestCases: testCases.length,
        attemptNumber,
        pointsAwarded,
      },
    });
  } catch (error) {
    console.error("SQL submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to evaluate SQL submission",
    });
  }
};

export const runSQL = async (req, res) => {
  let environment;

  try {
    const userId = req.user?.userId;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const { questionId, query } = req.body;

    // Validate question ID
    if (!mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Valid question ID is required",
      });
    }

    // Validate SQL query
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

    // Fetch published SQL question
    const question = await Question.findOne({
      _id: questionId,
      type: "sql",
      isPublished: true,
    })
      .select("sampleSetupSql")
      .lean();

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "SQL question not found",
      });
    }

    if (!question.sampleSetupSql?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Sample SQL setup is not available",
      });
    }

    // Create temporary environment
    environment = await createSqlEvaluationEnvironment(question.sampleSetupSql);

    // Execute student's query
    const result = await executeStudentQuery({
      query,
      connectionConfig: environment.connectionConfig,
      schemaName: environment.schemaName,
    });

    return res.status(200).json({
      success: true,
      message: "SQL query executed successfully",
      data: {
        fields: result.fields,
        rows: result.rows,
        rowCount: result.rowCount,
      },
    });
  } catch (error) {
    console.error("SQL run error:", error);

    return res.status(200).json({
      success: false,
      message: error.message || "SQL execution failed",
    });
  } finally {
    if (environment) {
      try {
        await cleanupSqlEvaluationEnvironment(environment);
      } catch (cleanupError) {
        console.error("SQL environment cleanup failed:", cleanupError);
      }
    }
  }
};

export const getSQLQuestionSchema = async (req, res) => {
  let environment;

  try {
    // 1. Validate authenticated user
    const userId = req.user?.userId;

    if (!userId || !mongoose.isValidObjectId(userId)) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    // 2. Validate question ID
    const { questionId } = req.params;

    if (!mongoose.isValidObjectId(questionId)) {
      return res.status(400).json({
        success: false,
        message: "Valid question ID is required",
      });
    }

    // 3. Find published SQL question
    const question = await Question.findOne({
      _id: questionId,
      type: "sql",
      isPublished: true,
    })
      .select("sampleSetupSql")
      .lean();

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "SQL question not found",
      });
    }

    if (!question.sampleSetupSql?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Sample SQL setup is not available",
      });
    }

    // 4. Create temporary PostgreSQL environment
    environment = await createSqlEvaluationEnvironment(question.sampleSetupSql);

    // 5. Fetch actual database schema
    const schema = await getSQLSchema({
      connectionConfig: environment.connectionConfig,
      schemaName: environment.schemaName,
    });

    // 6. Return schema
    return res.status(200).json({
      success: true,
      message: "Database schema fetched successfully",
      data: schema,
    });
  } catch (error) {
    console.error("SQL schema fetch error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch database schema",
    });
  } finally {
    // 7. Always cleanup temporary environment
    if (environment) {
      try {
        await cleanupSqlEvaluationEnvironment(environment);
      } catch (cleanupError) {
        console.error("SQL schema environment cleanup failed:", cleanupError);
      }
    }
  }
};
