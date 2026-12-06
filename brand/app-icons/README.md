# App icons

One icon per Monash Automation app, in one style, so the Authentik library, favicons and
the app switcher read as one suite. Designed with Claude Design from the MA lettermark.

**Use:** Authentik → Applications → *app* → Icon: upload `svg/ma-<id>.svg` (dark tile).
Apps also use it as their favicon (`src/app/icon.svg` in Next.js).

## The set

| | Icon | File | App(s) | Idea |
|---|---|---|---|---|
| <img src="svg/ma-discord-bot.svg" width="48" alt=""> | Discord Bot | `ma-discord-bot` | Tamarin (replaces discordbot) | Bot head with speech tail |
| <img src="svg/ma-skills-experience.svg" width="48" alt=""> | Skill & Experience | `ma-skills-experience` | skill-tracker | Stepped level-up stairs |
| <img src="svg/ma-team-directory.svg" width="48" alt=""> | Team Member Directory | `ma-team-directory` | directory-service | Two staggered members |
| <img src="svg/ma-password-manager.svg" width="48" alt=""> | Password Manager | `ma-password-manager` | Vaultwarden | Padlock with keyhole |
| <img src="svg/ma-ticket-system.svg" width="48" alt=""> | Ticket System | `ma-ticket-system` | ticketing-system | Notched ticket with tear-off stub |
| <img src="svg/ma-website-builder.svg" width="48" alt=""> | Website Builder | `ma-website-builder` | Instatic | Browser frame with layout blocks |
| <img src="svg/ma-inventory.svg" width="48" alt=""> | Inventory | `ma-inventory` | inventory-system | Stacked stock boxes |
| <img src="svg/ma-3d-print.svg" width="48" alt=""> | 3D Print System | `ma-3d-print` | Bambuddy | Gantry, nozzle and printed part |
| <img src="svg/ma-cloudflare-links.svg" width="48" alt=""> | Cloudflare Links | `ma-cloudflare-links` | cloudflare-linker | Interlocked chain links |
| <img src="svg/ma-google-drive.svg" width="48" alt=""> | Google Drive | `ma-google-drive` | Google Drive (external) | Shared folder with raised tab |
| <img src="svg/ma-finance-ledger.svg" width="48" alt=""> | Finance Ledger | `ma-finance-ledger` | Ledger | Ledger book with rising entries |
| <img src="svg/ma-crm.svg" width="48" alt=""> | CRM | `ma-crm` | Frappe CRM | Partnership briefcase with funding clasp |
| <img src="svg/ma-email.svg" width="48" alt=""> | Email | `ma-email` | Email (role mailboxes) | Envelope with stepped flap |
| <img src="svg/ma-notion.svg" width="48" alt=""> | Notion | `ma-notion` | Notion (external) | Notion N cut into an offset page |
| <img src="svg/ma-online-arcade.svg" width="48" alt=""> | Online Arcade | `ma-online-arcade` | MA-RCADE | Gamepad with D-pad and button diamond |
| <img src="svg/ma-macs.svg" width="48" alt=""> | Lab VMs | `ma-macs` | macs | Processor chip with pins; the core is the accent |
| <img src="svg/ma-global-auth.svg" width="48" alt=""> | Global Auth | `ma-global-auth` | Authentik | One key for every app; the key ring's hole is the accent |

Not drawn yet: NetBird, status page, Grafana/monitoring, Argo CD.
Draw them with the rules below before they go in the Authentik library.

Tiles: `svg/` dark (default), `svg/light/`, `svg/blue/`.

## Style rules

**Grid and geometry (from the lettermark)**
- The lettermark is square blocks on a grid with small rounded corners. Icons use the same
  language: every shape is built from square cells, edges are horizontal or vertical only,
  steps instead of diagonals or curves.
- Glyph grid: **8 × 8 cells** (up to 10 wide when the object needs it, e.g. the gamepad).
  Cells are 14.5 units on a 160 × 160 canvas, so the glyph is at most 116 units (~72 %),
  centred, leaving clear space all round.
- **Every outer corner is rounded 3 units, inner corners too**, traced as one outline per
  region (no visible seams between cells).
- **Tile:** 160 × 160, corner radius 36 (~22.5 %). Never put a border or shadow on it.

**Colour (brand guidebook)**
- Two colours on the tile, no more: **main** for the object, **accent** for the one detail
  that says what the app does (the keyhole, the funding clasp, the rising entry).
- Accent covers roughly a quarter of the glyph or less. If everything is accent, nothing is.

| Tile | Background | Main | Accent | Use |
|---|---|---|---|---|
| Dark (default) | Onyx `#231F20` | Platinum `#F5F5F7` | Automation Blue `#1393FF` | Authentik, favicons, everywhere unless there's a reason |
| Light | Platinum `#F5F5F7` | Onyx `#231F20` | Automation Blue `#1393FF` | Print, light documents |
| Blue | Automation Blue `#1393FF` | White `#FFFFFF` | Onyx `#231F20` | Hero/marketing only |

- Program colours (Robotics, Manufacturing, Sustainability, Medtech) are identity: don't
  use them as accents unless the app belongs to that program.
- No gradients, outlines, text or the full logo inside an icon. The lettermark stays the
  club's mark; app icons are siblings of it, not variations.

**Drawing a good glyph**
- One recognisable object, seen front-on, plus one accent detail. Name it by what the app
  *does* for a member ("ticket", "padlock"), not by its technology.
- Check it at 24 px (favicon) and 64 px (library): if a detail disappears at 24 px, make it
  a whole cell or remove it. Keep at least one empty cell between separate parts.
- Avoid shapes that already mean something else in the set (two boxes = inventory).
- External services (Notion, Google Drive) get an MA-style glyph, never their own logo.

**Accessibility:** icons are decoration next to the app's name. Wherever one appears, the
name is shown as text too (Authentik does this). The SVGs carry `role="img"` and an
`aria-label` for when they're used alone.

## Adding or changing an icon
1. Add an entry to `glyphs.json`: `id` (kebab-case, becomes `ma-<id>.svg`), `name`, `note`,
   and `grid` rows using `#` main, `+` accent, `.` empty.
2. `pnpm icons:build` (writes all three tiles). Open the SVG at 24 px and 64 px.
3. Add a row to the table above, commit the JSON and the SVGs. `pnpm lint` fails if the
   SVGs don't match the JSON.

## Favicon

`brand/favicon.svg` is the favicon for every MA app and Authentik: the lettermark with white
ink and the blue block. Copy it into the app (`public/favicon.svg`, or `src/app/icon.svg` in
Next.js apps) rather than drawing a new one, so every tab looks the same.
