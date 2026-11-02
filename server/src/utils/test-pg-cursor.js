import pg from "pg";
import Cursor from "pg-cursor";
import dotenv_config from "../config/dotenv.config.js";

const { Client } = pg;

const testCursor = async () => {
  const client = new Client({
    user: dotenv_config.PG_ADMIN_USER,
    password: dotenv_config.PG_ADMIN_PASSWORD,
    host: dotenv_config.PG_HOST,
    port: Number(dotenv_config.PG_PORT),
    database: dotenv_config.PG_DATABASE,
  });

  let cursor;

  try {
    await client.connect();
    console.log("PostgreSQL connected");

    cursor = client.query(
  new Cursor(`
    DELETE FROM cursor_test
    WHERE id = 102
    RETURNING id
  `)
);

    cursor.read(100, (error, rows, result) => {
      if (error) {
        console.error("Cursor error:", error);
        return;
      }

      console.log("Rows:", rows);
      console.log("Result:", result);

      cursor.close(async (closeError) => {
        if (closeError) console.error(closeError);

        await client.end();
        console.log("INSERT RETURNING test completed");
      });
    });
  } catch (error) {
    console.error("Test failed:", error);
    if (cursor) {
      cursor.close(() => client.end());
    } else {
      await client.end().catch(() => {});
    }
  }
};

testCursor();
