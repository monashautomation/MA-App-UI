# MA UI

Monash Automation's shared theme and components, published as a
[shadcn registry](https://ui.shadcn.com/docs/registry) at **https://ui.monashautomation.com**.
Apps install components as source code they own, so there's no runtime
package to upgrade in lockstep; re-run `shadcn add` to pick up changes.

The site at that address is also the showcase: every component, in light and dark.

## Use it in an app

Needs Tailwind 4 and a shadcn `components.json` (the MA app template has both; for
another app run `npx shadcn@latest init`).

```bash
npx shadcn@latest add https://ui.monashautomation.com/r/ma-all.json   # everything
npx shadcn@latest add https://ui.monashautomation.com/r/ma-theme.json # just the theme
npx shadcn@latest add https://ui.monashautomation.com/r/app-shell.json https://ui.monashautomation.com/r/button.json
```

Then:

- Import the font once in your root layout: `import "@/lib/ma-fonts";`
- Add the colour lint to CI: `node scripts/check-brand-colours.mjs src`
- Wrap your app in `AppShell`, put the sign-in button in `SignInCard`, and map statuses to `StatusBadge` tones.

## What's in it

| Item         | What                                                                                                                                                                                                                                                                                                                                |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ma-theme`   | Brand tokens from the Brand Guidebook: Onyx / Platinum / Automation Blue accent, program colours, status colours, sidebar and chart tokens. Light by default; dark follows the OS, or force it with `class="dark"` / `class="light"` on `<html>`. Adds `tw-animate-css`.                                                            |
| `ma-fonts`   | Self-hosted Blinker 400/600/700 (Fontsource, SIL OFL).                                                                                                                                                                                                                                                                              |
| Primitives   | alert, alert-dialog, badge, breadcrumb, button, card, chart, checkbox, command, dialog, dropdown-menu, form, hover-card, input, label, popover, scroll-area, select, separator, sheet, sidebar, skeleton, sonner (toasts), switch, table, tabs, textarea, tooltip. From inventory-system's shadcn set, with every colour on tokens. |
| Blocks       | `app-shell` (logo, app name, nav that becomes a phone bottom bar, All apps link, user slot), `ma-logo` (official logo + lettermark as SVG, light/dark aware), `page-header`, `status-badge`, `empty-state`, `outage-banner`, `sign-in-card`, `program-tag`.                                                                         |
| `brand-lint` | `scripts/check-brand-colours.mjs`: fails on raw Tailwind palette classes (`bg-red-500`, `text-white`) or hex colours outside token files.                                                                                                                                                                                           |
| `ma-all`     | All of the above.                                                                                                                                                                                                                                                                                                                   |

## Brand rules the components follow

- Blue is the accent: primary action, focus, active nav, links. **One primary button per view.**
- **Text on Blue is Onyx.** White on Automation Blue fails WCAG AA.
- Status colours mean something; red only when someone needs to act. Program colours are identity, never status.
- The logo is never recoloured: its dark part switches between the two official variants (Black & Blue, White & Blue).
- 44 px touch targets in the shell; nav labels always visible.

Full guidelines: central-platform-argocd `docs/brand/BRAND.md`.

## Working on the registry

```bash
pnpm install
pnpm dev                 # showcase at http://localhost:3000
pnpm build               # regenerates registry.json, builds public/r/*.json, builds the site
pnpm lint                # biome + brand colour check
```

- Components live in `registry/ma/{ui,blocks,lib,hooks}`. Import each other as `@/registry/ma/...`; the shadcn CLI rewrites those to the app's own paths on install.
- `registry.json` is **generated** by `scripts/build-registry-json.mjs` (dependencies come from each file's imports). CI fails if it's stale.
- Colours live only in `registry/ma/theme/tokens.css`. The theme item and the showcase's Tailwind mapping are generated from it.
- To test an install locally: `REGISTRY_URL=http://127.0.0.1:4100 pnpm registry:build`, serve `public/` on that port, and `npx shadcn add http://127.0.0.1:4100/r/ma-all.json` in an app.

## Deploying

Copy `deploy/platform/*` to `central-platform-argocd/apps/ma-ui/`. No database or secrets.
