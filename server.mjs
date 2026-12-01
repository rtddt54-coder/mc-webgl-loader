/**
 * Minimal static server for the CheerpJ demos.
 *
 * Why not `python3 -m http.server`? CheerpJ loads the game JAR with HTTP Range
 * requests, and the standard library server ignores Range. This one supports
 * single-range requests, HEAD, and the MIME types CheerpJ needs.
 *
 *   node server.mjs [root] [port]
 *   PORT=9000 node server.mjs
 */

import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? process.cwd());
const port = Number(process.argv[3] ?? process.env.PORT ?? 8080);

const MIME_TYPES = new Map([
  [".html", "text/html; charset=utf-8"],
  [".htm", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".wasm", "application/wasm"],
  [".jar", "application/java-archive"],
  [".zip", "application/zip"],
  [".class", "application/java-vm"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".gif", "image/gif"],
  [".svg", "image/svg+xml"],
  [".ico", "image/x-icon"],
  [".txt", "text/plain; charset=utf-8"],
  [".md", "text/markdown; charset=utf-8"],
  [".ogg", "audio/ogg"],
  [".wav", "audio/wav"],
]);

function contentType(filePath) {
  return MIME_TYPES.get(path.extname(filePath).toLowerCase())
    ?? "application/octet-stream";
}

function resolveRequestPath(rawUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(rawUrl, "http://localhost").pathname);
  } catch {
    return null;
  }

  if (pathname.endsWith("/")) pathname += "index.html";

  const resolved = path.resolve(root, "." + pathname);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) return null;
  return resolved;
}

function parseRange(header, size) {
  if (!header) return null;

  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return "invalid";

  const [, rawStart, rawEnd] = match;
  if (rawStart === "" && rawEnd === "") return "invalid";

  let start;
  let end;
  if (rawStart === "") {
    // Suffix range: last N bytes.
    const suffixLength = Number(rawEnd);
    if (!Number.isFinite(suffixLength) || suffixLength <= 0) return "invalid";
    start = Math.max(0, size - suffixLength);
    end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === "" ? size - 1 : Number(rawEnd);
  }

  if (
    !Number.isFinite(start) ||
    !Number.isFinite(end) ||
    start < 0 ||
    end < start ||
    start >= size
  ) {
    return "invalid";
  }

  return { start, end: Math.min(end, size - 1) };
}

const server = createServer(async (request, response) => {
  const method = request.method ?? "GET";
  if (method !== "GET" && method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method not allowed\n");
    return;
  }

  const filePath = resolveRequestPath(request.url ?? "/");
  if (filePath == null) {
    response.writeHead(403);
    response.end("Forbidden\n");
    return;
  }

  let info;
  try {
    info = await stat(filePath);
  } catch {
    response.writeHead(404);
    response.end("Not found\n");
    return;
  }

  if (info.isDirectory()) {
    response.writeHead(302, { Location: request.url.replace(/\/?$/, "/") });
    response.end();
    return;
  }

  const range = parseRange(request.headers.range, info.size);
  if (range === "invalid") {
    response.writeHead(416, {
      "Content-Range": `bytes */${info.size}`,
      "Accept-Ranges": "bytes",
    });
    response.end();
    return;
  }

  const headers = {
    "Content-Type": contentType(filePath),
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    "Cross-Origin-Resource-Policy": "same-origin",
  };

  if (range) {
    const length = range.end - range.start + 1;
    response.writeHead(206, {
      ...headers,
      "Content-Range": `bytes ${range.start}-${range.end}/${info.size}`,
      "Content-Length": String(length),
    });
    if (method === "HEAD") {
      response.end();
      return;
    }
    createReadStream(filePath, { start: range.start, end: range.end }).pipe(response);
    return;
  }

  response.writeHead(200, {
    ...headers,
    "Content-Length": String(info.size),
  });
  if (method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(filePath).pipe(response);
});

server.listen(port, () => {
  console.log(`Serving ${root}`);
  console.log(`  http://localhost:${port}/demo.html`);
  console.log(`  http://localhost:${port}/index.html`);
});
