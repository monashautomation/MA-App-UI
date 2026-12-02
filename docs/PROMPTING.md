# Prompting agents to build MA apps

How to ask an AI coding agent (Claude Code, Codex, Cursor, Copilot, …) to build or change
a Monash Automation app with **MA-App-Template** and **MA-App-UI**, and get something
secure, accessible and on-brand on the first or second try.

Short version: **the agent already knows the rules. Your prompt tells it what to build, for
whom, and who may see or change what.** Then make it check its own work, including a
security review (§5).

## 1. What the agent already reads

Don't repeat these in prompts; it wastes tokens and the copy goes stale. Point at them if a
tool doesn't load them by itself.

| File (in an app) | What it holds |
|---|---|
| `AGENTS.md` (`CLAUDE.md` imports it) | Commands, hard security and UX rules, how to work, what never to touch |
| `docs/agents/security.md` | Auth (`withAuth`, `requireUser`), ownership checks, input validation, secrets, LLM features |
| `docs/agents/ux.md` | Layout, states, forms, writing, WCAG 2.2 AA, the "done" checklist |
| `src/components/` + MA-App-UI `COMPONENTS.md` | Every component and what it exports |
| `.claude/skills/` | `new-feature`, `security-check`, `ui-review` step-by-step workflows |

Tools that don't read `AGENTS.md` automatically: start the session with
*"Read AGENTS.md and follow it for this whole session."*

## 2. The recipe

A good prompt answers seven questions. Skip ones that don't apply; never skip **4**.

1. **Goal**: one sentence, from the member's point of view. "Members can book a 3D printer slot."
2. **Users**: who uses it, on what (phone in the lab, laptop at a desk).
3. **Data**: the things and their fields. Say which fields are personal.
4. **Access**: who may *see*, *create*, *change*, *delete* each thing. Owner only? Any member? Admins (which Authentik group)? Another service? If you don't know, say so and ask the agent to stop and ask rather than guess.
5. **Screens and flows**: pages, what each shows, the main action on each, what happens after.
6. **Constraints**: integrations (directory, tickets, Discord via discordbot), limits, things not to change.
7. **Done means**: tests that must exist, screens to check, what to report back.

