import { createServer as createHttpServer } from "node:http";
import { readFile } from "node:fs/promises";

// Scaffold only: it serves a placeholder page and a health check. GOAL.md
// describes the calculator, its JSON API and its browser interface.
const page = new URL("./public/index.html", import.meta.url);

export function createServer() {
  return createHttpServer(async (request, response) => {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    if (request.method === "GET" && pathname === "/health") {
      response.writeHead(200, { "content-type": "application/json" });
      response.end(JSON.stringify({ ok: true }));
    } else if (request.method === "GET" && pathname === "/") {
      response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      response.end(await readFile(page));
    } else {
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("Not found\n");
    }
  });
}

if (import.meta.main) {
  const port = Number(process.env.PORT ?? 3000);
  createServer().listen(port, "127.0.0.1", () => {
    console.log(`Calculator listening on http://127.0.0.1:${port}/`);
  });
}
