import app from "./app/app.js";
import connectDB from "./config/mongodb.db.js";
import mongoose from "mongoose";
import postgresPool from "./config/postgresql.db.js";
import getLocalIP from "./utils/getLocalIP.js";
import { shutdownPythonExecutions } from "./services/pythonExecution.service.js";

const PORT = 3000;

try {
  await connectDB();

  const localIP = getLocalIP();

  const server = app.listen(PORT, () => {
    console.log(`\nServer running successfully!`);
    console.log(`Backend API: http://localhost:${PORT}/api`);
    console.log(`Backend LAN: http://${localIP}:${PORT}/api`);
    console.log(`Frontend LAN: http://${localIP}:4173\n`);
  });

  let isShuttingDown = false;
  const shutdown = async () => {
    if (isShuttingDown) return;
    isShuttingDown = true;

    console.log("Graceful shutdown started...");

    const serverClosed = new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });

    try {
      const shutdownResults = await Promise.allSettled([
        shutdownPythonExecutions(),
        serverClosed,
      ]);
      const shutdownFailure = shutdownResults.find(
        (result) => result.status === "rejected",
      );
      if (shutdownFailure) throw shutdownFailure.reason;

      console.log("Python executions stopped.");
      console.log("HTTP server closed.");

      await mongoose.disconnect();
      console.log("MongoDB disconnected.");

      await postgresPool.end();
      console.log("PostgreSQL pool closed.");
      
    } catch (error) {
      console.error("Server shutdown failed:", error);
      process.exitCode = 1;
    }
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
} catch (error) {
  console.error("Server startup failed:", error.message);
  process.exit(1);
}
