export const ADMIN_EMAIL = "rydhampatel09@gmail.com";
const RESEND_API_KEY = "re_KodoyB8G_5R9mAqkMGuF3Q2tACETUfbtw";

export async function sendEmail(subject: string, html: string, to: string = ADMIN_EMAIL): Promise<void> {
  try {
    await fetch("/functions/v1/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject, html, to }),
    });
  } catch (err) {
    console.error("Failed to send email via Edge Function", err);
  }
}

export function formatHtml(obj: Record<string, unknown>): string {
  const rows = Object.entries(obj)
    .map(([k, v]) => `<tr><td style="padding:6px 10px;font-weight:600">${k}</td><td style="padding:6px 10px">${String(v ?? "")}</td></tr>`) 
    .join("");
  return `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;border:1px solid #eee">${rows}</table>`;
}


