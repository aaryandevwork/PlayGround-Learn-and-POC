import { Router } from "express";
import { executePythonController, submitPythonController } from "../controllers/python.controller.js";


const router = Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: "Running fine",
  });
});


// Run code with user-provided input
router.post("/python",executePythonController);

// Submit solution against hidden test cases
router.post("/python/submit", submitPythonController);

export default router;
