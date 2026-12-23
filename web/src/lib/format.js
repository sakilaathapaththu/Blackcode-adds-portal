/** Display and input formatting. Pure functions, no app knowledge. */

export const formatLKR = (value) => `${Number(value || 0).toLocaleString()} LKR`;

export const formatDateTime = (value) => (value ? new Date(value).toLocaleString() : "—");

export function formatDeliveryTime(time) {
  if (!time) return "—";
  const days = parseInt(time, 10);
  if (Number.isNaN(days)) return time; // free text such as "Same day"
  return `${days} ${days === 1 ? "day" : "days"}`;
}

/** Server date -> value of an <input type="datetime-local"> (local time). */
export function toLocalInput(value) {
  const date = new Date(value || NaN);
  if (Number.isNaN(date.getTime())) return "";
  const offsetMs = date.getTimezoneOffset() * 60_000;
  return new Date(date.getTime() - offsetMs).toISOString().slice(0, 16);
}

/** <input type="datetime-local"> value -> ISO string that carries the time zone. */
export const toISO = (localValue) => (localValue ? new Date(localValue).toISOString() : "");

/** "a, b,,c" -> ["a", "b", "c"] */
export const parseList = (text) =>
  String(text || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export const countWords = (text) =>
  String(text || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

/** Input transform: keep digits only, optionally capped. Safe for pasted text. */
export const digitsOnly = (maxLength) => (value) => value.replace(/\D/g, "").slice(0, maxLength);
