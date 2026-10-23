import app from "./app/app.js";
import connectDB from "./config/mongodb.db.js";

await connectDB();

app.listen(3000, () => {
    console.log("server running at port 3000");
})