// Emails each submission to your inbox through Resend's REST API (no SDK needed).
// Docs: https://resend.com/docs/api-reference/emails/send-email
import { config } from "../config.js";

export const email = {
  name: "email",

  enabled: () => Boolean(config.email.apiKey && config.email.to.length > 0),

  async send(sub) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.email.apiKey}`,
        "Content-Type": "application/json",
        // If a retry repeats this request, Resend sends the email only once.
        "Idempotency-Key": `contact/${sub.id}`,
      },
      body: JSON.stringify({
        from: config.email.from,
        to: config.email.to,
        subject: `New visit request: ${sub.name}`,
        text: [
          `Name: ${sub.name}`,
          `Phone or email: ${sub.reach}`,
          `Language: ${sub.lang === "ar" ? "Arabic" : "English"}`,
          `Received: ${sub.receivedAt}`,
          "",
          "What slows their team down:",
          sub.message || "(left empty)",
          "",
          `Reference: ${sub.id}`,
        ].join("\n"),
        // When they left an email, pressing Reply in your inbox answers them directly.
        ...(sub.reachType === "email" ? { reply_to: [sub.reach] } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      throw new Error(`Resend answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
    }
  },
};
