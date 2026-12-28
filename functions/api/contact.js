const maxRequestBytes = 12 * 1024;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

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

  const apiKey = env.RESEND_API_KEY?.trim();
  const fromEmail = env.RESEND_FROM_EMAIL?.trim();
  const contactEmail = env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !fromEmail || !contactEmail) {
    console.error("Contact form is missing RESEND_API_KEY, RESEND_FROM_EMAIL, or CONTACT_TO_EMAIL.");
    return jsonResponse({ error: "The contact form is not configured yet. Please contact us by email." }, 500);
  }

  let resendResponse;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Q2 Technologies <${fromEmail}>`,
        to: [contactEmail],
        reply_to: email,
        subject: `Website inquiry: ${subject}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "Not provided"}`,
          `Subject: ${subject}`,
          "",
          message,
        ].join("\n"),
      }),
    });
  } catch (error) {
    console.error("Could not reach the Resend API.", error);
    return jsonResponse({ error: "We could not send your message right now. Please try again later." }, 502);
  }

  if (!resendResponse.ok) {
    const resendError = await resendResponse.json().catch(() => null);
    console.error("Resend rejected the contact form email with status", resendResponse.status, resendError?.name);

    if (resendResponse.status === 401) {
      return jsonResponse({ error: "Resend rejected the API key. Check the RESEND_API_KEY Worker secret." }, 502);
    }

    if (resendResponse.status === 403) {
      return jsonResponse({
        error: "Resend rejected the sender or recipient. With onboarding@resend.dev, the recipient must be the email on your Resend account.",
      }, 502);
    }

    return jsonResponse({ error: "Resend rejected the email. Check the sender address and recipient configuration." }, 502);
  }

  return jsonResponse({ message: "Message sent." });
}
