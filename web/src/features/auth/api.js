import http from "@/lib/http";

const data = (res) => res.data;

export const registerUser = (payload) =>
  http.post("/auth/register", { ...payload, role: "user" }).then(data);

export const loginUser = ({ identifier, password }) =>
  http.post("/auth/login", { usernameOrPhone: String(identifier).trim(), password }).then(data);

export const googleLogin = (idToken) => http.post("/auth/google", { idToken }).then(data);

export const requestPasswordReset = (email) => http.post("/auth/forgot", { email }).then(data);

export const resetPassword = (payload) => http.post("/auth/reset", payload).then(data);
