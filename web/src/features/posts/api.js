/** Every request about posts goes through here. */
import http, { multipart } from "@/lib/http";

const data = (res) => res.data;

export const getCategories = () => http.get("/categories").then(data);
export const getPublicPosts = () => http.get("/posts").then(data);
/** Includes unapproved posts. The API honours this for administrators only. */
export const getAllPosts = () => http.get("/posts?include=all").then(data);
export const getMyPosts = () => http.get("/posts/user/me").then(data);
export const getPost = (id) => http.get(`/posts/${id}`).then(data);

/** `body` is FormData (with an optional image). */
export const createPost = (body) => http.post("/posts", body, multipart).then(data);
/** `body` is FormData, or a plain object when no file is involved. */
export const updatePost = (id, body) =>
  http.put(`/posts/${id}`, body, body instanceof FormData ? multipart : undefined).then(data);

export const deletePost = (id) => http.delete(`/posts/${id}`).then(data);
export const moderatePost = (id, changes) => http.patch(`/posts/${id}/status`, changes).then(data);
