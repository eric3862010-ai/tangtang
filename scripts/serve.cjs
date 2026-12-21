#!/usr/bin/env node
// Small zero-dependency preview server with byte-range support (needed to seek video).
// Usage: node scripts/serve.cjs      -> http://127.0.0.1:4173
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const port = Number(process.env.PORT || 4173);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

http
  .createServer((request, response) => {
    let relative = decodeURIComponent((request.url || "/").split("?")[0]);
    if (relative.endsWith("/")) relative += "index.html";
    const file = path.resolve(root, "." + relative);

    if (!file.startsWith(root + path.sep)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    fs.stat(file, (error, stat) => {
      if (error || !stat.isFile()) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("Not found");
        return;
      }

      const type = mime[path.extname(file).toLowerCase()] || "application/octet-stream";
      const range = request.headers.range;

      if (range) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(range);
        let start = 0;
        let end = stat.size - 1;
        if (match) {
          if (match[1] === "") {
            start = Math.max(0, stat.size - Number(match[2]));
          } else {
            start = Number(match[1]);
            if (match[2]) end = Math.min(end, Number(match[2]));
          }
        }
        if (start > end || start >= stat.size) {
          response.writeHead(416, { "Content-Range": `bytes */${stat.size}` });
          response.end();
          return;
        }
        response.writeHead(206, {
          "Content-Type": type,
          "Content-Length": end - start + 1,
          "Content-Range": `bytes ${start}-${end}/${stat.size}`,
          "Accept-Ranges": "bytes",
          "Cache-Control": "no-cache",
        });
        if (request.method === "HEAD") return response.end();
        fs.createReadStream(file, { start, end }).pipe(response);
      } else {
        response.writeHead(200, {
          "Content-Type": type,
          "Content-Length": stat.size,
          "Accept-Ranges": "bytes",
          "Cache-Control": "no-cache",
        });
        if (request.method === "HEAD") return response.end();
        fs.createReadStream(file).pipe(response);
      }
    });
  })
  .listen(port, "127.0.0.1", () => {
    console.log(`糖糖 preview → http://127.0.0.1:${port}`);
  });