Plain, specific language beats emphasis. "Only the booking's owner or an admin can cancel it"
works; "MAKE SURE IT IS SECURE!!!" doesn't. Don't give the agent a persona ("you are a
senior security engineer"); research shows it doesn't help and the rules already cover it.

## 3. Copyable template

```text
Build <feature> in this app.

Goal: <one sentence, member's point of view>
Users: <who, on what device>

Data:
- <Thing>: <field> (<type>), <field>, … Personal fields: <list or none>

Access:
- See: <who>
- Create: <who>
- Change / delete: <owner | admins in <group> | …>
- Other people's records return 404. If anything here is unclear, ask me before coding.

Screens:
- <path>: <what it shows>, primary action "<verb + noun>", <what happens after>
- Loading, empty and error states on every list.

Constraints: <integrations, limits, files not to touch>

Done when:
- Route tests: signed out 401, wrong role 403, someone else's row 404, bad input 400, success.
- `pnpm lint && pnpm typecheck && pnpm test && pnpm build` pass.
- `ui-review` skill run on each new page (light, dark, 360 px, axe clean).
- You tell me what changed, how you checked it, and what you couldn't check.

Work in small steps: first list the files you'll change and any questions, then wait.
```

The last line matters for anything bigger than a small fix: reviewing a plan costs far
fewer tokens than reviewing (and undoing) a wrong build.

## 4. Ready prompts

### New app (from MA-App-Template)
```text
This repo was just created from MA-App-Template. Rename it to <app name>
(package.json, AGENTS.md title, AppShell appName, README purpose line, deploy/ values).
Then plan <feature> using the template in docs/PROMPTING.md (MA-App-UI) — I've filled it in below.
Delete the Notes example once the first real feature has its own tests.
<filled-in template>
```

### List page
```text
Add a page at /<path> listing <things> the signed-in member <owns | can see>.
Columns: <…>. Sort by <…>, newest first. Search by <…>.
Use PageHeader, Table, StatusBadge for <status field>, Skeleton while loading,
EmptyState "<text>" with action "<verb>". Phones: show each row as a Card (no sideways page scroll).
Follow the new-feature skill.
```

### Form
```text
Add a form to <create | edit> a <thing> at /<path>.
Fields: <label> (required, <rules>), <label> (optional), …
Use Form/FormField (visible FormLabel, FormMessage next to the field) for every field; validate with the same zod schema on client and server.
Primary button "<verb + noun>". On success go to <where> and toast "<message>".
Don't ask for anything we already know (name, email come from the session).
```

### Dashboard / home
```text
Make /<path> the app home. Show: <what the member needs first, in order>.
Cards with counts that link to the filtered list. No charts unless a trend matters;
if it does, use Chart with a text summary or table of the same numbers. One primary action: "<verb>".
```

### Admin screen
```text
Add an admin-only page at /admin/<path> for <task>.
Access: users in ADMIN_GROUPS only, checked in every route with withAuth({ role: "admin" }).
Destructive actions use AlertDialog naming the thing and the consequence.
Log who did what with logger (user id only). Add the 401/403/404/400/success tests.
```

### New or changed component (in MA-App-UI)
```text
In MA-App-UI, follow the build-component skill to add <component>: <what it does, where it's used>.
It must work with keyboard only (WAI-ARIA APG pattern: <pattern>), in light/dark, at 360 px,
and with long text. Add it to the showcase, run pnpm generate and pnpm screenshots.
```

### UI review of existing work
```text
Run the ui-review skill on <pages>. Fix everything that fails docs/agents/ux.md,
then list anything you chose not to fix and why.
```

### Accessibility audit
```text
Check <pages> against WCAG 2.2 AA as described in docs/agents/ux.md §6.
Use the keyboard only for every flow, run scripts/ui-check.mjs, and test 200% zoom and 320 px.
Report each issue as: page, criterion number, what fails, fix. Then fix them.
```

### Bring an existing app onto the UI system
```text
This app predates MA-App-UI. Add the @monashautomation/ui dependency and import
@monashautomation/ui/theme.css in the global stylesheet first (MA-App-UI README,
"Use it in an app"), and add `ma-brand-lint src` to the lint script.
Then move one page at a time onto AppShell and the components in COMPONENTS.md,
keeping behaviour the same. Stop after the first page so I can check it.
Don't change auth or data code in this task.
```

## 5. Security

The template's rules (`AGENTS.md`, `docs/agents/security.md`, the `security-check` skill)
cover the code patterns. Your prompt has to supply what the agent can't know.

**Put these in the prompt**
- **Access, per action**: who may see, create, change, delete. "Members see their own;
  admins (`ADMIN_GROUPS`) see all" is enough. Unknown? Say "ask me".
- **Personal data**: which fields are personal (names, emails, student IDs, WWC numbers,
  phone numbers) and who needs to see them. Default: only the owner and admins.
- **What happens on leaving**: a member removed from the club or an admin demoted must lose
  access straight away (roles come from Authentik groups each request, never a stored flag).
- **Other systems**: which service calls this app or is called by it. Each caller gets its
  own key; nothing reaches Discord except through discordbot.
- **AI features**: what the model may do, and that it can never do more than the person
  asking could. User text and fetched pages are untrusted input.
- **Uploads and links**: file types and sizes allowed; any URL fetched on a user's behalf.

**Never put in a prompt**: secrets, tokens, `.env` contents, real member data, production
URLs with credentials. Use made-up examples. If a tool asks for a key, add it to OpenBao
through Systems & Infra instead.

**Deeper review with Cloudflare's security-audit skill**

MA uses Cloudflare's [security-audit skill](https://github.com/cloudflare/security-audit-skill)
(reviewed and pinned at `c1c8a8c`; install steps in the template's `docs/agents/security.md`,
"Deeper review"). Install it once for your user, not into an app repo.

- **Focused review** (cheap): for any change to auth, roles, ownership, personal data,
  uploads, outbound requests, webhooks, service keys or AI tools.
- **Full audit** (expensive, many sub-agents): before an app's first production deploy,
  after a big auth or data-model change, or when Systems & Infra asks.
- The template tells agents to use the skill when it's installed and, when it isn't, to
  **ask you to install it** rather than download it themselves. If an agent says the review
  didn't run, install it and ask again.
- Reports stay outside the repo (`~/security-audit-skill/<repo>/run-<N>`). Never commit
  them or paste exploit detail into issues or PRs, especially in public repos; send findings
  to the maintainers.

```text
Use the security-audit skill in guidance mode to review this change only
(not the full audit): <branch, files or "the current diff">.
Focus on access control, identity (Authentik sub, never email), personal data in responses
and logs, and <anything specific>. For each finding give file:line, who could exploit it,
and the smallest fix. Then fix them and re-run security-check.
```

```text
Run a full security audit of this repo with the security-audit skill, <quick|standard> profile.
Write output to ~/security-audit-skill/<repo>/ (outside the repo); don't commit anything.
Don't execute app code unless it can be sandboxed. When done, summarise confirmed findings
by severity with the fix for each, and list what needs validation.
```

## 6. After the first answer: make it critique itself

One or two review rounds catch most problems. Ask, in a fresh message:

- *"What is wrong or risky in your diff? Check every route for withAuth and an ownership filter. Fix what you find."*
- *"Run the security-check skill on this change, then a focused security-audit review."*
- *"Run the ui-review skill. Show me the phone screenshot."*
- *"Which states did you not build (loading, empty, error, no permission)? Add them."*
- *"Where could someone else's data leak — in a response, a log, an error message, an LLM prompt?"*

Stop after two rounds with no new findings; more rounds mostly reword.

## 7. Good vs bad

| Bad | Better | Why |
|---|---|---|
| "Make a booking system" | The template in §3, filled in | Access rules and states are what agents guess wrong |
| "Make it look nice and modern" | "Use AppShell, Table, StatusBadge and EmptyState; follow ux.md" | "Nice" invites new colours, fonts and one-off components |
| "Add a delete button" | "Owners and admins can delete; AlertDialog names the item; others get 404" | Says who, and how risky actions are confirmed |
| "Use whatever library you need" | "Use what's installed. Ask before adding a dependency" | Agents invent package names attackers register (slopsquatting) |
| "Fix the tests" | "Find why <test> fails and fix the code, not the test" | Otherwise tests get weakened to pass |
| Pasting all of ux.md into the prompt | "Follow docs/agents/ux.md" | Costs tokens every turn and drifts from the real file |

## 8. Watch for these in agent output

- A route or server action with no `withAuth`, or a query with no `ownerId` filter.
- Users matched by email, or a role stored in a table the user can edit.
- Hex colours, raw Tailwind palette classes (`bg-blue-500`), new fonts, or a hand-built component that already exists in `src/components/`.
- White text on Blue (fails contrast; use Onyx).
- Lists with no empty or error state; forms with placeholder-only labels; icon-only buttons with no label.
- New dependencies, edits to `AGENTS.md`, `.github/`, `Dockerfile`, `deploy/` or existing migrations you didn't ask for.
- Tests skipped, deleted or loosened; `// TODO: add auth`.
- Secrets or `.env` contents in code, logs or the chat.
- "The security-audit skill isn't installed" buried in a summary: install it and ask for the review.
- Personal data (emails, student IDs) in API responses, logs, error messages or LLM prompts.

## 9. Keep token use down

- One feature per session; start a new session for unrelated work.
- Ask for a plan first on anything bigger than one file.
- Point at files and skills instead of pasting them.
- Give exact paths and names ("`src/app/loans/page.tsx`") so the agent doesn't search.
- Paste only the failing part of an error or log.
- Use a smaller/faster model for renames, copy changes and screenshots; the bigger one for auth, data and design.
