import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import { spawn } from "node:child_process"

const root = path.resolve(process.argv[2] || ".")
const portArgIndex = process.argv.indexOf("--port")
const portArg = portArgIndex >= 0 ? process.argv[portArgIndex + 1] : process.argv.find((arg) => arg.startsWith("--port="))?.slice(7)
const port = Number(portArg || process.env.PORT || 8002)
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
}

const server = http.createServer((request, response) => {
  let pathname
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname)
  } catch {
    response.writeHead(400).end("Bad request")
    return
  }
  const file = path.resolve(root, `.${pathname}`)
  if (file !== root && !file.startsWith(root + path.sep)) {
    response.writeHead(403).end("Forbidden")
    return
  }
  let target = file
  try {
    if (fs.statSync(target).isDirectory()) target = path.join(target, "index.html")
    if (!fs.statSync(target).isFile()) {
      response.writeHead(404).end("Not found")
      return
    }
    const body = fs.createReadStream(target)
    body.on("error", () => {
      if (!response.headersSent) response.writeHead(404)
      response.end("Not found")
    })
    response.writeHead(200, { "Content-Type": types[path.extname(target)] || "application/octet-stream" })
    body.pipe(response)
  } catch {
    if (!response.headersSent) response.writeHead(404)
    response.end("Not found")
  }
})

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Stop the existing server or set PORT to another port.`)
  } else {
    console.error(error)
  }
  process.exitCode = 1
})

server.listen(port, "0.0.0.0", () => {
  const url = `http://127.0.0.1:${port}/`
  console.log(`Serving ${root} at ${url}`)
  if (process.argv.includes("--open") && process.platform === "win32") {
    const browser = spawn("cmd.exe", ["/d", "/s", "/c", "start", "chrome", url], {
      detached: true,
      stdio: "ignore",
      windowsHide: true,
    })
    browser.unref()
  }
})
