import fs from "node:fs"
import path from "node:path"
import { spawnSync } from "node:child_process"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const output = path.join(root, "dist")
const required = [
  "index.html",
  "projects/index.html",
  "about-me/index.html",
  "assets/project-cards.js",
  "assets/project-cards.css",
]

for (const relative of required) {
  if (!fs.existsSync(path.join(root, relative))) throw new Error(`Missing required site file: ${relative}`)
}

const syntax = spawnSync(process.execPath, ["--check", path.join(root, "assets/project-cards.js")], { stdio: "inherit" })
if (syntax.status !== 0) process.exit(syntax.status ?? 1)

for (const page of ["index.html", "projects/index.html"]) {
  const html = fs.readFileSync(path.join(root, page), "utf8")
  if (!html.includes("project-cards.js") || !html.includes("project-cards.css")) {
    throw new Error(`${page} is missing the shared project folder assets`)
  }
}

fs.rmSync(output, { recursive: true, force: true })
fs.mkdirSync(output, { recursive: true })
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if ([".git", "node_modules", "dist", ".agents", ".codex", "vercel.json"].includes(entry.name)) continue
  fs.cpSync(path.join(root, entry.name), path.join(output, entry.name), { recursive: true })
}
console.log("Built static portfolio in dist/")
