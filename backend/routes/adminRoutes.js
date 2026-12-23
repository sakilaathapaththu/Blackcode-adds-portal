import { Router } from "express";
import { protect, adminOnly } from "../middleware/auth.js";
import { checkId } from "../middleware/errors.js";
import User from "../models/User.js";
import { createUser, deleteUserAndContent, updateUser } from "../controllers/adminController.js";

import {
  createCategory,
  deleteCategory,
  listCategoriesWithCounts,
  renameCategory,
} from "../controllers/categoryController.js";

const router = Router();
router.param("id", checkId);

router.get("/users", protect, adminOnly, async (_req, res) => {
  const users = await User.find().select("name username email phone role createdAt");
  res.json({ users });
});

router.post("/users", protect, adminOnly, createUser);
router.patch("/users/:id", protect, adminOnly, updateUser);

router.patch("/users/:id/role", protect, adminOnly, async (req, res) => {
  const { role } = req.body;
  if (req.user._id.toString() === req.params.id) {
    return res.status(400).json({ message: "You cannot change your own role" });
  }
  if (!["user", "provider"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { returnDocument: "after" }
  ).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ message: "Role updated", user });
});

// ✅ NEW: delete user + cascade delete posts & images
router.delete("/users/:id", protect, adminOnly, deleteUserAndContent);

router.get("/categories", protect, adminOnly, listCategoriesWithCounts);
router.post("/categories", protect, adminOnly, createCategory);
router.patch("/categories/:id", protect, adminOnly, renameCategory);
router.delete("/categories/:id", protect, adminOnly, deleteCategory);

export default router;
