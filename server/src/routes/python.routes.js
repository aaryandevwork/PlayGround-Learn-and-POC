import { Router } from "express";
import { executePythonController, submitPythonController } from "../controllers/python.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";


const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Running fine",
  });
});


// Run code with user-provided input
router.post("/python",authenticate, executePythonController);

// Submit solution against hidden test cases
router.post("/python/submit", authenticate ,submitPythonController);

export default router;
