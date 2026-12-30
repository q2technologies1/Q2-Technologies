import { jsonResponse, sendResendEmail } from "./resend.js";

const maxRequestBytes = 9 * 1024 * 1024;
const maxCvBytes = 8 * 1024 * 1024;
const cvTypes = {
  ".pdf": { contentType: "application/pdf" },
  ".doc": { contentType: "application/msword" },
  ".docx": { contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" },
};

function readField(formData, name, maxLength, required = false) {
  const value = formData.get(name);
  if (typeof value !== "string") return required ? null : "";

  const trimmed = value.trim();
  return trimmed.length > maxLength || (required && !trimmed) ? null : trimmed;
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunkSize = 0x8000;

  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }

  return btoa(binary);
}

export async function onRequestPost({ request, env }) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "multipart/form-data") {
    return jsonResponse({ error: "Expected a multipart form submission." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return jsonResponse({ error: "The CV must be 8 MB or smaller." }, 413);
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ error: "The submitted application is invalid." }, 400);
  }

  const name = readField(formData, "name", 100, true);
  const email = readField(formData, "email", 254, true);
  const phone = readField(formData, "phone", 40, true);
  const position = readField(formData, "position", 120, true);
  const message = readField(formData, "message", 5000);
  const cv = formData.get("cv");

  if (!name || !email || !phone || !position || message === null) {
    return jsonResponse({ error: "Please complete all required fields and check their length." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: "Please enter a valid email address." }, 400);
  }
  if (!cv || typeof cv !== "object" || typeof cv.arrayBuffer !== "function" || !cv.name) {
    return jsonResponse({ error: "Please attach your CV." }, 400);
  }
  if (cv.size === 0) {
    return jsonResponse({ error: "The selected CV is empty." }, 400);
  }
  if (cv.size > maxCvBytes) {
    return jsonResponse({ error: "The CV must be 8 MB or smaller." }, 413);
  }

  const extension = cv.name.slice(cv.name.lastIndexOf(".")).toLowerCase();
  const cvType = cvTypes[extension];
  if (!cvType || (cv.type && cv.type !== "application/octet-stream" && cv.type !== cvType.contentType)) {
    return jsonResponse({ error: "Upload your CV as a PDF, DOC, or DOCX file." }, 415);
  }

  const safeFilename = cv.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120);
  const attachment = {
    filename: safeFilename,
    content: arrayBufferToBase64(await cv.arrayBuffer()),
    content_type: cvType.contentType,
  };
  const sendError = await sendResendEmail(env, {
    replyTo: email,
    subject: `Career application: ${position}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Position applied for: ${position}`,
      "",
      `Message: ${message || "Not provided"}`,
    ].join("\n"),
    attachments: [attachment],
    formType: "career application",
  });
  if (sendError) return sendError;

  return jsonResponse({ message: "Application submitted." });
}
