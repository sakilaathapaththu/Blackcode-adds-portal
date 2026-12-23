import { Router } from "express";
import { listCategories } from "../controllers/categoryController.js";

const router = Router();
router.get("/", listCategories); // managing them is under /api/admin

export default router;
