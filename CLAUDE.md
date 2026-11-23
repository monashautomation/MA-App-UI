# MA-App-UI — agent rules

`@monashautomation/ui`: the shared MA theme + components, consumed by apps as a package (see README).

## Using it from an app

- Import from the package: `import { Button } from "@monashautomation/ui/button"`. What exists and what each module exports: `COMPONENTS.md`. Prefer these over writing new UI.
- Never copy component files into an app. Missing something? Add it here, release, bump the app.
- The app's global CSS imports `@monashautomation/ui/theme.css` once; Next.js apps list the package in `transpilePackages`.

## Changing components here

- Edit `lib/**` only; `lib/theme-inline.css` and `COMPONENTS.md` are generated (`pnpm generate`).
- One file per component, flat in `lib/`. Internal imports are relative (`./button`, `./utils`). New file → it is importable as `@monashautomation/ui/<name>` with no other wiring; add a line to `DESCRIPTIONS` in `scripts/generate.mjs`.
- Colours: only tokens from `lib/tokens.css`. `pnpm lint` runs the brand colour check; it must pass.
- Interactive components (Radix, hooks, context) start with `"use client"`.
- Keep components presentational: no fetching, no auth, no `next/*` imports. Apps pass data and actions in.
- Anything that scrolls sideways must not widen its parent (see `section-nav`, `copy-field`).
- Visual change: check the showcase (`pnpm dev`) in light, dark and at 360 px wide.
- Changing or removing an export breaks apps: bump the version accordingly (README, Releasing).
- Before finishing: `pnpm generate && pnpm lint && pnpm typecheck && pnpm build`.
