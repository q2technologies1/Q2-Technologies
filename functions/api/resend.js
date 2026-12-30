export function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

export async function sendResendEmail(env, { replyTo, subject, text, attachments = [], formType }) {
  const apiKey = env.RESEND_API_KEY?.trim();
  const fromEmail = env.RESEND_FROM_EMAIL?.trim();
  const contactEmail = env.CONTACT_TO_EMAIL?.trim();
  if (!apiKey || !fromEmail || !contactEmail) {
    const formName = formType === "career application" ? "Career application" : "Contact";
    console.error(`${formName} form is missing RESEND_API_KEY, RESEND_FROM_EMAIL, or CONTACT_TO_EMAIL.`);
    return jsonResponse({
      error: formType === "career application"
        ? "The application form is not configured yet. Please contact us by email."
        : "The contact form is not configured yet. Please contact us by email.",
    }, 500);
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
        reply_to: replyTo,
        subject,
        text,
        ...(attachments.length ? { attachments } : {}),
      }),
    });
  } catch (error) {
    console.error("Could not reach the Resend API.", error);
    return jsonResponse({ error: "We could not send your message right now. Please try again later." }, 502);
  }

  if (resendResponse.ok) return null;

  const resendError = await resendResponse.json().catch(() => null);
  console.error("Resend rejected an email with status", resendResponse.status, resendError?.name);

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
