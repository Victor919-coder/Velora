const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";

const ROUTES = [
  "/",
  "/about",
  "/safety",
  "/terms",
  "/privacy",
  "/login",
  "/signup",
  "/verify-age",
  "/discover",
  "/explore",
  "/matches",
  "/messages",
  "/messages/demo-1",
  "/profile",
  "/settings",
];

async function main() {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

  const problems = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") problems.push(`console: ${msg.text()}`);
  });
  page.on("pageerror", (err) => problems.push(`pageerror: ${err.message}`));
  page.on("response", (res) => {
    if (res.status() >= 400) problems.push(`http ${res.status()}: ${res.url()}`);
  });

  for (const route of ROUTES) {
    const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(400);
    console.log(`${res ? res.status() : "?"}  ${route}`);
  }

  await page.goto(`${BASE_URL}/`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);
  await page.screenshot({
    path: "C:/Users/DELL/AppData/Local/Temp/kilo/landing.png",
    fullPage: false,
  });

  await browser.close();

  if (problems.length) {
    console.log("\nPROBLEMS:");
    for (const p of problems.slice(0, 30)) console.log(" - " + p);
    process.exit(1);
  }
  console.log("\nNo console/page errors.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});