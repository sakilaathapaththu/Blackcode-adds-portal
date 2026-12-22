/** The API calls administrators "provider". */
export const ROLES = { admin: "provider", user: "user" };

export const isAdmin = (user) => user?.role === ROLES.admin;
