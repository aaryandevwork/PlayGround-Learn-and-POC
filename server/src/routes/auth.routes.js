import express from 'express';
import { loginValidator, registerValidator } from '../validators/auth.validator.js';
import { getMeController, loginUserController, logoutController, refreshController, registerUserController } from '../controllers/auth.controller.js';
import { authenticate, authorizeAdmin } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get("/",(req, res) => {
    res.status(200).json({
        message : "all fine"
    })
})

/**
 * @POST /api/auth/register
 * @param req Express req
 * @param req.body = { email, name, studentId, academicSection, password, confirmPassword }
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


/**
 * @GET /api/auth/me
 */

router.get("/me", authenticate,getMeController);

/**
 * @POST /api/auth/refresh
 */

router.post("/refresh",refreshController)

/**
 * @POST /api/auth/logout
 */

router.post("/logout", logoutController)

export default router;