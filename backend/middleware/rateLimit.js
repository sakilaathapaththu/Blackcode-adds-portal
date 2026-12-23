import rateLimit from "express-rate-limit";

const MINUTES = 60 * 1000;

const limiter = (options) =>
  rateLimit({
    windowMs: 15 * MINUTES,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many attempts. Please try again in 15 minutes." },
    ...options,
  });

/** Limits by a field of the request body, so changing IP address does not help. */
const byBodyField = (...fields) => (req) =>
  String(fields.map((f) => req.body?.[f]).find(Boolean) ?? "")
    .trim()
    .toLowerCase();

// Per-IP limits are generous because many students can share one campus address.
// Per-account limits are strict. Only failed logins count.
export const loginLimits = [
  limiter({ limit: 50, skipSuccessfulRequests: true }),
  limiter({
    limit: 10,
    skipSuccessfulRequests: true,
    keyGenerator: byBodyField("usernameOrPhone", "username", "phone"),
  }),
];
// Per account: stops one signed-in user flooding the site with posts and uploads.
export const postWriteLimit = limiter({
  windowMs: 60 * MINUTES,
  limit: 60,
  keyGenerator: (req) => String(req.user._id),
  message: { message: "Too many posts or edits. Please try again later." },
  skip: (req) => req.user.role === "provider",
});
export const contactLimit = limiter({ windowMs: 60 * MINUTES, limit: 10 });
export const registerLimit = limiter({ windowMs: 60 * MINUTES, limit: 30 });
export const googleLimit = limiter({ limit: 100 });
export const forgotLimits = [
  limiter({ limit: 30 }),
  limiter({ limit: 3, keyGenerator: byBodyField("email") }),
];
export const resetLimit = limiter({ limit: 30 });
