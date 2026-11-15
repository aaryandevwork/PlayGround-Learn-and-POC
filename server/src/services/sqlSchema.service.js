
import { Client } from "pg";

// Safely quote PostgreSQL identifiers.
const quoteIdentifier = (value) => {
  return `"${value.replaceAll('"', '""')}"`;
};

export const getSQLSchema = async ({
  connectionConfig,
  schemaName,
}) => {
  const client = new Client({
    ...connectionConfig,
    connectionTimeoutMillis: 5000,
  });

  let connected = false;

  try {
    await client.connect();
    connected = true;

    // Set the temporary schema as the search path.
    await client.query(
      `SET search_path TO ${quoteIdentifier(schemaName)}`
    );

    // 1. Fetch tables and their columns.
    const columnsResult = await client.query(
      `
        SELECT
          table_name,
          column_name,
          data_type,
          character_maximum_length,
          is_nullable,
          ordinal_position
        FROM information_schema.columns
        WHERE table_schema = $1
        ORDER BY table_name, ordinal_position
      `,
      [schemaName]
    );

    // 2. Fetch Primary Key and Foreign Key information.
    const constraintsResult = await client.query(
      `
        SELECT
          c.contype,
          src.relname AS table_name,
          src_col.attname AS column_name,
          tgt.relname AS referenced_table,
          tgt_col.attname AS referenced_column

        FROM pg_constraint c

        JOIN pg_class src
          ON src.oid = c.conrelid

        JOIN pg_namespace ns
          ON ns.oid = src.relnamespace

        JOIN LATERAL unnest(c.conkey)
          WITH ORDINALITY AS src_key(attnum, ord)
          ON TRUE

        JOIN pg_attribute src_col
          ON src_col.attrelid = src.oid
          AND src_col.attnum = src_key.attnum

        LEFT JOIN pg_class tgt
          ON tgt.oid = c.confrelid

        LEFT JOIN LATERAL unnest(c.confkey)
          WITH ORDINALITY AS tgt_key(attnum, ord)
          ON tgt_key.ord = src_key.ord

        LEFT JOIN pg_attribute tgt_col
          ON tgt_col.attrelid = tgt.oid
          AND tgt_col.attnum = tgt_key.attnum

        WHERE ns.nspname = $1
          AND c.contype IN ('p', 'f')

        ORDER BY src.relname, src_key.ord
      `,
      [schemaName]
    );

    // 3. Organize constraints for easy lookup.
    const primaryKeys = new Set();
    const foreignKeys = new Map();

    for (const constraint of constraintsResult.rows) {
      const key = `${constraint.table_name}.${constraint.column_name}`;

      if (constraint.contype === "p") {
        primaryKeys.add(key);
      }

      if (constraint.contype === "f") {
        if (!foreignKeys.has(key)) {
          foreignKeys.set(key, []);
        }

        foreignKeys.get(key).push({
          table: constraint.referenced_table,
          column: constraint.referenced_column,
        });
      }
    }

    // 4. Group columns under their respective tables.
    const tablesMap = new Map();

    for (const column of columnsResult.rows) {
      const tableName = column.table_name;

      if (!tablesMap.has(tableName)) {
        tablesMap.set(tableName, {
          name: tableName,
          columns: [],
        });
      }

      const key = `${tableName}.${column.column_name}`;
      const references = foreignKeys.get(key) || [];

      tablesMap.get(tableName).columns.push({
        name: column.column_name,
        type: column.data_type,
        maxLength: column.character_maximum_length,
        isNullable: column.is_nullable === "YES",
        isPrimaryKey: primaryKeys.has(key),
        isForeignKey: references.length > 0,
        references,
      });
    }

    return {
      tables: Array.from(tablesMap.values()),
    };

  } finally {
    if (connected) {
      await client.end();
    }
  }
};
