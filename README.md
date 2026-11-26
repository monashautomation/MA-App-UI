# MA App UI

Monash Automation's shared theme and components. Apps get them as **source code**
(shadcn style), so each app owns its copy and nothing has to be upgraded in lockstep.

Give people (or an AI tool) two repos: **MA-App-Template** to start an app, and this
one for the components. Apps made from the template already contain everything here;
this repo is for updating components, adding new ones, or bringing them into an
older app.

- What exists: [`COMPONENTS.md`](COMPONENTS.md) (generated)
- How to prompt an AI agent to build with this: [`docs/PROMPTING.md`](docs/PROMPTING.md)
- App icons for Authentik and favicons, and the icon style: [`brand/app-icons/`](brand/app-icons/README.md)
- See them: `pnpm install && pnpm dev`, then http://localhost:3000 (light/dark, phone widths)

## Design choices

Everything here follows the Brand Identity Guidebook v1.0 (central-platform-argocd
`docs/brand/BRAND.md`) plus web rules for apps. The full UX rules are in
[`registry/ma/guidelines/ux.md`](registry/ma/guidelines/ux.md).

| Choice | Why |
|---|---|
| **Automation Blue `#1393FF` is the only accent**: primary button, focus ring, active nav, links (`#0A6FD1` for link text) | Guidebook: Blue is the accent. One accent keeps the next action obvious. |
| **Text on Blue is Onyx `#231F20`, not white** | White on `#1393FF` is 3.2:1 and fails WCAG AA; Onyx is 5.2:1. |
| **Platinum `#F5F5F7` page, white cards (light); `#1A1718` page, `#262223` cards (dark)** | Guidebook neutrals; cards lift content without borders everywhere. |
| **Dark mode follows the OS**, `class="dark"`/`"light"` forces it | Lab screens and phones differ; members shouldn't have to choose. |
| **Program colours are identity only** (Robotics `#FFC759`, Manufacturing `#623CEA`, Sustainability `#03CEA4`, Medtech `#FF5A5F`) | Guidebook. Using them for status would make purple or red mean two things. |
| **Status colours mean something**: success, info (normal), warning, danger (needs action), neutral | Red only when someone must act; status always has a text label, never colour alone. |
| **Blinker** for everything, Source Sans 3 fallback; **Excon only in the logo** | Guidebook typefaces. Excon's licence forbids redistributing the font files. |
| **One primary button per view**; risky actions use outline red, solid red only on the final confirm | Makes the expected path obvious and destructive ones deliberate. |
| **Sentence case, Australian English, verb buttons** ("Return item", "Approve order") | Plain, short, active voice (guidebook voice), and buttons say what happens. |
| **Logo never recoloured**: its dark part switches between the official Black & Blue and White & Blue variants | Guidebook: never modify the logo. |
| **Radius 10 px** base; 44 px touch targets in the shell | Matches inventory-system's reviewed design; WCAG target size. |
| **Top nav by default** (bottom bar on phones, labels always visible); sidebar only for apps with many sections | Fewer clicks for most apps; icon-only nav is hard to learn. |
| **Every list has loading, empty and error states** | No dead ends; members always know what to do next. |
| **App icons are lettermark blocks**: 8×8 grid, 3-unit rounded corners, Onyx tile, Platinum object, one Blue accent ([style](brand/app-icons/README.md)) | One suite in the Authentik library; the stepped geometry comes from the lettermark. |

## Gallery

<img src="brand/app-icons/svg/ma-discord-bot.svg" width="56" alt="Discord Bot"> <img src="brand/app-icons/svg/ma-skills-experience.svg" width="56" alt="Skill & Experience"> <img src="brand/app-icons/svg/ma-team-directory.svg" width="56" alt="Team Member Directory"> <img src="brand/app-icons/svg/ma-password-manager.svg" width="56" alt="Password Manager"> <img src="brand/app-icons/svg/ma-ticket-system.svg" width="56" alt="Ticket System"> <img src="brand/app-icons/svg/ma-website-builder.svg" width="56" alt="Website Builder"> <img src="brand/app-icons/svg/ma-inventory.svg" width="56" alt="Inventory"> <img src="brand/app-icons/svg/ma-3d-print.svg" width="56" alt="3D Print System"> <img src="brand/app-icons/svg/ma-cloudflare-links.svg" width="56" alt="Cloudflare Links"> <img src="brand/app-icons/svg/ma-google-drive.svg" width="56" alt="Google Drive"> <img src="brand/app-icons/svg/ma-finance-ledger.svg" width="56" alt="Finance Ledger"> <img src="brand/app-icons/svg/ma-crm.svg" width="56" alt="CRM"> <img src="brand/app-icons/svg/ma-email.svg" width="56" alt="Email"> <img src="brand/app-icons/svg/ma-notion.svg" width="56" alt="Notion"> <img src="brand/app-icons/svg/ma-online-arcade.svg" width="56" alt="Online Arcade">

