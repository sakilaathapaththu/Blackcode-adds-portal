import axios from "axios";

// Same rule as the previous app: local dev talks to the Express server directly,
// production uses the same-origin /api proxy.
function pickApiBase() {
  if (typeof window === "undefined") return "/api";
  const { protocol, hostname } = window.location;
  const isLocalHost =
    hostname === "localhost" || hostname === "127.0.0.1" || hostname.endsWith(".local");
  return isLocalHost && protocol === "http:" ? "http://127.0.0.1:5501/api" : "/api";
}

const http = axios.create({
  baseURL: pickApiBase(),
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use((config) => {
  try {
    const { token } = JSON.parse(localStorage.getItem("auth")) || {};
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch {}
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Request failed";
    return Promise.reject({ ...err, message });
  },
);

// The instance defaults to JSON, which would make axios turn FormData into JSON
// and drop the file. Uploads must declare multipart.
export const multipart = { headers: { "Content-Type": "multipart/form-data" } };

export default http;
