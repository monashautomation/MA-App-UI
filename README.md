# MA App UI

Monash Automation's shared theme and components. Apps get them as **source code**
(shadcn style), so each app owns its copy and nothing has to be upgraded in lockstep.

Give people (or an AI tool) two repos: **MA-App-Template** to start an app, and this
one for the components. Apps made from the template already contain everything here;
this repo is for updating components, adding new ones, or bringing them into an
older app.

- What exists: [`COMPONENTS.md`](COMPONENTS.md) (generated)
- See them: `pnpm install && pnpm dev`, then http://localhost:3000 (light/dark, phone widths)

## Add components to an app

```bash
git clone https://github.com/monashautomation/MA-App-UI && cd MA-App-UI && pnpm install
node scripts/add.mjs ../my-app button dialog app-shell   # named items
node scripts/add.mjs ../my-app                           # everything (ma-all)
node scripts/add.mjs ../my-app button --overwrite        # update an existing copy
```

The app needs a shadcn `components.json` (the template has one; otherwise run
`npx shadcn@latest init` in the app). The script builds the registry, serves it on a
temporary local port and runs the shadcn CLI, which copies the files, rewrites imports
to the app's paths, installs npm dependencies and merges the theme into the app's CSS.

Then, if the theme was added: `import "@/lib/ma-fonts";` once in the root layout, and
`node scripts/check-brand-colours.mjs src` in the app's CI.

## What's in it

| Item         | What                                                                                                                                                                                                                                                                                                              |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ma-theme`   | Brand tokens (Brand Guidebook v1.0): Onyx / Platinum / Automation Blue accent, program, status, sidebar and chart colours. Light by default; dark follows the OS, or force with `class="dark"` / `class="light"` on `<html>`.                                                                                     |
| `ma-fonts`   | Self-hosted Blinker 400/600/700 (Fontsource, SIL OFL).                                                                                                                                                                                                                                                            |
| Primitives   | alert, alert-dialog, badge, breadcrumb, button, card, chart, checkbox, command, dialog, dropdown-menu, form, hover-card, input, label, popover, scroll-area, select, separator, sheet, sidebar, skeleton, sonner (toasts), switch, table, tabs, textarea, tooltip. From inventory-system, every colour on tokens. |
| Blocks       | `app-shell`, `section-nav`, `ma-logo`, `page-header`, `section-card`, `status-badge`, `empty-state`, `outage-banner`, `sign-in-card`, `program-tag`, `meter`, `copy-field`, `choice-card`.                                                                                                                        |
| `brand-lint` | `scripts/check-brand-colours.mjs`: fails on raw palette classes (`bg-red-500`, `text-white`) or hex outside token files.                                                                                                                                                                                          |
| `ma-all`     | All of the above.                                                                                                                                                                                                                                                                                                 |

## Brand rules the components follow

- Blue is the accent: primary action, focus, active nav, links. **One primary button per view.**
- **Text on Blue is Onyx.** White on Automation Blue fails WCAG AA.
- Status colours mean something; red only when someone must act. Program colours are identity, never status.
- The logo is never recoloured: its dark part switches between the official Black & Blue and White & Blue variants.
- 44 px touch targets in the shell; nav labels always visible.

Full guidelines: central-platform-argocd `docs/brand/BRAND.md`.

## Working on components

```bash
pnpm dev            # showcase
pnpm build          # regenerate registry.json + COMPONENTS.md, build public/r, build the showcase
pnpm lint           # biome + brand colour check
```

- Components live in `registry/ma/{ui,blocks,lib,hooks}`; import each other as `@/registry/ma/...`.
- `registry.json`, `COMPONENTS.md` and `src/app/theme-inline.generated.css` are generated by `scripts/build-registry-json.mjs`; CI fails if they're stale.
- Colours live only in `registry/ma/theme/tokens.css`.
- After a change, push it to apps with `node scripts/add.mjs <app> <item> --overwrite` and review the diff there.
