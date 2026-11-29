import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const routes = ["/", "/signup", "/login", "/discover", "/matches", "/messages", "/profile", "/settings", "/onboarding"];
const viewports = [
  { name: "mobile", width: 360, height: 800 },
  { name: "desktop", width: 1280, height: 900 },
];

const browser = await chromium.launch();
const problems = [];

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  for (const route of routes) {
    await page.goto(new URL(route, base).toString(), { waitUntil: "networkidle" });
    const result = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
      const unlabeled = [...document.querySelectorAll("input, select, textarea")].filter((el) => {
        const id = el.getAttribute("id");
        const hasLabel = id ? document.querySelector(`label[for="${id}"]`) : null;
        return !hasLabel && !el.closest("label") && !el.getAttribute("aria-label") && !el.getAttribute("placeholder");
      }).length;
      const emptyLinks = [...document.querySelectorAll("a")].filter(
        (a) => !(a.textContent ?? "").trim() && !a.getAttribute("aria-label"),
      ).length;
      return { overflow, unlabeled, emptyLinks };
    });
    const label = `${viewport.name} ${route}`;
    if (result.overflow > 1) problems.push(`${label}: horizontal overflow ${result.overflow}px`);
    if (result.unlabeled > 0) problems.push(`${label}: ${result.unlabeled} unlabeled field(s)`);
    if (result.emptyLinks > 0) problems.push(`${label}: ${result.emptyLinks} unlabeled link(s)`);
  }
  await context.close();
}

await browser.close();

if (problems.length > 0) {
  console.log(problems.join("\n"));
  process.exit(1);
}
console.log("Audit passed: no overflow, all fields and links labeled.");