# MA-App-UI — agent rules

Shared MA theme + components, installed into apps as source (see README).

## Using it from an app

- Apps made from MA-App-Template already have everything; check `src/components/` there first.
- What exists and what each file exports: `COMPONENTS.md`. Prefer these over writing new UI.
- Add/update in an app: `node scripts/add.mjs <app-dir> <item...> [--overwrite]` (needs `pnpm install` here once). Don't hand-copy files: the script rewrites imports and merges the theme.

## Changing components here

- Edit `registry/ma/**` only; `registry.json`, `COMPONENTS.md`, `public/r/` and `*.generated.css` are generated (`pnpm registry:build`).
- Internal imports use `@/registry/ma/<kind>/<name>`.
- Colours: only tokens from `registry/ma/theme/tokens.css`. `pnpm lint` runs the brand colour check; it must pass.
- Interactive components (Radix, hooks, context) start with `"use client"`.
- Keep components presentational: no fetching, no auth. Apps pass data and actions in.
- Visual change: check the showcase (`pnpm dev`) in light, dark and at 360 px wide.
- Before finishing: `pnpm lint && pnpm typecheck && pnpm build`.
