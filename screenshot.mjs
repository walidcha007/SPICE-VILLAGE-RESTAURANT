// Usage: node screenshot.mjs <url> [label] [--mobile] [--scroll=<px|#id>] [--full] [--lang=en]
// Saves to "./temporary screenshots/screenshot-N[-label].png" (auto-incremented, never overwritten).
import puppeteer from "puppeteer"
import fs from "node:fs"
import path from "node:path"

const args = process.argv.slice(2)
const url = args.find((a) => !a.startsWith("--")) ?? "http://localhost:3000"
const label = args.filter((a) => !a.startsWith("--"))[1]
const flag = (n) => args.find((a) => a === "--" + n || a.startsWith("--" + n + "="))
const val = (n) => flag(n)?.split("=").slice(1).join("=")
const mobile = !!flag("mobile")

const dir = path.resolve("temporary screenshots")
fs.mkdirSync(dir, { recursive: true })
const nums = fs.readdirSync(dir).map((f) => +(f.match(/^screenshot-(\d+)/)?.[1] ?? 0))
const n = Math.max(0, ...nums) + 1
const out = path.join(dir, `screenshot-${n}${label ? "-" + label : ""}.png`)

const browser = await puppeteer.launch({ headless: true })
const page = await browser.newPage()
await page.setViewport(mobile ? { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { width: 1440, height: 900 })
if (val("lang")) await page.evaluateOnNewDocument((l) => localStorage.setItem("sv-lang", l), val("lang"))
await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 })
const scroll = val("scroll")
if (scroll) {
  await page.evaluate((s) => {
    const y = s.startsWith("#") ? document.querySelector(s).getBoundingClientRect().top + window.scrollY - 64 : +s
    window.scrollTo({ top: y, behavior: "instant" })
  }, scroll)
  await new Promise((r) => setTimeout(r, 1800))
}
await new Promise((r) => setTimeout(r, 600))
await page.screenshot({ path: out, fullPage: !!flag("full") })
await browser.close()
console.log(out)
