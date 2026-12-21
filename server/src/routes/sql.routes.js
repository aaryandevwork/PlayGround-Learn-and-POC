import { Router } from 'express';
import { executeSQL, getSQLQuestionSchema, runSQL, submitSQL } from '../controllers/sql.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

// SQL Playground: execute a free-form query
router.post("/sql", authenticate ,executeSQL)

// SQL Question: submit query for evaluation
router.post("/sql/submit", authenticate, submitSQL);

router.post("/sql/run", authenticate, runSQL);

router.get("/sql/:questionId/schema", authenticate, getSQLQuestionSchema);

export default router;