// The core of the backend: one submission in, one answer out.
// Knows nothing about HTTP servers or hosting, so it runs the same on any host.
import { randomUUID } from "node:crypto";
import { validateSubmission } from "./validate.js";
import { activeChannels } from "./channels/index.js";

export async function handleContact(body) {
  // "website" is a hidden field people never see. Bots fill in every field,
  // so a value here means a bot: answer "ok" so it moves on, but deliver nothing.
  if (typeof body?.website === "string" && body.website.trim() !== "") {
    return { status: 200, body: { ok: true } };
  }

  const result = validateSubmission(body);
  if (!result.ok) {
    return { status: 400, body: { ok: false, error: "invalid", fields: result.errors } };
  }

  const submission = {
    id: randomUUID(),
    receivedAt: new Date().toISOString(),
    ...result.value,
  };

  const channels = activeChannels();
  if (channels.length === 0) {
    console.error("[contact] no delivery channel is configured; set email, sheet or database variables");
    return { status: 503, body: { ok: false, error: "not_configured" } };
  }

  // Deliver to every channel at once. allSettled waits for all of them, even if
  // one fails, so a Google outage can't stop the email from going out.
  const results = await Promise.allSettled(channels.map((channel) => channel.send(submission)));

  const delivered = [];
  results.forEach((outcome, i) => {
    if (outcome.status === "fulfilled") delivered.push(channels[i].name);
    else console.error(`[contact] ${channels[i].name} failed for ${submission.id}:`, outcome.reason?.message);
  });

  // Log the reference and channels only, never the visitor's details.
  console.log(`[contact] ${submission.id} delivered via: ${delivered.join(", ") || "none"}`);

  if (delivered.length === 0) {
    return { status: 502, body: { ok: false, error: "delivery_failed" } };
  }
  return { status: 200, body: { ok: true, id: submission.id } };
}
