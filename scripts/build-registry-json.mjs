// Generates registry.json (the shadcn registry index) from registry/ma/**.
// Run before `shadcn build`. Dependencies are read from each file's imports, so
// adding a component is: drop the file in registry/ma/<kind>/ and rebuild.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

const BASE = (process.env.REGISTRY_URL ?? "https://ui.monashautomation.com").replace(/\/$/, "");
const ROOT = "registry/ma";
const KINDS = {
  ui: "registry:ui",
  blocks: "registry:component",
  lib: "registry:lib",
  hooks: "registry:hook",
};
const DESCRIPTIONS = {
  "app-shell": "MA app frame: logo, app name, nav (bottom bar on phones), All apps link, user slot.",
  "ma-logo": "Official Monash Automation logo and lettermark as SVG components (light/dark aware).",
  "page-header": "Page title, description and one primary action.",
  "status-badge": "Status badge with meaning-only colours (success, warning, info, danger, neutral).",
  "empty-state": "Empty list/page state with one next step.",
  "outage-banner": "Site-wide outage/maintenance notice.",
  "sign-in-card": "Signed-out landing card with the MA lettermark.",
  "program-tag": "Program identity tag (Robotics, Manufacturing, Sustainability, Medtech).",
  "ma-fonts": "Self-hosted Blinker (400/600/700). Import once in the root layout.",
};

const itemUrl = (name) => `${BASE}/r/${name}.json`;
const nameOf = (file) => basename(file, extname(file));

function analyse(path) {
  const src = readFileSync(path, "utf8");
  const deps = new Set();
  const regDeps = new Set();
  for (const [, spec] of src.matchAll(/(?:from|import)\s+["']([^"']+)["']/g)) {
    const m = spec.match(/^@\/registry\/ma\/(ui|blocks|lib|hooks)\/(.+)$/);
    if (m) regDeps.add(m[2] === "utils" ? "utils" : m[2]);
    else if (!spec.startsWith(".") && !spec.startsWith("@/") && !["react", "react-dom"].includes(spec)) {
      deps.add(spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0]);
    }
  }
  return { deps: [...deps].sort(), regDeps: [...regDeps].sort() };
}

const items = [];
for (const [dir, type] of Object.entries(KINDS)) {
  for (const file of readdirSync(join(ROOT, dir)).sort()) {
    const path = join(ROOT, dir, file);
    const name = nameOf(file);
    const { deps, regDeps } = analyse(path);
    items.push({
      name,
      type,
      title: name,
      ...(DESCRIPTIONS[name] ? { description: DESCRIPTIONS[name] } : {}),
      ...(deps.length ? { dependencies: deps } : {}),
      ...(regDeps.length ? { registryDependencies: regDeps.map(itemUrl) } : {}),
      files: [{ path, type }],
    });
  }
}

// ---- Theme from tokens.css (single source of truth for colours).
const css = readFileSync(join(ROOT, "theme/tokens.css"), "utf8");
const block = (re) => {
  const m = css.match(re);
  if (!m) throw new Error(`tokens.css: block not found: ${re}`);
  return Object.fromEntries([...m[1].matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim()]));
};
const light = block(/:root \{([\s\S]*?)\n\}/);
const dark = block(/:root\[data-theme="dark"\],\s*\.dark\s*\{([\s\S]*?)\n\}/);
const colourKeys = Object.keys(light).filter(
  (k) => !["font-sans", "radius"].includes(k) && !k.startsWith("ma-"),
);
const theme = {
  "font-sans": light["font-sans"],
  "radius-sm": "calc(var(--radius) - 4px)",
  "radius-md": "calc(var(--radius) - 2px)",
  "radius-lg": "var(--radius)",
  "radius-xl": "calc(var(--radius) + 4px)",
  ...Object.fromEntries(colourKeys.map((k) => [`color-${k}`, `var(--${k})`])),
  "color-program-robotics": "var(--ma-program-robotics)",
  "color-program-manufacturing": "var(--ma-program-manufacturing)",
  "color-program-sustainability": "var(--ma-program-sustainability)",
  "color-program-medtech": "var(--ma-program-medtech)",
  "color-program-ink": "var(--ma-program-ink)",
  "color-program-ink-inverse": "var(--ma-program-ink-inverse)",
};
items.unshift({
  name: "ma-theme",
  type: "registry:theme",
  title: "Monash Automation theme",
  description:
    "Brand tokens (Brand Guidebook v1.0): Onyx, Platinum, Automation Blue accent, program and status colours, light and dark (follows the OS unless class=light/dark).",
  dependencies: ["tw-animate-css", "@fontsource/blinker"],
  cssVars: { theme, light, dark },
  css: {
    '@import "tw-animate-css"': {},
    // css rules are written verbatim, so custom properties need their "--" here.
    "@media (prefers-color-scheme: dark)": {
      ':root:not(.light):not([data-theme="light"])': Object.fromEntries(
        Object.entries(dark).map(([k, v]) => [`--${k}`, v]),
      ),
    },
  },
});
items.push({
  name: "brand-lint",
  type: "registry:file",
  title: "Brand colour lint",
  description: "Fails on raw Tailwind palette classes or hex colours outside the theme. Run in CI.",
  files: [
    {
      path: join(ROOT, "scripts/check-brand-colours.mjs"),
      type: "registry:file",
      target: "~/scripts/check-brand-colours.mjs",
    },
  ],
});
items.push({
  name: "ma-all",
  type: "registry:block",
  title: "Everything",
  description: "Theme, fonts, every primitive and MA block, and the brand lint.",
  registryDependencies: items.map((i) => itemUrl(i.name)),
  files: [],
});

// The showcase site uses the same @theme mapping the registry installs.
writeFileSync(
  "src/app/theme-inline.generated.css",
  `/* Generated by scripts/build-registry-json.mjs from registry/ma/theme/tokens.css. Do not edit. */\n@theme inline {\n${Object.entries(
    theme,
  )
    .map(([k, v]) => `  --${k}: ${v};`)
    .join("\n")}\n}\n`,
);

writeFileSync(
  "registry.json",
  `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "monashautomation",
      homepage: BASE,
      items,
    },
    null,
    2,
  )}\n`,
);
console.log(`registry.json: ${items.length} items`);
