import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const stamp = Date.now();
const email = `e2e-${stamp}@example.com`;

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const steps = [];

async function step(name, run) {
  await run();
  steps.push(name);
  console.log(`PASS ${name}`);
}

async function waitForPath(path) {
  const matches = (pathname) =>
    typeof path === "string" ? pathname === path : path.test(pathname);
  await page.waitForURL((url) => matches(url.pathname), { timeout: 15000 });
}

try {
  await step("signup creates account and lands on onboarding", async () => {
    await page.goto(new URL("/signup", base).toString(), { waitUntil: "networkidle" });
    await page.getByLabel("Display name").fill("E2E Tester");
    await page.getByLabel("Date of birth").fill("1995-06-15");
    await page.getByLabel("Email", { exact: true }).fill(email);
    await page.getByLabel("Password", { exact: true }).fill("supersecret123");
    await page.getByRole("button", { name: "Create account" }).click();
    await waitForPath("/onboarding");
  });

  await step("onboarding saves answers and opens discover", async () => {
    const answers = page.locator('input[aria-label^="Your answer:"]');
    const count = await answers.count();
    for (let index = 0; index < Math.min(3, count); index += 1) {
      await answers.nth(index).fill(`Answer ${index + 1}`);
    }
    await page.getByRole("button", { name: /Save & start discovering/ }).click();
    await waitForPath("/discover");
  });

  await step("liking shows match dialog and dismisses", async () => {
    const dialog = page.getByRole("dialog", { name: "It's a match" });
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const like = page.getByRole("button", { name: "Like", exact: true });
      if (!(await like.isVisible())) break;
      await like.click();
      try {
        await dialog.waitFor({ state: "visible", timeout: 4000 });
        break;
      } catch {
        continue;
      }
    }
    await dialog.waitFor({ state: "visible", timeout: 5000 });
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
  });

  await step("sending a message persists it", async () => {
    await page.goto(new URL("/matches", base).toString(), { waitUntil: "networkidle" });
    await page.locator("a[href^='/messages/']").first().click();
    await waitForPath(/^\/messages\//);
    const body = `Hello from e2e ${stamp}`;
    await page.getByLabel("Message", { exact: true }).fill(body);
    await page.getByRole("button", { name: "Send", exact: true }).click();
    await page.getByText(body, { exact: true }).waitFor({ state: "visible" });
  });

  await step("profile edits save", async () => {
    await page.goto(new URL("/profile", base).toString(), { waitUntil: "networkidle" });
    await page.getByLabel("Bio").fill(`E2E bio ${stamp}`);
    await page.getByRole("button", { name: "Save profile" }).click();
    await page.getByText("Profile saved.").waitFor({ state: "visible" });
  });

  await step("settings filters save", async () => {
    await page.goto(new URL("/settings", base).toString(), { waitUntil: "networkidle" });
    await page.getByLabel("Max age").fill("45");
    await page.getByRole("button", { name: "Save filters" }).click();
    await page.getByText("Filters saved.").waitFor({ state: "visible" });
  });

  console.log(`\nE2E passed (${steps.length} steps).`);
} catch (error) {
  console.error(`\nE2E failed after ${steps.length} step(s):`, error);
  process.exitCode = 1;
} finally {
  await browser.close();
}