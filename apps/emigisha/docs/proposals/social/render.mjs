// Exports every banner to png/<direction>-<platform>.png at upload size.
// Run from apps/emigisha: node docs/proposals/social/render.mjs [01-sunrise ...]
// Needs internet access for the fonts.
import { readdirSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));

// Playwright is not a dependency of the workspace; use the copy pnpm installed for Next.js.
const store = join(here, '../../../../../node_modules/.pnpm');
const pkg = readdirSync(store).find((dir) => /^playwright@\d/.test(dir));
const { chromium } = await import(pathToFileURL(join(store, pkg, 'node_modules/playwright/index.mjs')).href);
const outDir = join(here, 'png');
mkdirSync(outDir, { recursive: true });

// Mirrors PLATFORMS in assets/shared.js
const PLATFORMS = {
  linkedin: { w: 1128, h: 191, scale: 2 },
  x: { w: 1500, h: 500, scale: 2 },
  facebook: { w: 820, h: 312, scale: 2 },
  youtube: { w: 2560, h: 1440, scale: 1 },
};

const only = process.argv.slice(2);
const pages = readdirSync(here)
  .filter((file) => /^\d\d-.+\.html$/.test(file))
  .filter((file) => only.length === 0 || only.some((name) => file.startsWith(name)));

// Uses the installed Google Chrome, so no Playwright browser download is needed.
const browser = await chromium.launch({ channel: 'chrome' });

for (const file of pages) {
  const name = file.replace(/\.html$/, '');

  for (const [key, spec] of Object.entries(PLATFORMS)) {
    const context = await browser.newContext({ viewport: { width: spec.w, height: spec.h }, deviceScaleFactor: spec.scale });
    const page = await context.newPage();
    await page.goto(`${pathToFileURL(join(here, file)).href}?p=${key}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready]');
    await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => {}))));
    const path = join(outDir, `${name}-${key}.png`);
    await page.screenshot({ path, clip: { x: 0, y: 0, width: spec.w, height: spec.h } });
    console.log(`${name}-${key}.png  ${spec.w * spec.scale}×${spec.h * spec.scale}`);
    await context.close();
  }
}

await browser.close();
