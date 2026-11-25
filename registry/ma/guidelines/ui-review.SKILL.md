---
name: ui-review
description: Review UI you built or changed against the MA UX guidelines, with screenshots (light, dark, phone) and an axe accessibility scan. Use before finishing any change to pages or components, or when asked to review a screen's UX or accessibility.
---

# UI review

Checks UI against `docs/agents/ux.md` and reports findings. Don't fix silently: list
findings first, then fix the ones that are clearly yours to fix.

1. **Scope.** Which pages/components changed? (`git diff --stat`, or what the user named.)
2. **Read** the matching sections of `docs/agents/ux.md` (don't load the whole file if one section covers it).
3. **Look at it running.** With the dev server up (`pnpm dev`), run
   `node scripts/ui-check.mjs <path> [<path> ...]` (default `/`). It saves light, dark and
   360 px screenshots plus an axe report to `.ui-check/` (gitignored) and prints the
   serious/critical axe violations and any console errors. Open the screenshots and look
   at them. Pages behind sign-in: pass `--cookie "<name>=<value>"` from a dev session.
4. **Walk the code** for the rules screenshots can't show: keyboard/focus, form
   behaviour, loading/empty/error states, copy, URL state, destructive-action confirms.
5. **Report** as a list, most serious first:
   `file:line — rule (ux.md §n) — what's wrong — fix`
   Group by: accessibility, broken states, interaction, copy, visual.
6. **Fix and re-check.** After fixing, re-run step 3 and confirm the findings are gone.
   Then review your own fixes once more: "What did I miss or make worse?" — and fix that.

Don't change colours, fonts or component styles to make something "look better": the
brand comes from the theme. If a component itself is wrong, say so; the fix belongs in
MA-App-UI.
