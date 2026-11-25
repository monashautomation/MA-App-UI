#!/usr/bin/env node
// Screenshots (light, dark, 360 px) + axe accessibility scan of running pages.
//   node scripts/ui-check.mjs [/path ...] [--base http://localhost:3000] [--cookie "name=value"]
// Needs the dev server running and the dev dependencies playwright + @axe-core/playwright
// (`pnpm add -D playwright @axe-core/playwright && pnpm exec playwright install chromium`).
// Output: .ui-check/<page>-<variant>.png and .ui-check/axe.json
import { mkdirSync, writeFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args.splice(i, 2)[1];
};
const base = opt("--base", "http://localhost:3000").replace(/\/$/, "");
const cookie = opt("--cookie", "");
const paths = args.length ? args : ["/"];
const out = ".ui-check";
mkdirSync(out, { recursive: true });

const variants = [
  { name: "light", viewport: { width: 1280, height: 900 }, colorScheme: "light" },
  { name: "dark", viewport: { width: 1280, height: 900 }, colorScheme: "dark" },
  { name: "phone", viewport: { width: 360, height: 780 }, colorScheme: "light" },
];

let browser;
try {
  browser = await chromium.launch(
    process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
  );
} catch (err) {
  console.error(
    `Couldn't start Chromium: ${String(err).split("\n")[0]}\nRun \`pnpm exec playwright install chromium\` once, or set CHROMIUM_PATH to an existing Chromium.`,
  );
  process.exit(2);
}
const report = [];
let serious = 0;
for (const path of paths) {
  const slug = path.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home";
  for (const v of variants) {
    const context = await browser.newContext({ viewport: v.viewport, colorScheme: v.colorScheme });
    if (cookie) {
      const [name, ...rest] = cookie.split("=");
      await context.addCookies([{ name, value: rest.join("="), url: base }]);
    }
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text()));
    page.on("pageerror", (e) => consoleErrors.push(String(e)));
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.screenshot({ path: `${out}/${slug}-${v.name}.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    const axe =
      v.name === "phone"
        ? null
        : await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    const bad = (axe?.violations ?? []).filter((x) => ["serious", "critical"].includes(x.impact));
    serious += bad.length;
    report.push({ path, variant: v.name, overflow, consoleErrors, violations: axe?.violations ?? [] });
    const notes = [
      overflow ? "SIDEWAYS SCROLL" : null,
      consoleErrors.length ? `${consoleErrors.length} console error(s)` : null,
      bad.length ? `${bad.length} serious/critical axe issue(s): ${bad.map((x) => x.id).join(", ")}` : null,
    ].filter(Boolean);
    console.log(`${path} [${v.name}] ${notes.length ? notes.join("; ") : "ok"}`);
    for (const e of consoleErrors.slice(0, 3)) console.log(`  console: ${e.slice(0, 200)}`);
    await context.close();
  }
}
await browser.close();
writeFileSync(`${out}/axe.json`, JSON.stringify(report, null, 2));
console.log(`\nScreenshots and axe.json in ${out}/ — look at the screenshots, not just this summary.`);
process.exitCode = serious ? 1 : 0;
