import { Router } from 'express';
import { executeSQL, runSQL, submitSQL } from '../controllers/sql.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

// SQL Playground: execute query
router.post("/sql", authenticate ,executeSQL)

// SQL Question: submit query for evaluation
router.post("/sql/submit", authenticate, submitSQL);

router.post("/sql/run", authenticate, runSQL);

export default router;