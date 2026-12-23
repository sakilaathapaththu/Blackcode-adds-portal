import { HttpError } from "../middleware/errors.js";
import { sendMail } from "../utils/mailer.js";
import { EMAIL_PATTERN, text } from "./authController.js";

const LIMITS = { name: 80, email: 120, subject: 120, message: 2000 };

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** POST /api/contact - emails the message to the site's support address. */
export async function sendContactMessage(req, res) {
  const data = Object.fromEntries(Object.keys(LIMITS).map((key) => [key, text(req.body?.[key])]));

  for (const [key, max] of Object.entries(LIMITS)) {
    if (!data[key]) throw new HttpError(400, "Please fill in every field");
    if (data[key].length > max) throw new HttpError(400, `The ${key} is too long`);
  }
  if (!EMAIL_PATTERN.test(data.email)) throw new HttpError(400, "Enter a valid email");

  const to = process.env.SUPPORT_EMAIL || process.env.SMTP_USER;
  if (!to) throw new HttpError(503, "Contact email is not set up yet");

  await sendMail({
    to, // fixed: visitors can never choose who receives mail
    replyTo: { name: data.name, address: data.email },
    subject: `CampusHub contact: ${data.subject.replace(/\s+/g, " ")}`,
    html: `<p><b>From:</b> ${escapeHtml(data.name)} (${escapeHtml(data.email)})</p>
<p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
  });
  res.json({ message: "Message sent" });
}
