import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";

const checks = [
  { path: "/", expect: "Find your person" },
  { path: "/signup", expect: "Create your account" },
  { path: "/login", expect: "Welcome back" },
  { path: "/discover", expect: "Discover" },
  { path: "/matches", expect: "Matches" },
  { path: "/profile", expect: "Your profile" },
  { path: "/settings", expect: "Settings" },
];

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();

const failures = [];
const consoleErrors = [];

page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});

for (const check of checks) {
  const url = new URL(check.path, base).toString();
  const response = await page.goto(url, { waitUntil: "networkidle" });
  const body = (await page.locator("body").innerText()).replace(/\s+/g, " ");
  const ok = response?.ok() && body.includes(check.expect);
  console.log(`${ok ? "PASS" : "FAIL"} ${check.path} (${response?.status() ?? "no response"})`);
  if (!ok) failures.push(check.path);
}

await browser.close();

if (consoleErrors.length > 0) {
  console.log(`\n${consoleErrors.length} console error(s):`);
  for (const error of consoleErrors.slice(0, 10)) console.log(`  - ${error}`);
}

if (failures.length > 0) {
  console.error(`\nSmoke failed: ${failures.join(", ")}`);
  process.exit(1);
}

console.log("\nSmoke passed.");