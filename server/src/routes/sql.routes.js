import { Router } from 'express';
import { executeSQL } from '../controllers/sql.controller.js';

const router = Router();

router.post("/sql",executeSQL)

export default router;