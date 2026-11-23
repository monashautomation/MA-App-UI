# MA App UI

`@monashautomation/ui`: Monash Automation's shared theme and components. It is the
framework for how MA apps look. Apps depend on it as a package, so there is one
copy of every component and a design change reaches an app by bumping a version.

- What exists: [`COMPONENTS.md`](COMPONENTS.md) (generated)
- See it: `pnpm install && pnpm dev`, then http://localhost:3000 (light/dark, phone widths)

## Use it in an app

Apps made from **MA-App-Template** already have all of this.

1. **Depend on it.**

   ```jsonc
   // package.json
   "dependencies": { "@monashautomation/ui": "^0.2.0" }
   ```

   ```ini
   # .npmrc — the package is on GitHub Packages
   @monashautomation:registry=https://npm.pkg.github.com
   ```

   Until a version is published, pin a commit instead:
   `"@monashautomation/ui": "git+https://github.com/monashautomation/MA-App-UI.git#<commit>"`.

2. **Import the theme once**, in the app's global stylesheet, after Tailwind:

   ```css
   @import "tailwindcss";
   @import "@monashautomation/ui/theme.css";
   ```

   That brings the brand tokens (light and dark), the Blinker typeface, the Tailwind
   colour names (`bg-primary`, `text-muted-foreground`…) and makes Tailwind scan the
   package's components.

3. **Let the bundler compile it.** The package ships TypeScript source. In Next.js:

   ```ts
   // next.config.ts
   transpilePackages: ["@monashautomation/ui"],
   ```

4. **Import components** each from its own path:

   ```tsx
   import { AppShell } from "@monashautomation/ui/app-shell";
   import { Button } from "@monashautomation/ui/button";
   import { cn } from "@monashautomation/ui/utils";
   ```

5. **Lint colours in CI:** `ma-brand-lint src` fails on raw palette classes
   (`bg-red-500`, `text-white`) or hex colours outside the theme.

Need something that isn't here? Add it to this repo so every app gets it, rather
than building it in one app.

## What's in it

|                 |                                                                                                                                                                                                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Theme           | Brand tokens (Brand Guidebook v1.0): Onyx / Platinum / Automation Blue accent, program, status, sidebar and chart colours. Light by default; dark follows the OS, or force with `class="dark"` / `class="light"` on `<html>`. Blinker 400/600/700, self-hosted (Fontsource, SIL OFL). |
| Primitives      | alert, alert-dialog, badge, breadcrumb, button, card, chart, checkbox, command, dialog, dropdown-menu, form, hover-card, input, label, popover, scroll-area, select, separator, sheet, sidebar, skeleton, sonner (toasts), switch, table, tabs, textarea, tooltip.                    |
| Blocks          | `app-shell`, `section-nav`, `ma-logo`, `page-header`, `section-card`, `status-badge`, `empty-state`, `outage-banner`, `sign-in-card`, `program-tag`, `meter`, `copy-field`, `choice-card`.                                                                                            |
| `ma-brand-lint` | Command that fails on colours that bypass the theme.                                                                                                                                                                                                                                  |

## Brand rules the components follow

- Blue is the accent: primary action, focus, active nav, links. **One primary button per view.**
- **Text on Blue is Onyx.** White on Automation Blue fails WCAG AA.
- Status colours mean something; red only when someone must act. Program colours are identity, never status.
- The logo is never recoloured: its dark part switches between the official Black & Blue and White & Blue variants.
- 44 px touch targets in the shell; nav labels always visible.

Full guidelines: central-platform-argocd `docs/brand/BRAND.md`.

## Working on components

```bash
pnpm dev            # showcase (it imports the package exactly as an app does)
pnpm generate       # regenerate lib/theme-inline.css and COMPONENTS.md
pnpm lint           # biome + brand colour check
pnpm typecheck && pnpm build
```

- Everything apps get is in `lib/`: one file per component, flat, importing each
  other relatively (`./button`). The showcase in `src/` is not published.
- Colours live only in `lib/tokens.css`. `lib/theme-inline.css` and
  `COMPONENTS.md` are generated; CI fails if they're stale.
- Components are presentational: no fetching, no auth, no framework imports
  (plain `<a>`, not a router link), so they work in any React app.

## Releasing

Bump `version` in `package.json`, merge, then tag `vX.Y.Z`. The release workflow
publishes to GitHub Packages. Apps pick it up by bumping their dependency.
Treat a visual change that could surprise an app as a minor version, a removed
or renamed export as a major one.
