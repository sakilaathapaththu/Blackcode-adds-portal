import { randomBytes } from "crypto";
import { writeFile } from "fs/promises";
import path from "path";
import multer from "multer";
import { HttpError } from "./errors.js";
import { removeUpload, uploadsDir } from "../utils/uploads.js";

const startsWith = (buffer, bytes, offset = 0) =>
  buffer.subarray(offset, offset + bytes.length).equals(Buffer.from(bytes));

/** Reads the file's own signature. The client's name and MIME type are not trusted. */
function imageExtension(buffer) {
  if (startsWith(buffer, [0xff, 0xd8, 0xff])) return "jpg";
  if (startsWith(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "png";
  if (startsWith(buffer, "GIF87a") || startsWith(buffer, "GIF89a")) return "gif";
  if (startsWith(buffer, "RIFF") && startsWith(buffer, "WEBP", 8)) return "webp";
  if (startsWith(buffer, "ftypavif", 4)) return "avif";
  return null;
}

const receive = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
}).single("image");

async function store(req, res, next) {
  if (!req.file) return next();

  const extension = imageExtension(req.file.buffer);
  if (!extension) throw new HttpError(400, "Only JPG, PNG, GIF, WebP or AVIF images are allowed");

  req.file.filename = `${Date.now()}-${randomBytes(8).toString("hex")}.${extension}`;
  await writeFile(path.join(uploadsDir, req.file.filename), req.file.buffer);

  // Do not keep the file if the request is rejected later.
  res.on("finish", () => {
    if (res.statusCode >= 400) removeUpload(req.file.filename);
  });
  next();
}

export const uploadImage = [receive, store];
