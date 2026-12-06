// serve.ts — serves game/ on http://localhost:8080 for local play-testing.
// Node 22, standard library only. Run `node serve.ts`, then open the URL in
// desktop Chrome. Serves only files under game/, nothing else.

import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const gameDir = join(fileURLToPath(new URL(".", import.meta.url)), "game");
const mimeTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
};

const server = createServer((request, response) => {
  const path = normalize(decodeURIComponent(request.url?.split("?")[0] ?? "/"));
  const file = join(gameDir, path === "/" ? "index.html" : path);
  if (!file.startsWith(gameDir) || !existsSync(file) || !statSync(file).isFile()) {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("not found\n");
    return;
  }
  response.writeHead(200, { "content-type": mimeTypes[extname(file)] ?? "application/octet-stream" });
  response.end(readFileSync(file));
});

server.listen(8080, () => {
  console.log("The Lantern Keeper's Last Night — open http://localhost:8080");
});
