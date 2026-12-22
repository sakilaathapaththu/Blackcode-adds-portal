import { assertKnownCategory } from "./categoryController.js";
import { HttpError } from "../middleware/errors.js";
import Post from "../models/Post.js";
import { removeUpload } from "../utils/uploads.js";

const OWNER_FIELDS = "username name";

const toBool = (v) => {
  if (typeof v === "boolean") return v;
  if (v === "1" || v === 1 || v === "true") return true;
  if (v === "0" || v === 0 || v === "false") return false;
  return undefined;
};

/** Multipart sends the list as a JSON string. */
function parseSpecializations(value) {
  if (!value) return undefined;
  try {
    const list = JSON.parse(value);
    if (Array.isArray(list)) return list.map(String);
  } catch {
    // reported below
  }
  throw new HttpError(400, "specializations must be a list");
}

const isAdmin = (user) => user?.role === "provider";
const isOwner = (post, user) => !!user && String(post.owner._id ?? post.owner) === String(user._id);

async function findPost(id) {
  const post = await Post.findById(id);
  if (!post) throw new HttpError(404, "Post not found");
  return post;
}

async function findOwnPost(req) {
  const post = await findPost(req.params.id);
  if (!isOwner(post, req.user) && !isAdmin(req.user)) {
    throw new HttpError(403, "Forbidden: not owner");
  }
  return post;
}

const activeDateFilter = () => {
  const now = new Date();
  return {
    $and: [
      { $or: [{ startDate: { $exists: false } }, { startDate: { $lte: now } }] },
      { $or: [{ endDate: { $exists: false } }, { endDate: { $gte: now } }] },
    ],
  };
};

/** The parts of a post that an administrator reviews. */
const reviewedContent = (p) =>
  JSON.stringify([
    p.title,
    p.description,
    p.price,
    p.category,
    p.deliveryTime,
    [...p.specializations],
    p.contact,
    p.image,
  ]);

// Create post (multipart/form-data; image optional)
export const createPost = async (req, res) => {
  const { title, description, price, category, deliveryTime, specializations, contact, startDate, endDate } =
    req.body || {};
  if (isAdmin(req.user)) throw new HttpError(403, "Admin accounts cannot post ads");
  if (!title || !category) throw new HttpError(400, "Title and category are required");

  await assertKnownCategory(category);

  // status, sponsored and sortCount are admin-only, so they are never read here
  const post = await Post.create({
    title,
    description,
    price: Number(price) || 0,
    category,
    deliveryTime: deliveryTime || "",
    specializations: parseSpecializations(specializations) ?? [],
    owner: req.user._id,
    contact,
    startDate: startDate ? new Date(startDate) : undefined,
    endDate: endDate ? new Date(endDate) : undefined,
    image: req.file ? `/uploads/${req.file.filename}` : undefined,
  });

  await post.populate("owner", OWNER_FIELDS);
  res.status(201).json({ message: "Post created (pending approval)", post });
};

// Public list: approved posts inside their date window. Admins may ask for ?include=all
export const getPosts = async (req, res) => {
  const includeAll = req.query.include === "all" && isAdmin(req.user);
  const filter = includeAll ? {} : { status: "approved", ...activeDateFilter() };

  const posts = await Post.find(filter)
    .sort({ sponsored: -1, sortCount: -1, createdAt: -1 })
    .populate("owner", OWNER_FIELDS);
  res.json(posts);
};

// Public if approved and active; the owner and admins can always see it
export const getPost = async (req, res) => {
  const post = await findPost(req.params.id);
  await post.populate("owner", OWNER_FIELDS);

  const privileged = isAdmin(req.user) || (post.owner && isOwner(post, req.user));
  if (!privileged && (post.status !== "approved" || !post.isActive)) {
    throw new HttpError(404, "Post not found");
  }
  res.json(post);
};

// Owners edit their own fields; only admins change status, sponsored and sortCount
export const updatePost = async (req, res) => {
  const post = await findOwnPost(req);
  const before = reviewedContent(post);
  const oldImage = post.image;

  const {
    title, description, price, category, deliveryTime, specializations, contact,
    startDate, endDate, status, sponsored, sortCount,
  } = req.body || {};

  if (title) post.title = title;
  if (description) post.description = description;
  if (price !== undefined) post.price = Number(price) || 0;
  if (category && category !== post.category) {
    await assertKnownCategory(category);
    post.category = category;
  }
  if (deliveryTime) post.deliveryTime = deliveryTime;
  if (specializations) post.specializations = parseSpecializations(specializations);
  if (contact) post.contact = contact;
  if (startDate !== undefined) post.startDate = startDate ? new Date(startDate) : undefined;
  if (endDate !== undefined) post.endDate = endDate ? new Date(endDate) : undefined;
  if (req.file) post.image = `/uploads/${req.file.filename}`;

  if (isAdmin(req.user)) {
    if (status) post.status = status;
    const flag = toBool(sponsored);
    if (flag !== undefined) post.sponsored = flag;
    if (sortCount !== undefined) post.sortCount = Number(sortCount) || 0;
  } else if (post.status === "approved" && reviewedContent(post) !== before) {
    post.status = "pending"; // changed content needs a new review
  }

  await post.save();
  if (req.file) removeUpload(oldImage);
  await post.populate("owner", OWNER_FIELDS);
  res.json({ message: "Post updated", post });
};

export const deletePost = async (req, res) => {
  const post = await findOwnPost(req);
  await post.deleteOne();
  removeUpload(post.image);
  res.json({ message: "Post deleted successfully" });
};

// All of the signed-in user's posts, in any status
export const getUserPosts = async (req, res) => {
  const posts = await Post.find({ owner: req.user._id })
    .sort({ createdAt: -1 })
    .populate("owner", OWNER_FIELDS);
  res.json(posts);
};

// Admin: approve, cancel, sponsor, rank
export const setPostStatus = async (req, res) => {
  const { status, sponsored, sortCount } = req.body || {};
  const post = await findPost(req.params.id);

  if (status) post.status = status;
  const flag = toBool(sponsored);
  if (flag !== undefined) post.sponsored = flag;
  if (sortCount !== undefined) post.sortCount = Number(sortCount) || 0;

  await post.save();
  await post.populate("owner", OWNER_FIELDS);
  res.json({ message: "Status updated", post });
};
