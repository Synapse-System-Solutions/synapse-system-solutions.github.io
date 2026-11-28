// Adds each submission as a row in a Google Sheet, through the Apps Script
// web app in google-sheet/Code.gs. The shared secret stops strangers who find
// the script URL from writing rows.
import { config } from "../config.js";

export const sheet = {
  name: "sheet",

  enabled: () => Boolean(config.sheet.url && config.sheet.secret),

  async send(sub) {
    // Apps Script answers POSTs with a redirect to the result; fetch follows it.
    const res = await fetch(config.sheet.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: config.sheet.secret,
        id: sub.id,
        receivedAt: sub.receivedAt,
        name: sub.name,
        reach: sub.reach,
        message: sub.message,
        lang: sub.lang,
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      throw new Error(`Sheet webhook answered ${res.status}: ${data?.error || "no ok in response"}`);
    }
  },
};
