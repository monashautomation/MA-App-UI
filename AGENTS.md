# MA-App-UI — instructions for AI coding agents

Monash Automation's shared theme, components and UX guidelines, installed into apps as
source code. Read `README.md` for the why; this file is the rules.

## Using it from an app
- Apps made from MA-App-Template already contain everything; look in the app's `src/components/` first.
- What exists and what each file exports: `COMPONENTS.md`. Use these instead of writing new UI.
- Add or update in an app: `node scripts/add.mjs <app-dir> <item...> [--overwrite]` (run `pnpm install` here once). Never hand-copy files: the script rewrites imports and merges the theme.
- UX rules every app follows: `registry/ma/guidelines/ux.md` (installed in apps as `docs/agents/ux.md`).
- For people writing prompts: `docs/PROMPTING.md`.
- App icons (Authentik, favicons): `brand/app-icons/` — style rules in its README; edit `glyphs.json`, then `pnpm icons:build`.

## Changing components (this repo)
- Edit only `registry/ma/**`. `registry.json`, `COMPONENTS.md`, `public/r/` and `*.generated.css` are generated: run `pnpm registry:build`.
- Follow the `build-component` skill (`.claude/skills/build-component/SKILL.md`) for any new or changed component.
- Internal imports: `@/registry/ma/<kind>/<name>`.
- Colours only from `registry/ma/theme/tokens.css` tokens; never hex or raw Tailwind palette classes. Text on Blue is Onyx.
- Interactive components (Radix, hooks, context) start with `"use client"`.
- Components are presentational: no fetching, no auth, no app logic. Apps pass data and callbacks in.
- Security in components: no `dangerouslySetInnerHTML` or `eval` (only exception: `chart.tsx` writes CSS from the developer's chart config, so never put user input in chart config keys or colours); render user text as text; links from props only with `http(s)`/relative URLs; `target="_blank"` gets `rel="noopener noreferrer"`; never log or display tokens. Security-sensitive changes get a focused review with Cloudflare's `security-audit` skill (install steps: MA-App-Template `docs/agents/security.md`); if it isn't installed, ask the person rather than installing it.
- Accessibility is part of the component: build on Radix/native elements, keyboard support per WAI-ARIA APG, visible focus, ≥ 44 px targets on phones.
- New npm dependency: only if well-known and maintained; confirm it exists on npmjs.com with real download history (AI tools invent package names, and attackers register them). Pin via `pnpm add`, commit the lockfile, and say why in the PR.

## Before you finish
1. `pnpm lint && pnpm typecheck && pnpm build` pass (lint includes the brand colour check).
2. The showcase (`pnpm dev`) shows the change in light, dark and at 360 px. Then `pnpm screenshots` and commit `docs/screenshots/` so the README gallery stays current.
3. Re-read your diff and list what could be wrong (accessibility, states, dark mode, long text); fix what you find.
4. To check it in a real app: `node scripts/add.mjs <app> <item> --overwrite`, then typecheck/build that app.

## Don't
- Don't edit `AGENTS.md`, `CLAUDE.md`, `.claude/`, `.github/` or `scripts/` unless the task is about them.
- Don't restyle to taste: the look comes from the brand guidebook (central-platform-argocd `docs/brand/BRAND.md`).
- Don't weaken or delete checks (lint rules, the brand colour check, CI steps) to get green.
