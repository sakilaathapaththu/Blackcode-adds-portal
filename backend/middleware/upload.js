import { randomBytes } from "crypto";
import multer from "multer";
import { HttpError } from "./errors.js";
import { removeUpload, saveUpload } from "../utils/uploads.js";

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
  limits: { fileSize: 4 * 1024 * 1024, files: 1 },
}).single("image");

async function store(req, res, next) {
  if (!req.file) return next();

  const extension = imageExtension(req.file.buffer);
  if (!extension) throw new HttpError(400, "Only JPG, PNG, GIF, WebP or AVIF images are allowed");

  const filename = `${Date.now()}-${randomBytes(8).toString("hex")}.${extension}`;
  const type = `image/${extension === "jpg" ? "jpeg" : extension}`;
  req.file.url = await saveUpload(filename, req.file.buffer, type);

  // Do not keep the file if the request is rejected later.
  res.on("finish", () => {
    if (res.statusCode >= 400) removeUpload(req.file.url);
  });
  next();
}

export const uploadImage = [receive, store];
