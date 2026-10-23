import app from "./app/app.js";
import connectDB from "./config/mongodb.db.js";

const PORT = 3000;

try {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
} catch (error) {
  console.error("Server startup failed:", error.message);
  process.exit(1);
}
