// Usage: node serve.mjs [port]  → serves the project root at http://localhost:3000
import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.dirname(fileURLToPath(import.meta.url))
const port = Number(process.argv[2]) || 3000
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
}

http
  .createServer((req, res) => {
    let rel = decodeURIComponent(new URL(req.url, "http://x").pathname)
    if (rel.endsWith("/")) rel += "index.html"
    const file = path.join(root, rel)
    if (!file.startsWith(root + path.sep)) {
      res.writeHead(403).end("Forbidden")
      return
    }
    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain" }).end("Not found")
        return
      }
      res.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] ?? "application/octet-stream", "Cache-Control": "no-store" })
      res.end(data)
    })
  })
  .listen(port, () => console.log(`Serving ${root} at http://localhost:${port}`))
