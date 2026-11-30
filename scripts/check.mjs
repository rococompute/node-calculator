// HTTP smoke test: start the application's server in-process on an ephemeral
// port and request its interface and health check over real HTTP.
import assert from "node:assert/strict";
import { createServer } from "../server.js";

const server = createServer();
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
try {
  const page = await fetch(`${base}/`);
  assert.equal(page.status, 200, "GET / status");
  assert.match(page.headers.get("content-type") ?? "", /^text\/html/, "GET / content type");
  assert.match(await page.text(), /<html/i, "GET / body");
  const health = await fetch(`${base}/health`);
  assert.equal(health.status, 200, "GET /health status");
  assert.deepEqual(await health.json(), { ok: true }, "GET /health body");
} finally {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
}
console.log(`HTTP smoke test passed against ${base}`);
