/* eslint-disable @typescript-eslint/no-explicit-any */
const BASE_URL = process.env.BASE_URL ?? "http://127.0.0.1:3000";

const ROUTES: { name: string; path: string }[] = [
  { name: "discover", path: "/discover" },
  { name: "explore", path: "/explore" },
  { name: "messages", path: "/messages" },
];

async function main() {
  const { chromium } = await import("playwright-core");
  const sharp = (await import("sharp")).default as any;
  const { mkdir } = await import("node:fs/promises");
  const { join } = await import("node:path");

  const outDir = join(process.cwd(), "public", "showcase");
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });

  for (const route of ROUTES) {
    await page.goto(`${BASE_URL}${route.path}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(1800);
    const png = await page.screenshot({ type: "png" });
    const out = join(outDir, `${route.name}.webp`);
    await sharp(png).webp({ quality: 82 }).toFile(out);
    console.log(`captured ${route.name} -> ${out}`);
  }

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});