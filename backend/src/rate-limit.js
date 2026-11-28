// Fixed-window rate limit: each key (visitor IP) gets `max` requests per window.
// Kept in memory, so it resets when the server restarts and isn't shared between
// serverless instances (Vercel). Good enough to stop one person flooding the inbox.

export function createRateLimiter({ max, windowMs }) {
  const hits = new Map(); // key -> { count, resetAt }

  return function check(key, now = Date.now()) {
    let entry = hits.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }
    entry.count += 1;

    // Housekeeping: forget expired visitors so the map can't grow forever.
    if (hits.size > 5000) {
      for (const [k, e] of hits) if (e.resetAt <= now) hits.delete(k);
    }

    return {
      allowed: entry.count <= max,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  };
}
