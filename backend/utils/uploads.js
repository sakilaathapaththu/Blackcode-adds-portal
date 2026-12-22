import fs from "fs";
import path from "path";

export const uploadsDir = path.join(process.cwd(), "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

/** The only file extensions that are ever served from /uploads. */
export const SERVABLE_IMAGE = /\.(jpe?g|jfif|png|gif|webp|avif|bmp)$/i;

/** Deletes a stored image such as "/uploads/a.png". Missing files are ignored. */
export function removeUpload(image) {
  if (!image) return;
  // basename() keeps the delete inside the uploads folder
  fs.rm(path.join(uploadsDir, path.basename(image)), { force: true }, (err) => {
    if (err) console.warn("Failed to delete image:", err.message);
  });
}
