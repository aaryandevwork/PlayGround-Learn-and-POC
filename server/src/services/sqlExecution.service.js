
import crypto from "node:crypto";
import pg from "pg";

const { Client } = pg;

const quoteIdentifier = (value) =>
  `"${value.replaceAll('"', '""')}"`;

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

  try {
    // 1. Connect using the restricted student role.
    await client.connect();
    connected = true;

    // 2. Set the evaluation schema as the search path.
    await client.query(
      `SET search_path TO ${quoteIdentifier(schemaName)}`
    );

    // 3. Execute the student's query.
    // A unique prepared statement name makes PostgreSQL use
    // the extended query protocol, which rejects multiple statements.
    const result = await client.query({
      name: `evaluation_${crypto.randomUUID().replaceAll("-", "")}`,
      text: query,
      values: [],
    });

    // 4. Return the execution result.
    return {
      fields: result.fields,
      rows: result.rows,
      rowCount: result.rowCount,
      command: result.command,
    };

  } finally {
    // 5. Close the student's database connection.
    if (connected) {
      await client.end();
    }
  }
};
