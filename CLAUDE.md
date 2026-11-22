# ma-ui — agent rules

Shared MA theme + components, published as a shadcn registry (see README).

- Edit components in `registry/ma/**`; never edit `registry.json`, `public/r/` or `*.generated.css` (run `pnpm registry:build`).
- Internal imports use `@/registry/ma/<kind>/<name>`.
- Colours: only tokens from `registry/ma/theme/tokens.css`. `pnpm lint` runs the brand colour check; it must pass.
- Interactive components (Radix, hooks, context) start with `"use client"`.
- Keep components presentational: no fetching, no auth. Apps pass data and actions in.
- Any visual change: check the showcase in light, dark and at 360 px wide.
- Before finishing: `pnpm lint && pnpm typecheck && pnpm build`.
