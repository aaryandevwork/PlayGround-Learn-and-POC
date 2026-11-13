import crypto from "node:crypto";
import pool from "../config/postgresql.db.js";
import dotenv_config from "../config/dotenv.config.js";

// Safely quote PostgreSQL identifiers.
const quoteIdentifier = (value) => `"${value.replaceAll('"', '""')}"`;

// Safely quote PostgreSQL string literals.
const quoteLiteral = (value) => `'${value.replaceAll("'", "''")}'`;

// Create a temporary environment for one test case.
export const createSqlEvaluationEnvironment = async (setupSql) => {
  if (typeof setupSql !== "string" || !setupSql.trim()) {
    throw new Error("Invalid setup SQL");
  }

  // Generate unique names for every evaluation.
  const evaluationId = crypto.randomUUID().replaceAll("-", "");

  const roleName = `judge_${evaluationId}`;
  const schemaName = `evaluation_${evaluationId}`;

  const roleIdentifier = quoteIdentifier(roleName);
  const schemaIdentifier = quoteIdentifier(schemaName);

  const password = crypto.randomBytes(32).toString("base64url");
  const passwordLiteral = quoteLiteral(password);

  const client = await pool.connect();

  let roleCreated = false;
  let schemaCreated = false;

  try {
    // 1. Create a restricted PostgreSQL role.
    await client.query(`
      CREATE ROLE ${roleIdentifier}
      LOGIN
      PASSWORD ${passwordLiteral}
      NOSUPERUSER
      NOCREATEDB
      NOCREATEROLE
      NOREPLICATION
      CONNECTION LIMIT 1
    `);

    roleCreated = true;

    // 2. Allow the role to connect to the database.
    await client.query(`
      GRANT CONNECT ON DATABASE
      ${quoteIdentifier(dotenv_config.PG_DATABASE)}
      TO ${roleIdentifier}
    `);

    // 3. Create a schema owned by the admin.
    // The student role will not own this schema.
    await client.query(`
      CREATE SCHEMA ${schemaIdentifier}
      AUTHORIZATION CURRENT_USER
    `);

    schemaCreated = true;

    // 4. Execute trusted question setup SQL.
    await client.query("BEGIN");

    try {
      await client.query(`SET LOCAL search_path TO ${schemaIdentifier}`);

      await client.query(setupSql);

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }

    // 5. Allow only required table operations.
    await client.query(`
      GRANT USAGE ON SCHEMA ${schemaIdentifier}
      TO ${roleIdentifier}
    `);

    await client.query(`
      GRANT SELECT, INSERT, UPDATE, DELETE
      ON ALL TABLES IN SCHEMA ${schemaIdentifier}
      TO ${roleIdentifier}
    `);

    // Required for SERIAL / sequence-based columns.
    await client.query(`
      GRANT USAGE, SELECT, UPDATE
      ON ALL SEQUENCES IN SCHEMA ${schemaIdentifier}
      TO ${roleIdentifier}
    `);

    // 6. Return connection details to the judge service.
    return {
      schemaName,
      connectionConfig: {
        user: roleName,
        password,
        host: dotenv_config.PG_HOST,
        port: dotenv_config.PG_PORT,
        database: dotenv_config.PG_DATABASE,
      },
    };
  } catch (error) {
    console.error("SQL evaluation environment creation failed:", error);

    // Clean up partially created resources.
    if (roleCreated) {
      await client
        .query(`DROP OWNED BY ${roleIdentifier}`)
        .catch(console.error);
    }

    if (schemaCreated) {
      await client
        .query(`DROP SCHEMA IF EXISTS ${schemaIdentifier} CASCADE`)
        .catch(console.error);
    }

    if (roleCreated) {
      await client
        .query(`DROP ROLE IF EXISTS ${roleIdentifier}`)
        .catch(console.error);
    }

    throw error;
  } finally {
    client.release();
  }
};

// Remove temporary evaluation resources.

export const cleanupSqlEvaluationEnvironment = async ({
  schemaName,
  connectionConfig,
}) => {
  const client = await pool.connect();

  try {
    const roleIdentifier = quoteIdentifier(connectionConfig.user);
    const schemaIdentifier = quoteIdentifier(schemaName);

    // 1. Revoke privileges granted to the temporary role.
    await client.query(`
      DROP OWNED BY ${roleIdentifier}
    `);

    // 2. Remove the temporary schema and its tables.
    await client.query(`
      DROP SCHEMA IF EXISTS ${schemaIdentifier} CASCADE
    `);

    // 3. Remove the temporary PostgreSQL role.
    await client.query(`
      DROP ROLE IF EXISTS ${roleIdentifier}
    `);
  } finally {
    client.release();
  }
};
