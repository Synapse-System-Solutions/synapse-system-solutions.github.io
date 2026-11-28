// Saves each submission as a row in Postgres (create the table with db/schema.sql).
// Works with any Postgres provider: only DATABASE_URL changes.
import { config } from "../config.js";

let poolPromise = null;

// The pg library loads only when a database is configured, so the server
// still runs without it while you're testing the other channels.
function getPool() {
  poolPromise ??= import("pg").then(({ default: pg }) => {
    const { ssl } = config.database;
    const pool = new pg.Pool({
      connectionString: config.database.url,
      ssl: ssl === "off" ? false : { rejectUnauthorized: ssl !== "no-verify" },
      max: 3,
      connectionTimeoutMillis: 10_000,
    });
    // An idle connection dropped by the provider shouldn't crash the server.
    pool.on("error", (err) => console.error("[database] idle connection error:", err.message));
    return pool;
  });
  return poolPromise;
}

export const database = {
  name: "database",

  enabled: () => Boolean(config.database.url),

  async send(sub) {
    const pool = await getPool();
    // $1..$6 placeholders: pg sends values separately from the SQL, so a
    // visitor's text can never be run as SQL (no SQL injection).
    await pool.query(
      `insert into contact_submissions (id, received_at, name, reach, message, lang)
       values ($1, $2, $3, $4, $5, $6)`,
      [sub.id, sub.receivedAt, sub.name, sub.reach, sub.message || null, sub.lang],
    );
  },

  async close() {
    if (poolPromise) await (await poolPromise).end();
  },
};
