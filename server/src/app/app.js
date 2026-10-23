import express from "express"
import pythonRouter from "../routes/python.routes.js"
import sqlRouter from "../routes/sql.routes.js"
import cors from 'cors';

const app = express();

app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use("/api/code", pythonRouter)
app.use("/api/code", sqlRouter)

export default app;