const contactEmail = "work.q2tecnologies@gmail.com";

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
