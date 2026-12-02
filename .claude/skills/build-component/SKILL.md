---
name: build-component
description: Add or change a component, block or theme token in MA-App-UI so it is accessible, on-brand and installable into every MA app. Use for any edit under lib/.
---

# Build or change a component

1. **Check it doesn't exist.** Search `COMPONENTS.md`. Extending an existing component (a new variant/prop) beats a new one.
2. **Start from a proven base.** Interactive widgets (menus, comboboxes, dialogs, tabs, toggles) build on the Radix primitive already used here, or on shadcn's upstream version of the component, adapted to our tokens. Don't hand-roll focus management or ARIA.
3. **Write it** as one file in `lib/` (flat: primitives and MA patterns together):
   - Props in, callbacks out; no fetching, auth or routing inside.
   - Variants with `cva`; class merging with `cn` from `./utils`.
   - Colours, radius and fonts only from tokens. New token? Add it to `lib/tokens.css` for light **and** both dark blocks, with contrast ≥ 4.5:1 for text.
   - States: default, hover, focus-visible, active, disabled, loading/pending where relevant, error (`aria-invalid`), empty content, very long content.
   - Accessibility: correct element/role, accessible name, keyboard per WAI-ARIA APG, ≥ 44 px touch target on phones, `aria-live` for async messages, works with reduced motion.
   - `"use client"` first if it uses hooks, context or Radix.
   - Short doc comment: what it's for and the brand/UX rule it encodes.
4. **Show it** in the showcase (`src/app/page.tsx` or `src/components/interactive-demos.tsx`) with realistic MA content (printers, loans, inductions), including an edge case (long name, empty list).
5. **Build and check**: `pnpm generate && pnpm lint && pnpm typecheck && pnpm build`. Then `pnpm dev` and look at it in light, dark and 360 px; tab through it with the keyboard. Finally `pnpm screenshots` and commit `docs/screenshots/` (it fails if the phone view scrolls sideways).
6. **Self-review.** Re-read the diff and answer: what breaks with long text, no data, dark mode, keyboard only, screen reader, slow network? Fix, then repeat once.
7. **Try it in an app**: point MA-App-Template's `@monashautomation/ui` dependency at your commit, `pnpm install`, then `pnpm typecheck && pnpm build` there. Revert the app afterwards unless updating it is part of the task.
8. In the PR, say whether apps need the new version and bump `version` in `package.json` (README, Releasing).
