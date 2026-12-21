import express from "express"
import pythonRouter from "../routes/python.routes.js"
import sqlRouter from "../routes/sql.routes.js"
import questionRouter from '../routes/questions.routes.js'
import authRouter from "../routes/auth.routes.js"
import submissionRouter from "../routes/submission.routes.js";
import usersRouter from "../routes/users.routes.js"
import dashboardRouter from "../routes/dashboard.routes.js"
import leaderboardRoutes from "../routes/leaderboard.routes.js"

import cors from 'cors';
import cookieParser from "cookie-parser";
import morgan from "morgan";

const app = express();


app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:4173',
    credentials: true,
}));

app.use("/api/code", pythonRouter)
app.use("/api/code", sqlRouter)
app.use("/api/questions", questionRouter);
app.use("/api/auth", authRouter)
app.use("/api/submission",submissionRouter)
app.use("/api/users",usersRouter);
app.use("/api/dashboard", dashboardRouter)
app.use("/api/leaderboard", leaderboardRoutes);

export default app;