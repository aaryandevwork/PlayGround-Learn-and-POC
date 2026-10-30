import pg from "pg";
import dotenv_config from "./dotenv.config.js";

const { Pool } = pg;

const pool = new Pool({
  user : dotenv_config.PG_ADMIN_USER,
  password : dotenv_config.PG_ADMIN_PASSWORD,
  host : dotenv_config.PG_HOST,
  port : dotenv_config.PG_PORT,
  database : dotenv_config.PG_DATABASE
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

export default pool;