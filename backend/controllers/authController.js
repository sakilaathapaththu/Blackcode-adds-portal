import { randomBytes, randomInt } from "crypto";
import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { HttpError } from "../middleware/errors.js";
import PasswordReset from "../models/PasswordReset.js";
import User from "../models/User.js";
import { sendMail } from "../utils/mailer.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const MIN_PASSWORD_LENGTH = 6;
const MAX_OTP_ATTEMPTS = 5;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^\+?\d{9,15}$/;

const randomPassword = () => randomBytes(32).toString("hex");
export const text = (value) => String(value ?? "").trim();

export function assertStrongEnough(password) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new HttpError(400, `Password must be at least ${MIN_PASSWORD_LENGTH} characters`);
  }
}

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES || "7d",
  });

const publicUser = ({ _id, name, username, email, phone, role, createdAt }) => ({
  id: _id,
  name,
  username,
  email,
  phone,
  role,
  createdAt,
});

// POST /api/auth/register
export const register = async (req, res) => {
  const body = req.body || {};
  const account = {
    name: text(body.name),
    username: text(body.username).toLowerCase(),
    email: text(body.email).toLowerCase(),
    phone: text(body.phone),
    password: String(body.password ?? ""),
  };

  if (Object.values(account).some((value) => !value)) {
    throw new HttpError(400, "Missing required fields");
  }
  if (!EMAIL_PATTERN.test(account.email)) throw new HttpError(400, "Enter a valid email");
  if (!PHONE_PATTERN.test(account.phone)) throw new HttpError(400, "Enter a valid phone number");
  assertStrongEnough(account.password);

  const { email, username, phone } = account;
  if (await User.exists({ $or: [{ email }, { username }, { phone }] })) {
    throw new HttpError(409, "User with same email/username/phone already exists");
  }

  // The role is never taken from the request. Admins are appointed by an admin.
  const user = await User.create({ ...account, role: "user" });
  res.status(201).json({ message: "User registered", token: signToken(user), user: publicUser(user) });
};

// POST /api/auth/login
// Accepts { usernameOrPhone, password }, { username, password } or { phone, password }
export const login = async (req, res) => {
  const { username, phone, usernameOrPhone, password } = req.body || {};
  const identifier = text(usernameOrPhone ?? username ?? phone);
  if (!identifier || !password) throw new HttpError(400, "identifier and password required");

  const query = /^\+?\d+$/.test(identifier)
    ? { phone: identifier }
    : { username: identifier.toLowerCase() };
  const user = await User.findOne(query);
  if (!user || !(await user.matchPassword(String(password)))) {
    throw new HttpError(401, "Invalid credentials");
  }

  res.json({ message: "Logged in", token: signToken(user), user: publicUser(user) });
};

// GET /api/auth/me
export const me = async (req, res) => {
  res.json({ user: req.user });
};

async function verifyGoogleToken(idToken) {
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    return ticket.getPayload();
  } catch {
    throw new HttpError(401, "Google auth failed");
  }
}

async function freeUsername(base) {
  let username = base;
  for (let n = 1; await User.exists({ username }); n += 1) username = `${base}${n}`;
  return username;
}

// POST /api/auth/google
export const googleLogin = async (req, res) => {
  const { idToken } = req.body || {};
  if (!idToken) throw new HttpError(400, "Missing idToken");

  const { email, email_verified: verified, name, sub } = (await verifyGoogleToken(idToken)) || {};
  if (!email || !verified) throw new HttpError(401, "Google email is not verified");

  let user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    const username = await freeUsername(email.split("@")[0].toLowerCase());
    user = await User.create({
      name: name || username,
      username,
      email: email.toLowerCase(),
      phone: `g-${sub}`, // required and unique; Google gives no phone number
      password: randomPassword(),
      emailVerified: true,
    });
  } else if (!user.emailVerified) {
    // Whoever registered this account never proved they own the email; this visitor just did.
    // Replace the password and end old sessions, so nobody else keeps access.
    user.password = randomPassword();
    user.emailVerified = true;
    await user.save();
  }

  res.json({ message: "Google login successful", token: signToken(user), user: publicUser(user) });
};

const otpEmail = (otp, minutes) => {
  const appName = process.env.APP_NAME || "CampusHub";
  const support = process.env.SUPPORT_EMAIL || "support@example.com";
  return {
    subject: `${appName} Password Reset OTP`,
    html: `
      <div style="font-family:sans-serif">
        <h2>${appName} Password Reset</h2>
        <p>Use this one-time code to reset your password:</p>
        <p style="font-size:24px;font-weight:700;letter-spacing:2px">${otp}</p>
        <p>This code expires in ${minutes} minutes.</p>
        <p>If you didn’t request this, ignore this email or contact ${support}.</p>
      </div>
    `,
  };
};

// POST /api/auth/forgot  { email }
// The answer looks the same whether or not the email is registered.
export const forgotPassword = async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  if (!email) throw new HttpError(400, "Email required");

  const otp = String(randomInt(100000, 1000000));
  const otpHash = await bcrypt.hash(otp, 10);
  const user = await User.findOne({ email });
  let resetId = new mongoose.Types.ObjectId(); // decoy for unknown emails

  if (user) {
    const minutes = Number(process.env.RESET_EXPIRE_MIN || 10);
    // only the newest code works
    await PasswordReset.updateMany({ userId: user._id, used: false }, { used: true });
    await PasswordReset.create({
      _id: resetId,
      userId: user._id,
      email: user.email,
      otpHash,
      expiresAt: new Date(Date.now() + minutes * 60 * 1000),
    });
    // not awaited: the response time must not reveal that the account exists
    sendMail({ to: user.email, ...otpEmail(otp, minutes) }).catch((error) =>
      console.error("sendMail failed:", error.message)
    );
  }

  res.json({ message: "If this email is registered, an OTP has been sent", resetId });
};

// POST /api/auth/reset  { resetId, otp, newPassword }
export const resetPasswordWithOTP = async (req, res) => {
  const { resetId, otp, newPassword } = req.body || {};
  if (!resetId || !otp || !newPassword) {
    throw new HttpError(400, "resetId, otp and newPassword required");
  }
  assertStrongEnough(String(newPassword));
  const invalid = new HttpError(400, "Invalid or expired code");
  if (!mongoose.isValidObjectId(resetId)) throw invalid;

  // counting the attempt and checking the limit happen in one step
  const reset = await PasswordReset.findOneAndUpdate(
    { _id: resetId, used: false, expiresAt: { $gt: new Date() }, attempts: { $lt: MAX_OTP_ATTEMPTS } },
    { $inc: { attempts: 1 } }
  );
  if (!reset || !(await bcrypt.compare(String(otp), reset.otpHash))) throw invalid;

  const user = await User.findById(reset.userId);
  if (!user) throw invalid;

  user.password = String(newPassword); // hashed on save; also ends old sessions
  user.emailVerified = true; // they received the code
  await user.save();
  await PasswordReset.updateOne({ _id: reset._id }, { used: true });

  res.json({ message: "Password reset successful" });
};
