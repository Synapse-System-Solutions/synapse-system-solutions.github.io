// Starts the backend as a long-running web server: the entry point for Render
// and Oracle (and for local development). Run with `npm start` or `npm run dev`.
import http from "node:http";
import { config } from "./src/config.js";
import { handleRequest } from "./src/http.js";
import { activeChannels } from "./src/channels/index.js";
import { database } from "./src/channels/database.js";

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((err) => {
    console.error("[server] unexpected error:", err);
    if (!res.headersSent) res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "server_error" }));
  });
});

server.listen(config.port, () => {
  const names = activeChannels().map((c) => c.name);
  console.log(`Synapse backend listening on http://localhost:${config.port}`);
  console.log(`Delivery channels on: ${names.length ? names.join(", ") : "none (set them in .env)"}`);
  console.log(`Allowed origins: ${config.allowedOrigins.join(", ")}`);
});

// Hosts send SIGTERM before replacing the server on a new deploy: finish
// in-flight requests and close the database connections, then exit.
process.on("SIGTERM", () => {
  server.close(async () => {
    await database.close().catch(() => {});
    process.exit(0);
  });
});
