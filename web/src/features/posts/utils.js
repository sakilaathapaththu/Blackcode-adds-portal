import http from "@/lib/http";
import { parseList } from "@/lib/format";

/** The API stores relative upload paths such as "/uploads/a.png". */
export function imageURL(path) {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  const absolute = path.startsWith("/") ? path : `/${path}`;
  return absolute.startsWith("/api/") ? absolute : `${http.defaults.baseURL}${absolute}`;
}

export const hasPrice = (price) => Number(price) > 0;

export function hasDeliveryTime(time) {
  const text = String(time ?? "").trim();
  return text !== "" && !(parseInt(text, 10) <= 0);
}

export const ownerName = (post) => post.owner?.username || post.owner?.name || "—";

/** Form values -> the multipart body the API expects. */
export function toPostFormData({ specializations, ...values }, image) {
  const body = new FormData();
  Object.entries(values).forEach(([key, value]) => body.append(key, value));
  body.append("specializations", JSON.stringify(parseList(specializations)));
  if (image) body.append("image", image);
  return body;
}
