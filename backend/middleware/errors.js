import multer from "multer";
import mongoose from "mongoose";

/** Throw this to answer a request with a status and a message that is safe to show. */
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** For routes with an :id - a malformed id is simply "not found". */
export function checkId(_req, _res, next, id) {
  next(mongoose.isValidObjectId(id) ? undefined : new HttpError(404, "Not found"));
}

/** Last middleware: never sends internal error details to the client. */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err instanceof HttpError) return res.status(err.status).json({ message: err.message });
  if (err instanceof multer.MulterError) {
    const tooBig = err.code === "LIMIT_FILE_SIZE";
    return res.status(400).json({ message: tooBig ? "Image must be 5 MB or smaller" : "Invalid upload" });
  }
  if (err instanceof mongoose.Error.ValidationError || err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: "Invalid data" });
  }
  if (err?.code === 11000) return res.status(409).json({ message: "That value is already in use" });
  if (err?.status >= 400 && err.status < 500) {
    return res.status(err.status).json({ message: "Bad request" }); // e.g. malformed JSON
  }
  console.error(err);
  return res.status(500).json({ message: "Server error" });
}
