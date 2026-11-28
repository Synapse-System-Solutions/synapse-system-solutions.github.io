// The HTTP layer: routes, CORS, body reading and rate limiting, around the core
// in contact.js. Uses only Node's built-in (req, res) objects, which Render,
// Oracle and Vercel all provide.
import { config } from "./config.js";
import { handleContact } from "./contact.js";
import { activeChannels } from "./channels/index.js";
import { createRateLimiter } from "./rate-limit.js";

const MAX_BODY_BYTES = 10 * 1024; // the whole form is far below 10 KB
const rateLimit = createRateLimiter(config.rateLimit);

export async function handleRequest(req, res) {
  const { pathname } = new URL(req.url, "http://localhost");
  const origin = req.headers.origin;
  // Requests without an Origin header (curl, server-to-server) aren't from a
  // browser, so CORS doesn't apply to them.
  const originAllowed = !origin || config.allowedOrigins.includes(origin);

  // CORS: tell the browser this site may read our answer.
  res.setHeader("Vary", "Origin");
  if (origin && originAllowed) res.setHeader("Access-Control-Allow-Origin", origin);

  if (pathname === "/health") {
    // Lets you (and the host) check the server is up and which channels are on.
    return sendJson(res, 200, { ok: true, channels: activeChannels().map((c) => c.name) });
  }

  if (pathname !== "/api/contact") {
    return sendJson(res, 404, { ok: false, error: "not_found" });
  }

  if (!originAllowed) {
    return sendJson(res, 403, { ok: false, error: "origin_not_allowed" });
  }

  // Preflight: before a cross-site JSON POST, the browser asks with OPTIONS
  // whether it's allowed. We answer with what we accept.
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Max-Age", "86400");
    res.writeHead(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return sendJson(res, 405, { ok: false, error: "method_not_allowed" });
  }

  if (!String(req.headers["content-type"] || "").startsWith("application/json")) {
    return sendJson(res, 415, { ok: false, error: "json_required" });
  }

  const limit = rateLimit(clientIp(req));
  if (!limit.allowed) {
    res.setHeader("Retry-After", String(limit.retryAfterSeconds));
    return sendJson(res, 429, { ok: false, error: "too_many_requests" });
  }

  let body;
  try {
    body = await readJson(req);
  } catch (err) {
    return sendJson(res, err.status || 400, { ok: false, error: err.code || "bad_json" });
  }

  const result = await handleContact(body);
  return sendJson(res, result.status, result.body);
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(JSON.stringify(data));
}

// Hosts put the visitor's IP in X-Forwarded-For because their proxy sits in
// front of us. A visitor can fake this header, so the rate limit is best-effort.
function clientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || req.socket.remoteAddress || "unknown";
}

// Read the request body, refusing anything over MAX_BODY_BYTES.
function readJson(req) {
  const declared = Number(req.headers["content-length"] || 0);
  if (declared > MAX_BODY_BYTES) {
    return Promise.reject(httpError(413, "too_large"));
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(httpError(413, "too_large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(httpError(400, "bad_json"));
      }
    });
    req.on("error", reject);
  });
}

function httpError(status, code) {
  return Object.assign(new Error(code), { status, code });
}
