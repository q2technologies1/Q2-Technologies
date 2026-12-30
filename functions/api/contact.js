import { jsonResponse, sendResendEmail } from "./resend.js";

const maxRequestBytes = 12 * 1024;

function readField(body, name, maxLength, required = false) {
  const value = body[name];
  if (typeof value !== "string") {
    return required ? null : "";
  }

  const trimmed = value.trim();
  if (trimmed.length > maxLength || (required && !trimmed)) {
    return null;
  }
  return trimmed;
}

export async function onRequestPost({ request, env }) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") {
    return jsonResponse({ error: "Expected a JSON request." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return jsonResponse({ error: "The submitted message is too large." }, 413);
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).length > maxRequestBytes) {
    return jsonResponse({ error: "The submitted message is too large." }, 413);
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: "The submitted form is invalid." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse({ error: "The submitted form is invalid." }, 400);
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return jsonResponse({ error: "The submitted form is invalid." }, 400);
  }

  const name = readField(body, "name", 100, true);
  const email = readField(body, "email", 254, true);
  const subject = readField(body, "subject", 160, true);
  const phone = readField(body, "phone", 40);
  const message = readField(body, "message", 5000, true);

  if (!name || !email || !subject || !message || phone === null) {
    return jsonResponse({ error: "Please complete all required fields and check their length." }, 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: "Please enter a valid email address." }, 400);
  }

  const sendError = await sendResendEmail(env, {
    replyTo: email,
    subject: `Website inquiry: ${subject}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      `Subject: ${subject}`,
      "",
      message,
    ].join("\n"),
    formType: "contact",
  });
  if (sendError) return sendError;

  return jsonResponse({ message: "Message sent." });
}
