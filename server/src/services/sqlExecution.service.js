
import crypto from "node:crypto";
import pg from "pg";
import Cursor from "pg-cursor";

const { Client } = pg;

const MAX_ROWS = 1000;
const BATCH_SIZE = 100;
const MAX_ROWS_BYTES = 900 * 1024;

const quoteIdentifier = (value) =>
  `"${value.replaceAll('"', '""')}"`;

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

const closeCursor = (cursor) => {
  return new Promise((resolve) => {
    cursor.close((error) => {
      if (error) {
        console.error("SQL Judge cursor cleanup error:", error);
      }
      resolve();
    });
  });
};

export const executeStudentQuery = async ({
  query,
  connectionConfig,
  schemaName,
}) => {
  if (typeof query !== "string" || !query.trim()) {
    throw new Error("SQL query is required");
  }

  if (!connectionConfig || !schemaName) {
    throw new Error("Evaluation environment details are required");
  }

  const client = new Client({
    ...connectionConfig,
    connectionTimeoutMillis: 5000,
    statement_timeout: 5000,
    lock_timeout: 2000,
    idle_in_transaction_session_timeout: 5000,
  });

  let connected = false;
  let cursor;

  try {
    await client.connect();
    connected = true;

    await client.query(
      `SET search_path TO ${quoteIdentifier(schemaName)}`
    );

    cursor = client.query(
      new Cursor(query)
    );

    const rows = [];
    let columns = [];

    let rowsBytes = 0;
    let outputLimitExceeded = false;

    while (true) {
      const remainingRows = MAX_ROWS - rows.length;

      // Check whether more than MAX_ROWS exist.
      if (remainingRows === 0) {
        const probe = await readCursor(cursor, 1);

        if (probe.rows.length > 0) {
          outputLimitExceeded = true;
        }

        break;
      }

      const currentBatchSize = Math.min(
        BATCH_SIZE,
        remainingRows
      );

      const { rows: batchRows, result } =
        await readCursor(cursor, currentBatchSize);

      if (result?.fields) {
        columns = result.fields.map(
          (field) => field.name
        );
      }

      if (batchRows.length === 0) {
        break;
      }

      for (const row of batchRows) {
        const serializedRow = JSON.stringify(row);
        const rowBytes = Buffer.byteLength(
          serializedRow,
          "utf8"
        );

        const separatorBytes = rows.length > 0 ? 1 : 0;

        if (
          rowsBytes + rowBytes + separatorBytes >
          MAX_ROWS_BYTES
        ) {
          outputLimitExceeded = true;
          break;
        }

        rows.push(row);
        rowsBytes += rowBytes + separatorBytes;
      }

      if (outputLimitExceeded) {
        break;
      }

      if (batchRows.length < currentBatchSize) {
        break;
      }
    }

    if (outputLimitExceeded) {
      const error = new Error("SQL output limit exceeded");
      error.code = "OUTPUT_LIMIT_EXCEEDED";
      throw error;
    }

    return {
      fields: columns.map((name) => ({ name })),
      rows,
      rowCount: rows.length,
      command: "SELECT",
    };

  } finally {
    if (cursor) {
      await closeCursor(cursor);
    }

    if (connected) {
      await client.end();
    }
  }
};
