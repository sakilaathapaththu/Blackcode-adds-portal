import { Router } from "express";
import {
  createPost,
  deletePost,
  getPost,
  getPosts,
  getUserPosts,
  setPostStatus,
  updatePost,
} from "../controllers/postController.js";
import { adminOnly, protect } from "../middleware/auth.js";
import { checkId } from "../middleware/errors.js";
import { postWriteLimit } from "../middleware/rateLimit.js";
import { optionalAuth } from "../middleware/optionalAuth.js";
import { uploadImage } from "../middleware/upload.js";

const router = Router();
router.param("id", checkId);

// Public; a valid token lets owners and admins see more
router.get("/", optionalAuth, getPosts);
router.get("/:id", optionalAuth, getPost);

// Signed-in users
router.post("/", protect, postWriteLimit, uploadImage, createPost);
router.put("/:id", protect, postWriteLimit, uploadImage, updatePost);
router.delete("/:id", protect, deletePost);
router.get("/user/me", protect, getUserPosts);

// Administrators
router.patch("/:id/status", protect, adminOnly, setPostStatus);

export default router;
