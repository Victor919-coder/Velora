import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const outDir = path.join(process.cwd(), "artifacts", "screens");

const routes = [
  { name: "home", path: "/" },
  { name: "signup", path: "/signup" },
  { name: "discover", path: "/discover" },
  { name: "matches", path: "/matches" },
  { name: "messages", path: "/messages" },
  { name: "profile", path: "/profile" },
  { name: "settings", path: "/settings" },
];

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

for (const route of routes) {
  await page.goto(new URL(route.path, base).toString(), { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(outDir, `${route.name}.png`), fullPage: true });
  console.log(`captured ${route.name}`);
}

await browser.close();
console.log(`screenshots written to ${outDir}`);