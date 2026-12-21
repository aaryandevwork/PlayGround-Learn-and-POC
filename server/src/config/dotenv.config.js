import dotenv from "dotenv";
dotenv.config();

const dotenv_config = {
  MONGO_URI: process.env.MONGO_URI,
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,

  PG_ADMIN_USER: process.env.PG_ADMIN_USER,
  PG_ADMIN_PASSWORD: process.env.PG_ADMIN_PASSWORD,
  PG_HOST: process.env.PG_HOST,
  PG_PORT: Number(process.env.PG_PORT),
  PG_DATABASE: process.env.PG_DATABASE,

  WORKSPACE_ENCRYPTION_KEY: process.env.WORKSPACE_ENCRYPTION_KEY,

  NODE_ENV: process.env.NODE_ENV,
  CLIENT_URL: process.env.CLIENT_URL

};

export default dotenv_config;