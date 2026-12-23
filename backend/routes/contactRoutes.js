import { Router } from "express";
import { sendContactMessage } from "../controllers/contactController.js";
import { contactLimit } from "../middleware/rateLimit.js";

const router = Router();
router.post("/", contactLimit, sendContactMessage);

export default router;
