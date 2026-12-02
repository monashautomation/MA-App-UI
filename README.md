# MA App UI

`@monashautomation/ui`: Monash Automation's shared theme and components. It is the
framework for how MA apps look. Apps depend on it as a package, so there is one
copy of every component and a design change reaches an app by bumping a version.

- What exists: [`COMPONENTS.md`](COMPONENTS.md) (generated)
- How to prompt an AI agent to build with this: [`docs/PROMPTING.md`](docs/PROMPTING.md)
- App icons for Authentik and favicons, and the icon style: [`brand/app-icons/`](brand/app-icons/README.md)
- See it: `pnpm install && pnpm dev`, then http://localhost:3000 (light/dark, phone widths)

## Design choices

Everything here follows the Brand Identity Guidebook v1.0 (central-platform-argocd
`docs/brand/BRAND.md`) plus web rules for apps. The full UX rules are in
[`guidelines/ux.md`](guidelines/ux.md).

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
| **Sections, choices and usage**<br>Section nav, stat tiles, section cards with copy fields and meters, choice cards. | ![Sections, light](docs/screenshots/sections-light.png) | ![Sections, dark](docs/screenshots/sections-dark.png) |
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
pnpm screenshots    # rebuild and regenerate docs/screenshots/ for the README (fails on sideways scroll at 360 px)
pnpm icons:build     # regenerate brand/app-icons/svg from glyphs.json
pnpm lint           # biome + brand colour check
pnpm typecheck && pnpm build
```

- Everything apps get is in `lib/`: one file per component, flat, importing each
  other relatively (`./button`). The showcase in `src/` is not published.
- Colours live only in `lib/tokens.css`. `lib/theme-inline.css` and
  `COMPONENTS.md` are generated; CI fails if they're stale.
- After a visual change, run `pnpm screenshots` and commit `docs/screenshots/`.
- The UX rules agents follow are in `guidelines/` and ship with the package
  (`node_modules/@monashautomation/ui/guidelines/ux.md` in an app).
- Components are presentational: no fetching, no auth, no framework imports
  (plain `<a>`, not a router link), so they work in any React app.

## Releasing

Bump `version` in `package.json`, merge, then tag `vX.Y.Z`. The release workflow
publishes to GitHub Packages. Apps pick it up by bumping their dependency.
Treat a visual change that could surprise an app as a minor version, a removed
or renamed export as a major one.
