import { HttpError } from "../middleware/errors.js";
import Category from "../models/Category.js";
import Post from "../models/Post.js";

const DEFAULTS = [
  "Web Development", "Design", "Marketing", "AI & ML",
  "Consulting", "Content Writing", "Education", "Others",
];
const IGNORE_CASE = { locale: "en", strength: 2 };

/** Alphabetical, with "Others" kept at the end. */
async function sortedCategories() {
  const list = await Category.find().select("name").collation(IGNORE_CASE).sort({ name: 1 }).lean();
  return list.sort((a, b) => (a.name === "Others") - (b.name === "Others"));
}

/** First start only: the old built-in list, plus anything existing posts already use. */
export async function seedCategories() {
  await Category.init(); // the unique index must exist before inserting
  if (await Category.estimatedDocumentCount()) return;
  const names = [...DEFAULTS, ...(await Post.distinct("category"))];
  const unique = new Map(names.filter(Boolean).map((name) => [name.trim().toLowerCase(), name.trim()]));
  await Category.insertMany([...unique.values()].map((name) => ({ name })));
}

export async function assertKnownCategory(name) {
  if (!(await Category.exists({ name: String(name) }))) {
    throw new HttpError(400, "Choose a category from the list");
  }
}

async function readName(body, ownId) {
  const name = String(body?.name ?? "").trim().replace(/\s+/g, " ");
  if (!name) throw new HttpError(400, "Enter a category name");
  if (name.length > 40) throw new HttpError(400, "Category names can be up to 40 characters");
  if (name.toLowerCase() === "all") throw new HttpError(400, '"All" is reserved');
  const clash = await Category.exists({ name, ...(ownId && { _id: { $ne: ownId } }) }).collation(IGNORE_CASE);
  if (clash) throw new HttpError(409, "That category already exists");
  return name;
}

async function findCategory(id) {
  const category = await Category.findById(id);
  if (!category) throw new HttpError(404, "Category not found");
  return category;
}

// GET /api/categories (public)
export async function listCategories(_req, res) {
  res.json(await sortedCategories());
}

// GET /api/admin/categories - also says how many ads use each one
export async function listCategoriesWithCounts(_req, res) {
  const [categories, counts] = await Promise.all([
    sortedCategories(),
    Post.aggregate([{ $group: { _id: "$category", total: { $sum: 1 } } }]),
  ]);
  const totals = new Map(counts.map((c) => [c._id, c.total]));
  res.json(categories.map((c) => ({ ...c, postCount: totals.get(c.name) || 0 })));
}

export async function createCategory(req, res) {
  const category = await Category.create({ name: await readName(req.body) });
  res.status(201).json({ message: "Category added", category });
}

export async function renameCategory(req, res) {
  const category = await findCategory(req.params.id);
  const name = await readName(req.body, category._id);
  const oldName = category.name;
  category.name = name;
  await category.save();
  await Post.updateMany({ category: oldName }, { category: name }); // ads follow the new name
  res.json({ message: "Category renamed", category });
}

export async function deleteCategory(req, res) {
  const category = await findCategory(req.params.id);
  const used = await Post.countDocuments({ category: category.name });
  if (used) {
    throw new HttpError(409, `${used} ad(s) use this category. Rename it, or move those ads first.`);
  }
  if ((await Category.countDocuments()) <= 1) {
    throw new HttpError(409, "Keep at least one category");
  }
  await category.deleteOne();
  res.json({ message: "Category deleted" });
}
