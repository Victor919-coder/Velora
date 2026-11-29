import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "icons", "3d");
const SIZE = 512;

const heartPath =
  "M256 452 C 118 362 60 282 60 200 C 60 138 106 92 168 92 C 206 92 238 114 256 146 C 274 114 306 92 344 92 C 406 92 452 138 452 200 C 452 282 394 362 256 452 Z";

function svg(inner, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="rose" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FF6B9A"/>
      <stop offset="0.55" stop-color="#FF2D6F"/>
      <stop offset="1" stop-color="#C41E57"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFE9A8"/>
      <stop offset="0.5" stop-color="#FFC94D"/>
      <stop offset="1" stop-color="#E8961E"/>
    </linearGradient>
    <linearGradient id="azure" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7CC0FF"/>
      <stop offset="0.6" stop-color="#3B82F6"/>
      <stop offset="1" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="violet" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C4B5FD"/>
      <stop offset="0.6" stop-color="#8B5CF6"/>
      <stop offset="1" stop-color="#6D28D9"/>
    </linearGradient>
    <radialGradient id="gloss" cx="0.35" cy="0.28" r="0.5">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
    </radialGradient>
    ${defs}
  </defs>
  ${inner}
</svg>`;
}

const assets = {
  heart: svg(
    `<path d="${heartPath}" fill="url(#rose)"/>
     <path d="${heartPath}" fill="url(#gloss)" opacity="0.55"/>
     <ellipse cx="190" cy="190" rx="70" ry="46" fill="#ffffff" opacity="0.35" transform="rotate(-24 190 190)"/>`,
  ),
  "particle-heart": svg(
    `<path d="${heartPath}" fill="url(#rose)"/>`,
  ),
  crown: svg(
    `<path d="M96 372 L64 176 L168 252 L256 128 L344 252 L448 176 L416 372 Z" fill="url(#gold)"/>
     <path d="M96 372 L64 176 L168 252 L256 128 L344 252 L448 176 L416 372 Z" fill="url(#gloss)" opacity="0.4"/>
     <rect x="96" y="372" width="320" height="56" rx="20" fill="url(#gold)"/>
     <circle cx="256" cy="300" r="26" fill="#FF2D6F"/>
     <circle cx="256" cy="300" r="26" fill="url(#gloss)" opacity="0.6"/>`,
  ),
  verified: svg(
    `<circle cx="256" cy="256" r="150" fill="url(#azure)"/>
     <circle cx="256" cy="256" r="150" fill="url(#gloss)" opacity="0.45"/>
     <path d="M176 262 L232 318 L344 196" fill="none" stroke="#ffffff" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>`,
  ),
  sparkle: svg(
    `<path d="M256 64 C 276 200 312 236 448 256 C 312 276 276 312 256 448 C 236 312 200 276 64 256 C 200 236 236 200 256 64 Z" fill="url(#violet)"/>
     <path d="M256 64 C 276 200 312 236 448 256 C 312 276 276 312 256 448 C 236 312 200 276 64 256 C 200 236 236 200 256 64 Z" fill="url(#gloss)" opacity="0.5"/>`,
  ),
  empty: svg(
    `<path d="${heartPath}" fill="none" stroke="url(#rose)" stroke-width="26" stroke-linejoin="round" opacity="0.9"/>
     <path d="M150 120 C 160 168 182 190 230 200 C 182 210 160 232 150 280 C 140 232 118 210 70 200 C 118 190 140 168 150 120 Z" fill="url(#violet)" opacity="0.9"/>
     <path d="M372 300 C 380 336 396 352 432 360 C 396 368 380 384 372 420 C 364 384 348 368 312 360 C 348 352 364 336 372 300 Z" fill="url(#gold)" opacity="0.9"/>`,
  ),
  message: svg(
    `<path d="M96 128 H416 A48 48 0 0 1 464 176 V320 A48 48 0 0 1 416 368 H224 L144 440 V368 H96 A48 48 0 0 1 48 320 V176 A48 48 0 0 1 96 128 Z" fill="url(#azure)"/>
     <path d="M96 128 H416 A48 48 0 0 1 464 176 V320 A48 48 0 0 1 416 368 H224 L144 440 V368 H96 A48 48 0 0 1 48 320 V176 A48 48 0 0 1 96 128 Z" fill="url(#gloss)" opacity="0.35"/>`,
  ),
};

await mkdir(OUT, { recursive: true });
for (const [name, source] of Object.entries(assets)) {
  const out = join(OUT, `${name}.webp`);
  await sharp(Buffer.from(source)).webp({ quality: 90 }).toFile(out);
  console.log(`wrote ${out}`);
}

// Intent icons consumed by <Icon name=... /> (heart / sparkles / message).
const INTENT = join(process.cwd(), "public", "icons", "intent");
await mkdir(INTENT, { recursive: true });
const intentMap = { heart: "heart", sparkles: "sparkle", message: "message" };
for (const [intent, src] of Object.entries(intentMap)) {
  const out = join(INTENT, `${intent}.webp`);
  await sharp(Buffer.from(assets[src])).webp({ quality: 90 }).toFile(out);
  console.log(`wrote ${out}`);
}