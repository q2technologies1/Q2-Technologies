import { useState } from "react";

const contactEmail = "work.q2technologies@gmail.com";

export function useContactForm() {
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    setStatus(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.error || "We could not send your message. Please try again.");
      }

      if (!result || typeof result.message !== "string") {
        throw new Error("The server returned an invalid response. Please try again later.");
      }

      form.reset();
      setStatus({
        type: "success",
        message: "Thanks for contacting us. Your message has been sent.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error
          ? error.message
          : "We could not send your message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function clearStatus() {
    setStatus(null);
  }

  return { handleSubmit, status, isSubmitting, clearStatus };
}

export function handleEmailFormSubmit(event) {
  event.preventDefault();

  const fields = Array.from(new FormData(event.currentTarget).entries())
    .filter(([name, value]) => name !== "form_botcheck" && typeof value === "string" && value.trim());
  const subject = fields.find(([name]) => name === "form_subject")?.[1]
    || `Website inquiry: ${document.title}`;
  const body = fields
    .map(([name, value]) => `${name.replace(/^form_/, "").replaceAll("_", " ")}: ${value}`)
    .join("\n");
  const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoUrl;
}
