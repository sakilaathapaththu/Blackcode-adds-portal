// routes/authRoutes.js
import { Router } from "express";
import {
  register, login, me, googleLogin,
  forgotPassword, resetPasswordWithOTP
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import {
  forgotLimits, googleLimit, loginLimits, registerLimit, resetLimit,
} from "../middleware/rateLimit.js";

const router = Router();

router.post("/register", registerLimit, register);
router.post("/login", loginLimits, login);
router.post("/google", googleLimit, googleLogin);
router.get("/me", protect, me);

router.post("/forgot", forgotLimits, forgotPassword); // send OTP
router.post("/reset", resetLimit, resetPasswordWithOTP); // verify + set new password

export default router;
