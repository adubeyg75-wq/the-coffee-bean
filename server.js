const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const HOST = "0.0.0.0";
const PORT = Number(process.env.PORT) || 5180;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".map": "application/json; charset=utf-8",
};

function safePath(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent((urlPath || "/").split("?")[0].split("#")[0]);
  } catch (e) {
    return null;
  }
  const rel = decoded === "/" ? "/index.html" : decoded;
  const full = path.normalize(path.join(ROOT, rel));
  if (full !== ROOT && !full.startsWith(ROOT + path.sep)) return null;
  return full;
}

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(res, 405, { "Content-Type": "text/plain; charset=utf-8", Allow: "GET, HEAD" }, "Method not allowed");
  }

  const filePath = safePath(req.url);
  if (!filePath) {
    return send(res, 403, { "Content-Type": "text/plain; charset=utf-8" }, "Forbidden");
  }

  let target = filePath;
  fs.stat(target, (err, stat) => {
    if (!err && stat.isDirectory()) {
      target = path.join(target, "index.html");
    }

    fs.readFile(target, (readErr, data) => {
      if (readErr) {
        if (readErr.code === "ENOENT") {
          const notFound = path.join(ROOT, "404.html");
          return fs.readFile(notFound, (nfErr, nfData) => {
            if (nfErr) {
              return send(res, 404, { "Content-Type": "text/plain; charset=utf-8" }, "Not found");
            }
            send(res, 404, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" }, nfData);
          });
        }
        return send(res, 500, { "Content-Type": "text/plain; charset=utf-8" }, "Server error");
      }

      const ext = path.extname(target).toLowerCase();
      const type = MIME[ext] || "application/octet-stream";
      send(res, 200, { "Content-Type": type, "Cache-Control": "no-cache" }, req.method === "HEAD" ? undefined : data);
    });
  });
});

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("  The Coffee Bean - dev server running");
  console.log("  Local:   http://localhost:" + PORT + "/");
  const nets = os.networkInterfaces();
  Object.keys(nets).forEach((name) => {
    (nets[name] || []).forEach((net) => {
      if (net.family === "IPv4" && !net.internal) {
        console.log("  Network: http://" + net.address + ":" + PORT + "/  (" + name + ")");
      }
    });
  });
  console.log("");
  console.log("  Open the Network link on your phone (same Wi-Fi).");
  console.log("  Press Ctrl+C to stop.");
  console.log("");
});
