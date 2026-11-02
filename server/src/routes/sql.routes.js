import { Router } from 'express';
import { executeSQL } from '../controllers/sql.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.post("/sql", authenticate ,executeSQL)

export default router;