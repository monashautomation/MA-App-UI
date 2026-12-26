# MA UX guidelines

How Monash Automation apps look, read and behave. Installed into each app from
MA-App-UI (`ma-guidelines`); update it there, not in the app. Rules are written so
they can be checked: use them when building UI and with the `ui-review` skill.

Brand and colours: `docs/brand/BRAND.md` in central-platform-argocd. Components:
MA-App-UI `COMPONENTS.md`. When this file and a component disagree, fix the component.

## 1. Pages and layout
- Every page sits in `AppShell`; titles use `PageHeader`. One `<h1>` per page, headings in order.
- **One primary (Blue) button per view.** Other actions: `secondary`, `outline` or `ghost`. Destructive: `danger` (outline red); solid red only on the final confirm.
- Primary nav: 2–5 items, labels always visible. Things most people use every visit go in nav; the rest under "More" or reached from related pages.
- Layout must survive short, typical and very long content: `min-w-0` on flex children, `truncate`/`line-clamp` with the full value in a tooltip or detail view, `break-words` for user text.
- Works from 360 px to ultra-wide with no sideways scrolling. Check 360 px, 768 px, 1280 px.
- Respect safe areas on phones (`env(safe-area-inset-*)`) for fixed bars.
- Never disable zoom. Inputs are ≥ 16 px on phones (iOS zooms smaller ones).

