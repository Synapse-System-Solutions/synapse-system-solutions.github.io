// Every setting comes from environment variables, so the same code runs on
// Render, Oracle or Vercel unchanged. Locally they come from backend/.env.

const env = process.env;
const list = (value) => (value || "").split(",").map((s) => s.trim()).filter(Boolean);

export const config = {
  port: Number(env.PORT) || 3000,

  // Browsers only let these sites call the backend (CORS).
  allowedOrigins: list(env.ALLOWED_ORIGINS || "https://synapse-system-solutions.github.io"),

  rateLimit: {
    max: Number(env.RATE_LIMIT_MAX) || 5,
    windowMs: 10 * 60 * 1000,
  },

  email: {
    apiKey: env.RESEND_API_KEY || "",
    to: list(env.MAIL_TO),
    from: env.MAIL_FROM || "Synapse Website <onboarding@resend.dev>",
  },

  sheet: {
    url: env.SHEET_WEBHOOK_URL || "",
    secret: env.SHEET_SECRET || "",
  },

  database: {
    url: env.DATABASE_URL || "",
    ssl: env.DATABASE_SSL || "verify",
  },

  logSubmissions: env.LOG_SUBMISSIONS === "true",
};
