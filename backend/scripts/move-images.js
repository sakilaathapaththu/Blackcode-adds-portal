// Copies images saved in backend/uploads to Vercel Blob and points the posts at them.
// Run inside backend/. Local files are kept.
//
//   node scripts/move-images.js          show what would be moved
//   node scripts/move-images.js --apply  move them
import "dotenv/config";
import { readFile } from "fs/promises";
import path from "path";
import mongoose from "mongoose";
import { connectDB } from "../db/db.js";
import Post from "../models/Post.js";
import { saveUpload, uploadsDir } from "../utils/uploads.js";

if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("BLOB_READ_WRITE_TOKEN is not set");
const apply = process.argv.includes("--apply");

await connectDB();
const posts = await Post.find({ image: /^\/(api\/)?uploads\// }).select("image");
console.log(`${posts.length} post(s) with a locally stored image`);

for (const post of posts) {
  const filename = path.basename(post.image);
  try {
    const buffer = await readFile(path.join(uploadsDir, filename));
    if (!apply) {
      console.log("would move", filename);
      continue;
    }
    const ext = path.extname(filename).slice(1).toLowerCase();
    const url = await saveUpload(filename, buffer, `image/${ext === "jpg" ? "jpeg" : ext}`);
    await Post.updateOne({ _id: post._id }, { image: url }, { timestamps: false });
    console.log("moved", filename);
  } catch (error) {
    console.error("skipped", filename, "-", error.code === "ENOENT" ? "file not found" : error.message);
  }
}
await mongoose.disconnect();
