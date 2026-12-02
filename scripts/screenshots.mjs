#!/usr/bin/env node
// Regenerates docs/screenshots/*.png from the showcase, for the README.
//   pnpm screenshots        (builds first)   — or after `pnpm build`: node scripts/screenshots.mjs
// Uses Playwright's Chromium (`pnpm exec playwright install chromium` once) or CHROMIUM_PATH.
import { spawn } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { createServer } from "node:net";
import { chromium } from "playwright";

const OUT = "docs/screenshots";
const SECTIONS = [
  "start",
  "colours",
  "typography",
  "navigation",
  "buttons",
  "forms",
  "overlays",
  "blocks",
  "sections",
  "charts",
  "layout",
  "data",
];

const port = await new Promise((ok) => {
  const s = createServer().listen(0, "127.0.0.1", () => {
    const p = s.address().port;
    s.close(() => ok(p));
  });
});
const base = `http://127.0.0.1:${port}`;
const server = spawn("node_modules/.bin/next", ["start", "-p", String(port), "-H", "127.0.0.1"], {
  stdio: "ignore",
});
const stop = () => server.kill();
process.on("exit", stop);
for (let i = 0; ; i++) {
  try {
    if ((await fetch(base)).ok) break;
  } catch {}
  if (i > 60) throw new Error("showcase server didn't start (run `pnpm build` first)");
  await new Promise((r) => setTimeout(r, 500));
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const shot = async ({
  scheme = "light",
  width = 1100,
  height = 800,
  path = "/",
  file,
  act,
  selector,
  fullPage = false,
}) => {
  const page = await browser.newPage({
    viewport: { width, height },
    colorScheme: scheme,
    deviceScaleFactor: 1,
  });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.addStyleTag({
    content: "*,*::before,*::after{animation:none!important;transition:none!important}",
  });
  if (act) await act(page);
  if (width <= 400) {
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    if (sw > width) {
      console.error(`FAIL ${path} scrolls sideways at ${width}px (content is ${sw}px wide)`);
      process.exitCode = 1;
    }
  }
  if (selector) await page.locator(selector).screenshot({ path: `${OUT}/${file}` });
  else await page.screenshot({ path: `${OUT}/${file}`, fullPage });
  await page.close();
  console.log(`  ${file}`);
};

console.log("Writing", OUT);
for (const scheme of ["light", "dark"]) {
  await shot({ scheme, file: `overview-${scheme}.png`, fullPage: true, width: 1280 });
  for (const id of SECTIONS) await shot({ scheme, file: `${id}-${scheme}.png`, selector: `#${id}` });
  await shot({ scheme, path: "/sidebar", file: `sidebar-${scheme}.png`, width: 1280, height: 640 });
}
await shot({ file: "phone-light.png", width: 360, height: 780 });
await shot({ path: "/sidebar", file: "phone-sidebar.png", width: 360, height: 780 });
await shot({ scheme: "dark", file: "phone-dark.png", width: 360, height: 780 });

const scrollTo = (sel) => async (page) => page.locator(sel).scrollIntoViewIfNeeded();
await shot({
  file: "open-dialog.png",
  act: async (p) => {
    await scrollTo("#overlays")(p);
    await p.getByRole("button", { name: "Delete item" }).click();
    await p.getByRole("alertdialog").waitFor();
  },
});
await shot({
  scheme: "dark",
  file: "open-dialog-dark.png",
  act: async (p) => {
    await scrollTo("#overlays")(p);
    await p.getByRole("button", { name: "Delete item" }).click();
    await p.getByRole("alertdialog").waitFor();
  },
});
await shot({
  file: "open-dropdown.png",
  act: async (p) => {
    await scrollTo("#navigation")(p);
    await p.locator('[data-demo="dropdown"]').click();
    await p.getByRole("menu").waitFor();
  },
});
await shot({
  file: "open-sheet.png",
  act: async (p) => {
    await scrollTo("#navigation")(p);
    await p.locator('[data-demo="sheet"]').click();
    await p.getByRole("dialog").waitFor();
  },
});
await shot({
  file: "open-popover-and-toast.png",
  act: async (p) => {
    await scrollTo("#overlays")(p);
    await p.getByRole("button", { name: "Show toast" }).click();
    await p.locator('[data-demo="popover"]').click();
    await p.waitForTimeout(300);
  },
});
await shot({
  file: "form-errors.png",
  selector: '[data-demo="form"]',
  act: async (p) => {
    await p.getByRole("button", { name: "Request consumable" }).click();
    await p.waitForTimeout(200);
  },
});

await browser.close();
stop();
console.log("Done. Commit docs/screenshots/ with your change.");
