import express from 'express';
import { loginValidator, registerValidator } from '../validators/auth.validator.js';
import { loginUserController, registerUserController } from '../controllers/auth.controller.js';

const router = express.Router();

router.get("/",(req, res) => {
    res.status(200).json({
        messsage : "all fine"
    })
})

/**
 * @POST /api/auth/register
 * @param req Express req
 * @param req.body = { email,name,password, confirmPassword }
 * @response res.status = 201 (if successful)
 */

router.post("/register", registerValidator, registerUserController)

/**
 * @POST /api/auth/login
 * @param req
 * @param req.body = {email,password}
 * res.status = 200
 */

router.post("/login", loginValidator, loginUserController)

export default router;