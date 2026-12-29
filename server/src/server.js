import app from "./app/app.js";
import connectDB from "./config/mongodb.db.js";
import getLocalIP from "./utils/getLocalIP.js";

const PORT = 3000;

try {
  await connectDB();

  const localIP = getLocalIP();

  app.listen(PORT, () => {
    console.log(`\nServer running successfully!`);
    console.log(`Backend API: http://localhost:${PORT}/api`);
    console.log(`Backend LAN: http://${localIP}:${PORT}/api`);
    console.log(`Frontend LAN: http://${localIP}:4173\n`);
  });
} catch (error) {
  console.error("Server startup failed:", error.message);
  process.exit(1);
}
