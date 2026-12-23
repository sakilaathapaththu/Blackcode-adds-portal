import { userFromRequest } from "./auth.js";

/** Attaches req.user when a valid token is sent; anonymous requests continue. */
export const optionalAuth = async (req, _res, next) => {
  req.user = (await userFromRequest(req)) ?? undefined;
  next();
};
