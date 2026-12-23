


// server.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./db/db.js";

import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import { seedCategories } from "./controllers/categoryController.js";
import { errorHandler, HttpError } from "./middleware/errors.js";
import { SERVABLE_IMAGE, uploadsDir } from "./utils/uploads.js";

// NEW (existing in your project):
import MetricsDaily from "./models/MetricsDaily.js";
import OnlinePresence from "./models/OnlinePresence.js";
import makeTrackVisitor from "./middleware/trackVisitor.js";
import metricsRouterFactory from "./routes/metricsRoutes.js";
import User from "./models/User.js";
// SMTP verify
import { transporter } from "./utils/mailer.js";

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is not set");

const app = express();

try {
  await transporter.verify();
  console.log("✅ SMTP ready:", process.env.SMTP_HOST || "smtp.gmail.com", process.env.SMTP_PORT || 465);
} catch (e) {
  console.error("❌ SMTP verify failed:", e.message);
}

// --- CORS (safe for local dev; prod is same-origin) ---
const RAW_ALLOWED = [
  process.env.FRONTEND_ORIGIN,
  // Production origins
  "https://campushub.blackcodedev.com",
  "https://spotmyad.blackcodedev.com",
  "https://api.spotmyad.blackcodedev.com",
  // Local dev origins
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:3201",
  "http://127.0.0.1:3201",
  "http://72.60.42.120:3201",
  "http://192.168.1.1:3201",
].filter(Boolean);

const ALLOWED_ORIGINS = RAW_ALLOWED.map((o) => o.replace(/\/+$/, ""));

// Security headers. "cross-origin" lets the web app show images served from the API.
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));

app.use(
  cors({
    origin(origin, cb) {
      if (!origin) return cb(null, true); // curl / server-to-server / same-origin
      const norm = origin.replace(/\/+$/, "");
      if (ALLOWED_ORIGINS.includes(norm)) return cb(null, true);
      return cb(new HttpError(403, "Origin not allowed"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false,
    optionsSuccessStatus: 200,
  })
);

// Body parsers
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Trust X-Forwarded-For only from the local Apache proxy, so visitors cannot fake their IP.
app.set("trust proxy", process.env.TRUST_PROXY || "loopback");

// --- Static uploads ---
// Only image files are served, and the browser is told never to run anything in them.
// "/api/uploads" is what Apache's "/api" proxy exposes.
app.use(
  ["/uploads", "/api/uploads"],
  (req, res, next) => (SERVABLE_IMAGE.test(req.path) ? next() : res.sendStatus(404)),
  express.static(uploadsDir, {
    setHeaders: (res) => res.set("Content-Security-Policy", "default-src 'none'; sandbox"),
  })
);

// ---------- Optional Redis ----------
let redis = null;
if (process.env.REDIS_URL) {
  try {
    const { createClient } = await import("redis");
    redis = createClient({ url: process.env.REDIS_URL });
    redis.on("error", (err) => console.error("Redis error:", err));
    await redis.connect();
    console.log("✅ Redis connected");
  } catch (e) {
    console.warn("⚠️ Redis not connected:", e?.message || e);
    redis = null;
  }
}

// ---------- Visitor tracking (GET only) ----------
const trackMw = makeTrackVisitor({ redis });
app.use((req, res, next) => (req.method === "GET" ? trackMw(req, res, next) : next()));

// ---------- API Routes ----------
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/contact", contactRoutes);
if (adminRoutes) app.use("/api/admin", adminRoutes);

// Metrics routes
app.use("/api/metrics", metricsRouterFactory({ User, MetricsDaily, redis, OnlinePresence }));

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use(errorHandler);

// Start
await connectDB();
await seedCategories();
const HOST = process.env.HOST || "127.0.0.1";
const PORT = Number(process.env.PORT || 5501);
app.listen(PORT, HOST, () =>
  console.log(`🚀 API listening on http://${HOST}:${PORT} (behind Apache /api)`)
);