Generated with `pnpm screenshots` (from the showcase in this repo). Regenerate and commit
them whenever a component changes.

**Whole page:** [light](docs/screenshots/overview-light.png) · [dark](docs/screenshots/overview-dark.png)

| | Light | Dark |
|---|---|---|
| **Colours**<br>Brand palette, program colours (identity) and status colours (meaning). Codes are read from `tokens.css`. | ![Colours, light](docs/screenshots/colours-light.png) | ![Colours, dark](docs/screenshots/colours-dark.png) |
| **Typography**<br>Blinker 400/600/700, sentence case, tabular figures for numbers. | ![Typography, light](docs/screenshots/typography-light.png) | ![Typography, dark](docs/screenshots/typography-dark.png) |
| **Navigation**<br>Breadcrumbs, menus (`…` when more input follows), sheets for filters. | ![Navigation, light](docs/screenshots/navigation-light.png) | ![Navigation, dark](docs/screenshots/navigation-dark.png) |
| **Buttons and badges**<br>One primary (Blue) action per view; text on Blue is Onyx; outline red for risky actions. | ![Buttons and badges, light](docs/screenshots/buttons-light.png) | ![Buttons and badges, dark](docs/screenshots/buttons-dark.png) |
| **Forms**<br>Visible labels, example placeholders, switches and checkboxes sharing one hit target. | ![Forms, light](docs/screenshots/forms-light.png) | ![Forms, dark](docs/screenshots/forms-dark.png) |
| **Dialogs, toasts, tooltips, popovers, command palette**<br> | ![Dialogs, toasts, tooltips, popovers, command palette, light](docs/screenshots/overlays-light.png) | ![Dialogs, toasts, tooltips, popovers, command palette, dark](docs/screenshots/overlays-dark.png) |
| **MA blocks**<br>Empty state with one next step, sign-in card, official logo and lettermark, alerts. | ![MA blocks, light](docs/screenshots/blocks-light.png) | ![MA blocks, dark](docs/screenshots/blocks-dark.png) |
| **Charts**<br>Series colours from `--chart-*`, darker in light mode for contrast. | ![Charts, light](docs/screenshots/charts-light.png) | ![Charts, dark](docs/screenshots/charts-dark.png) |
| **Layout helpers**<br>Separators and scroll areas. | ![Layout helpers, light](docs/screenshots/layout-light.png) | ![Layout helpers, dark](docs/screenshots/layout-dark.png) |
| **Data**<br>Tables with status badges and tabular numbers; skeletons while loading. | ![Data, light](docs/screenshots/data-light.png) | ![Data, dark](docs/screenshots/data-dark.png) |
| **Sidebar layout**<br>For apps with many sections. | ![Sidebar, light](docs/screenshots/sidebar-light.png) | ![Sidebar, dark](docs/screenshots/sidebar-dark.png) |

**Open states**

| Confirm dialog | Confirm dialog (dark) | Menu |
|---|---|---|
| ![Confirm dialog](docs/screenshots/open-dialog.png) | ![Confirm dialog, dark](docs/screenshots/open-dialog-dark.png) | ![Menu open](docs/screenshots/open-dropdown.png) |
| **Filter sheet** | **Popover + toast** | **Form errors** |
| ![Sheet open](docs/screenshots/open-sheet.png) | ![Popover and toast](docs/screenshots/open-popover-and-toast.png) | ![Form errors](docs/screenshots/form-errors.png) |

**Phone (360 px)**

| Light | Dark | Sidebar |
|---|---|---|
| ![Phone, light](docs/screenshots/phone-light.png) | ![Phone, dark](docs/screenshots/phone-dark.png) | ![Phone sidebar](docs/screenshots/phone-sidebar.png) |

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
| Blocks       | `app-shell`, `ma-logo`, `page-header`, `status-badge`, `empty-state`, `outage-banner`, `sign-in-card`, `program-tag`.                                                                                                                                                                                             |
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
pnpm screenshots    # rebuild and regenerate docs/screenshots/ for the README (fails on sideways scroll at 360 px)
pnpm lint           # biome + brand colour check
```

- Components live in `registry/ma/{ui,blocks,lib,hooks}`; import each other as `@/registry/ma/...`.
- `registry.json`, `COMPONENTS.md` and `src/app/theme-inline.generated.css` are generated by `scripts/build-registry-json.mjs`; CI fails if they're stale.
- Colours live only in `registry/ma/theme/tokens.css`.
- After a visual change, run `pnpm screenshots` and commit `docs/screenshots/`.
- After a change, push it to apps with `node scripts/add.mjs <app> <item> --overwrite` and review the diff there.