## 2. Interaction and keyboard
- Everything works with a keyboard, following WAI-ARIA Authoring Practices patterns (the Radix-based components already do; don't rebuild them).
- Focus is always visible (`:focus-visible` ring from the theme) and never hidden under sticky headers, bars or dialogs. Never remove an outline without a replacement.
- Touch targets ≥ 44 px on phones, ≥ 24 px anywhere. Label and checkbox/radio share one target.
- Navigation is a link (`<a>`/`<Link>`), so open-in-new-tab and middle-click work. Never `onClick` on a `div` for navigation or actions.
- Gestures (swipe, drag) always have a button alternative.
- Destructive or hard-to-undo actions: `AlertDialog` confirm naming the thing ("Delete 'Prusa MK4 #2'?"), or an Undo toast for quick reversible ones.
- Dialogs and sheets trap focus, close on Esc, return focus to the trigger, and stop background scroll (`overscroll-behavior: contain`).
- State that a person would want to share or come back to (filters, tabs, search, page number, open item) lives in the URL.

## 3. Forms
- Every input has a visible `<Label>`; placeholders show an example ("e.g. Prusa MK4 nozzle"), never the label.
- Correct `type`, `inputMode` and `autoComplete`; `spellCheck={false}` on codes, emails, usernames.
- Don't disable submit before the person tries. On submit, validate, show errors **next to the field** saying how to fix them, and move focus to the first error.
- While sending: keep the button label, add a spinner, disable it to stop double submits. Server re-validates everything (client validation is for convenience only).
- Never block paste. Trim values before saving.
- Enter submits single-field forms; Ctrl/⌘+Enter submits from a textarea.
- Warn before leaving a page with unsaved changes.
- Long forms: group with headings; ask only for what's needed (data minimisation is a privacy rule too).

## 4. States and feedback
Design every list and page for **loading, empty, error, partial and full** before calling it done.
- Loading: `Skeleton` shaped like the final content; show after ~200 ms, keep ≥ 400 ms once shown so it doesn't flash.
- Empty: `EmptyState` with one clear next step. No dead ends.
- Error: say what happened and what to do, in plain words; offer retry. Never show stack traces or raw server messages.
- Success: every save, create, delete, remove, approve, upload or reorder ends in `toast.success(…)` (`import { toast } from "sonner"`) once the server has confirmed it, never before. One `<Toaster position="bottom-right" mobileOffset={{ bottom: 88 }} />` in the root layout shows them (the offset keeps them above the bottom menu on phones; leave it out only in apps without one). Same wording in every app:
  - Short, past tense, sentence case, no full stop, naming the thing: "Details saved", "Role added", "Photo updated"; plain "Saved" when there's no short name.
  - Fields that save by themselves say "Saved" too, with a fixed `id` so repeats don't stack: `toast.success("Saved", { id: "saved" })`.
  - Saved but something else failed: `toast.warning` with the reason. Failed: `toast.error` in plain words, unless the error already shows next to the action. A save never fails silently: catch a dropped connection too.
  - If the action moves to another page, the toast still shows there. Don't put the message in the URL.
  - Don't add an inline "Saved" as well. Do keep inline results people need to read or copy (a new key, skipped rows, a link).
  - No toast for filters, search, tabs, theme, sign-in or copy buttons that already say "Copied".
- Async messages use `aria-live="polite"` (toasts do). Never move focus to a toast.
- Optimistic updates are fine for low-risk actions; roll back and explain on failure.
- Status uses `StatusBadge` and always has a text label, never colour alone.

## 5. Writing
- Australian English (the Australian Government Style Manual is our reference), plain and short, active voice, second person ("You've borrowed 3 items"). Aim for text a Year 7 reader can follow; explain jargon.
- Sentence case for headings, buttons and labels ("Request consumables", not "Request Consumables").
- Buttons say what happens: verb + thing ("Approve order", "Return item"), not "OK", "Submit", "Continue".
- Use "…" for actions that need more input ("Rename…") and for progress ("Saving…").
- Numbers: numerals, `tabular-nums` in tables, dates and money via `Intl` with `en-AU` (e.g. 25 Nov 2026, $1,240.50). Never hand-format.
- Don't put the only copy of information in a tooltip or placeholder.
- Name things the way members do (check existing apps), consistently across the app.

## 6. Accessibility: WCAG 2.2 Level AA

**Why this level.** Under the *Disability Discrimination Act 1992* (Cth), digital services
must not discriminate against people with disability. The Australian Human Rights
Commission's 2025 guidelines on equal access to digital goods and services recommend
**WCAG 2.2 Level AA** as the minimum; Victorian Government services have required it since
January 2025, and Australian Government digital standards point to the latest WCAG.
Monash's digital accessibility team works to WCAG 2.1 AA, which 2.2 AA includes. Formal
ICT procurement uses AS EN 301 549 (which references WCAG). So every MA app targets
**WCAG 2.2 AA**, and the components are built to it.

Core rules:
- Native elements first (`button`, `a`, `label`, `table`), ARIA only to fill gaps.
- Every control has an accessible name: icon-only buttons get `aria-label`; decorative icons `aria-hidden`.
- Text contrast ≥ 4.5:1 (3:1 for large text, icons and control borders). The theme tokens meet this, so don't invent colours. Text on Blue is Onyx.
- Information isn't carried by colour alone (status badges have text; errors have words).
- Images: meaningful `alt`, or `alt=""` if decorative; set `width`/`height`.
- Content reflows at 320 px wide and 200% zoom without losing anything.
- Honour `prefers-reduced-motion`; nothing flashes more than 3 times a second.
- Page `<title>` says where you are ("Loans · Inventory"); `lang="en-AU"` on `<html>`.

New in WCAG 2.2, and easy to miss:
- **Focus not obscured (2.4.11):** a focused element is never hidden behind sticky headers, bottom bars, cookie banners or toasts. Use `scroll-padding-top`/`scroll-margin` with sticky bars.
- **Target size (2.5.8):** targets ≥ 24 × 24 px (we use 44 px on phones).
- **Dragging movements (2.5.7):** anything done by dragging (reorder, sliders, maps) also has a click/keyboard way.
- **Consistent help (3.2.6):** help and "Report a problem" sit in the same place on every page (AppShell `helpHref`, top right).
- **Redundant entry (3.3.7):** don't ask for the same information twice in a process; pre-fill from what we know (Authentik profile, earlier steps).
- **Accessible authentication (3.3.8):** no puzzles or memory tests to sign in; sign-in goes through Authentik and allows password managers and paste.

Check: keyboard only, screen reader spot-check (VoiceOver/NVDA) on new flows, and axe
(`node scripts/ui-check.mjs`) with no serious or critical issues. Automated tools catch
only part of WCAG; the keyboard and reading checks are not optional.

## 7. Motion and performance
- Animate only `transform` and `opacity`, 150–250 ms, never `transition: all`. Motion explains a change; it isn't decoration.
- Lists over ~50 rows: paginate or virtualise. Images: explicit size, lazy below the fold.
- No layout reads during render; heavy work off the main thread or on the server.
- Mutations should feel instant (< 500 ms) or show progress.

## 8. Dark mode and theming
- Use theme tokens only (`bg-card`, `text-muted-foreground`, `border-border` …). The brand lint fails on raw colours.
- Check every screen in light and dark. The theme follows the OS; `class="dark"`/`"light"` on `<html>` forces one.

## 9. Before you call UI done
1. Light, dark, 360 px and 1280 px screenshots look right; no sideways scroll.
2. Keyboard-only run-through works; focus visible throughout.
3. Loading, empty and error states exist and read well.
4. axe shows no serious or critical issues, and the WCAG 2.2 items in §6 hold (focus not hidden, targets, drag alternatives).
5. `pnpm lint` (includes brand colours) passes.

---
Portions adapted from Vercel's Web Interface Guidelines (MIT); see THIRD_PARTY_NOTICES.md.
