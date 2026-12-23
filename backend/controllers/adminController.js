import { HttpError } from "../middleware/errors.js";
import PasswordReset from "../models/PasswordReset.js";
import User from "../models/User.js";
import Post from "../models/Post.js";
import { removeUpload } from "../utils/uploads.js";
import { assertStrongEnough, EMAIL_PATTERN, PHONE_PATTERN, text } from "./authController.js";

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
  await Promise.all(images.map(removeUpload));

  const { deletedCount } = await Post.deleteMany({ owner: id });
  await User.findByIdAndDelete(id);

  return res.json({
    message: "User and content deleted",
    userId: id,
    postsDeleted: deletedCount || 0,
    imagesDeleted: images.length,
  });
}

const ROLES = ["user", "provider"];
const UNIQUE_FIELDS = ["username", "email", "phone"];

// Only these fields can be set by an admin. Anything else in the request is ignored.
function readAccount(body = {}) {
  return {
    name: text(body.name),
    username: text(body.username).toLowerCase(),
    email: text(body.email).toLowerCase(),
    phone: text(body.phone),
    role: text(body.role),
  };
}

// Only changed values are checked, so older accounts (e.g. Google's placeholder phone) stay editable.
function assertValid(changes) {
  if (Object.values(changes).some((value) => !value)) {
    throw new HttpError(400, "Missing required fields");
  }
  if (changes.email && !EMAIL_PATTERN.test(changes.email)) {
    throw new HttpError(400, "Enter a valid email");
  }
  if (changes.phone && !PHONE_PATTERN.test(changes.phone)) {
    throw new HttpError(400, "Enter a valid phone number");
  }
  if (changes.role && !ROLES.includes(changes.role)) throw new HttpError(400, "Invalid role");
}

async function assertNotTaken(changes, ownId) {
  const clashes = UNIQUE_FIELDS.filter((key) => changes[key]).map((key) => ({ [key]: changes[key] }));
  if (!clashes.length) return;
  const filter = { $or: clashes, ...(ownId && { _id: { $ne: ownId } }) };
  if (await User.exists(filter)) {
    throw new HttpError(409, "Another account already uses that username, email or phone");
  }
}

const safeUser = ({ _id, name, username, email, phone, role, createdAt }) => ({
  _id,
  name,
  username,
  email,
  phone,
  role,
  createdAt,
});

/** POST /api/admin/users - create a user or an administrator */
export async function createUser(req, res) {
  const account = readAccount(req.body);
  const password = String(req.body?.password ?? "");
  assertValid(account);
  assertStrongEnough(password);
  await assertNotTaken(account);

  const user = await User.create({ ...account, password });
  res.status(201).json({ message: "Account created", user: safeUser(user) });
}

/** PATCH /api/admin/users/:id - edit details, role and optionally the password */
export async function updateUser(req, res) {
  const user = await User.findById(req.params.id);
  if (!user) throw new HttpError(404, "User not found");

  const account = readAccount(req.body);
  const changes = Object.fromEntries(
    Object.entries(account).filter(
      ([key, value]) => req.body?.[key] !== undefined && value !== user[key]
    )
  );
  const password = String(req.body?.password ?? "");

  if (changes.role && req.user._id.toString() === req.params.id) {
    throw new HttpError(400, "You cannot change your own role");
  }
  assertValid(changes);
  if (password) assertStrongEnough(password);
  await assertNotTaken(changes, user._id);

  user.set(changes);
  if (password) user.password = password; // hashed on save; also ends their old sessions
  if (changes.email) user.emailVerified = false;
  await user.save();

  // a reset code sent to the old address must stop working
  if (changes.email || password) {
    await PasswordReset.updateMany({ userId: user._id, used: false }, { used: true });
  }
  res.json({ message: "Account updated", user: safeUser(user) });
}
