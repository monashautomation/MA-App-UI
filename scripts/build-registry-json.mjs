// Generates registry.json (the shadcn registry index) from registry/ma/**.
// Run before `shadcn build`. Dependencies are read from each file's imports, so
// adding a component is: drop the file in registry/ma/<kind>/ and rebuild.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, extname, join } from "node:path";

// MA_REGISTRY_URL is set by scripts/add.mjs when it serves the registry locally.
// Without it, items reference each other as "@ma/<name>" (catalogue only).
const BASE = process.env.MA_REGISTRY_URL?.replace(/\/$/, "");
const OUT = process.env.REGISTRY_FILE ?? "registry.json";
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

const itemUrl = (name) => (BASE ? `${BASE}/r/${name}.json` : `@ma/${name}`);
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
  name: "ma-guidelines",
  type: "registry:file",
  title: "MA UX guidelines + ui-review skill",
  description:
    "docs/agents/ux.md (UX, accessibility, writing rules), the ui-review agent skill and scripts/ui-check.mjs (screenshots + axe). Re-install with --overwrite to update.",
  devDependencies: ["playwright", "@axe-core/playwright"],
  files: [
    { path: join(ROOT, "guidelines/ux.md"), type: "registry:file", target: "~/docs/agents/ux.md" },
    {
      path: join(ROOT, "guidelines/ui-review.SKILL.md"),
      type: "registry:file",
      target: "~/.claude/skills/ui-review/SKILL.md",
    },
    { path: join(ROOT, "guidelines/ui-check.mjs"), type: "registry:file", target: "~/scripts/ui-check.mjs" },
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
  OUT,
  `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "monashautomation",
      homepage: "https://github.com/monashautomation/MA-App-UI",
      items,
    },
    null,
    2,
  )}\n`,
);
// Catalogue for people and AI tools: what exists and what each file exports.
const exportsOf = (path) => {
  const src = readFileSync(path, "utf8");
  const names = new Set();
  for (const [, n] of src.matchAll(/export (?:async )?(?:function|const|class|type) (\w+)/g)) names.add(n);
  for (const [, list] of src.matchAll(/export \{([^}]+)\}/g))
    for (const n of list.split(","))
      if (n.trim())
        names.add(
          n
            .trim()
            .split(/\s+as\s+/)
            .pop(),
        );
  return [...names].filter((n) => !/^type /.test(n));
};
const rows = items
  .filter((i) => i.files?.length && i.type !== "registry:file")
  .map(
    (i) =>
      `| \`${i.name}\` | ${i.type.replace("registry:", "")} | ${exportsOf(i.files[0].path)
        .map((e) => `\`${e}\``)
        .join(", ")} | ${i.description ?? ""} |`,
  );
writeFileSync(
  "COMPONENTS.md",
  `# Component catalogue\n\nGenerated by \`pnpm registry:build\`. Do not edit.\n\nInstall into an app: \`node scripts/add.mjs <app-dir> <name...>\` (see README). Apps made from MA-App-Template already have all of these.\n\n| Name | Kind | Exports | Notes |\n|---|---|---|---|\n${rows.join("\n")}\n\nAlso: \`ma-theme\` (tokens, light/dark), \`brand-lint\` (\`scripts/check-brand-colours.mjs\`), \`ma-all\` (everything).\n`,
);
console.log(`${OUT}: ${items.length} items`);
