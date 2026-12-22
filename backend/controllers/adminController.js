import User from "../models/User.js";
import Post from "../models/Post.js";
import { removeUpload } from "../utils/uploads.js";

/**
 * DELETE /api/admin/users/:id
 * - Only provider/admin can call
 * - Prevents self-delete
 * - Deletes user's posts (and their uploaded images), then deletes user
 */
export async function deleteUserAndContent(req, res) {
  const { id } = req.params;

  if (req.user._id.toString() === id) {
    return res.status(400).json({ message: "You cannot delete your own account." });
  }
  if (!(await User.exists({ _id: id }))) {
    return res.status(404).json({ message: "User not found" });
  }

  const posts = await Post.find({ owner: id }).select("image");
  const images = posts.map((post) => post.image).filter(Boolean);
  images.forEach(removeUpload);

  const { deletedCount } = await Post.deleteMany({ owner: id });
  await User.findByIdAndDelete(id);

  return res.json({
    message: "User and content deleted",
    userId: id,
    postsDeleted: deletedCount || 0,
    imagesDeleted: images.length,
  });
}
