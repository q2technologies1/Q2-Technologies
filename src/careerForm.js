import { useState } from "react";

const maxCvBytes = 8 * 1024 * 1024;

export function useCareerForm() {
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const cv = new FormData(form).get("cv");
    setStatus(null);

    if (cv instanceof File && cv.size > maxCvBytes) {
      setStatus({ type: "error", message: "The CV must be 8 MB or smaller." });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/careers", {
        method: "POST",
        body: new FormData(form),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.error || "We could not submit your application. Please try again.");
      }
      if (!result || typeof result.message !== "string") {
        throw new Error("The server returned an invalid response. Please try again later.");
      }

      form.reset();
      setStatus({ type: "success", message: "Thank you. Your application has been submitted." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error
          ? error.message
          : "We could not submit your application. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return { handleSubmit, status, isSubmitting };
}
