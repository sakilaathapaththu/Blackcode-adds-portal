import jwt from "jsonwebtoken";
import User from "../models/User.js";

/** The signed-in user for a request, or null if the token is missing or no longer valid. */
export async function userFromRequest(req) {
  const [scheme, token] = (req.headers.authorization || "").split(" ");
  if (scheme !== "Bearer" || !token) return null;

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return null;
  }

  const user = await User.findById(decoded.id).select("-password");
  // changing the password signs out every earlier session
  if (!user || user.issuedBeforePasswordChange(decoded.iat)) return null;
  return user;
}

export const protect = async (req, res, next) => {
  req.user = await userFromRequest(req);
  if (!req.user) return res.status(401).json({ message: "Not authorized, please log in again" });
  next();
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role === "provider") return next();
  return res.status(403).json({ message: "Forbidden: admin only" });
};
