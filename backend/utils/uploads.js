import fs from "fs";
import path from "path";
import { del, put } from "@vercel/blob";

// With a token, images go to Vercel Blob. Without one (plain local setup) they stay on disk.
const useBlob = !!process.env.BLOB_READ_WRITE_TOKEN;
const BLOB_HOST = ".public.blob.vercel-storage.com";

export const uploadsDir = path.join(process.cwd(), "uploads");
if (!useBlob) fs.mkdirSync(uploadsDir, { recursive: true }); // Vercel's disk is read-only

/** The only file extensions that are ever served from /uploads. */
export const SERVABLE_IMAGE = /\.(jpe?g|jfif|png|gif|webp|avif|bmp)$/i;

/** Stores an image and returns what to save on the post: a full URL, or "/uploads/name". */
export async function saveUpload(filename, buffer, contentType) {
  if (useBlob) {
    const blob = await put(`posts/${filename}`, buffer, { access: "public", contentType });
    return blob.url;
  }
  await fs.promises.writeFile(path.join(uploadsDir, filename), buffer);
  return `/uploads/${filename}`;
}

const isBlobUrl = (image) => {
  try {
    return new URL(image).hostname.endsWith(BLOB_HOST);
  } catch {
    return false;
  }
};

/** Deletes a stored image. Missing files are ignored. */
export async function removeUpload(image) {
  if (!image) return;
  try {
    if (isBlobUrl(image)) await del(image);
    // basename() keeps the delete inside the uploads folder
    else await fs.promises.rm(path.join(uploadsDir, path.basename(image)), { force: true });
  } catch (error) {
    console.warn("Failed to delete image:", error.message);
  }
}
