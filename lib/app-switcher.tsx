"use client";

import { ChevronRight, LayoutGrid } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { cn } from "./utils";

export type AppSwitcherApp = {
  name: string;
  url: string;
  /** One line under the name, e.g. "Borrow, return, consumables". */
  hint?: string | null;
  /** Image URL for the app icon; the first letter is shown without one. */
  icon?: string | null;
  /** True for the app you're in. */
  current?: boolean;
  /** Shown as "Down" when a status checker says so. */
  down?: boolean;
};

/** One of Authentik's sections ("Automation Services", "Operations", …). */
export type AppSwitcherGroup = { label: string; apps: AppSwitcherApp[]; collapsible?: boolean };

const OPEN_KEY = "ma:app-switcher:open";

function readOpen(): string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(OPEN_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeOpen(sections: string[]) {
  try {
    window.localStorage.setItem(OPEN_KEY, JSON.stringify(sections));
  } catch {
    // Private windows can refuse storage; the section just starts folded next time.
  }
}

function Icon({ app }: { app: AppSwitcherApp }) {
  // Icon links (e.g. Authentik's) can be expired or unreachable: show the letter instead.
  const [broken, setBroken] = useState(false);
  if (!app.icon || broken) {
    return (
      <span
        aria-hidden
        className="grid size-8 shrink-0 place-items-center rounded-lg bg-secondary text-sm font-bold text-secondary-foreground"
      >
        {app.name.slice(0, 1).toUpperCase()}
      </span>
    );
  }
  return (
    <img
      src={app.icon}
      alt=""
      width={32}
      height={32}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setBroken(true)}
      className="size-8 shrink-0 rounded-lg bg-secondary object-cover"
    />
  );
}

/**
 * Switch to another Monash Automation app from any app's header. Shows only the apps the
 * person can open (the app passes Authentik's list), in Authentik's own sections, with
 * search. Less-used sections can start folded and remember being opened. Without a list
 * (`groups` null, e.g. Authentik didn't answer) it falls back to the "All apps" page.
 * Presentational: the app fetches the list and passes it in.
 */
export function AppSwitcher({
  groups,
  allAppsUrl = "https://dash.monashautomation.com/apps",
  className,
}: {
  groups: AppSwitcherGroup[] | null;
  allAppsUrl?: string;
  className?: string;
}) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string[]>([]);
  useEffect(() => setOpen(readOpen()), []);

  const trigger =
    "inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 text-sm text-foreground no-underline hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3";

  if (!groups || groups.length === 0) {
    return (
      <a href={allAppsUrl} className={cn(trigger, className)}>
        <LayoutGrid className="size-4" aria-hidden />
        <span className="hidden sm:inline">All apps</span>
        <span className="sr-only sm:hidden">All apps</span>
      </a>
    );
  }

  const q = query.trim().toLowerCase();
  const shown = groups
    .map((g) => ({
      ...g,
      apps: g.apps.filter((a) => !q || `${a.name} ${a.hint ?? ""}`.toLowerCase().includes(q)),
    }))
    .filter((g) => g.apps.length > 0);
  const toggle = (label: string) => {
    const next = open.includes(label) ? open.filter((l) => l !== label) : [...open, label];
    setOpen(next);
    writeOpen(next);
  };

  return (
    <Popover onOpenChange={(o) => !o && setQuery("")}>
      <PopoverTrigger className={cn(trigger, className)}>
        <LayoutGrid className="size-4" aria-hidden />
        <span className="hidden sm:inline">Apps</span>
        <span className="sr-only sm:hidden">Switch app</span>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="flex max-h-[min(70dvh,40rem)] w-[min(22rem,calc(100vw-2rem))] flex-col gap-3 overflow-y-auto bg-card p-3"
      >
        <label htmlFor={`${id}-q`} className="sr-only">
          Find an app
        </label>
        <input
          id={`${id}-q`}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find an app"
          className="h-11 rounded-lg border border-input bg-background px-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {shown.length === 0 ? (
          <p role="status" className="px-1 text-sm text-muted-foreground">
            No apps match “{query}”.
          </p>
        ) : null}
        {shown.map((g) => {
          // Searching opens everything, so a match is never hidden in a folded section.
          const expanded = !g.collapsible || Boolean(q) || open.includes(g.label);
          const listId = `${id}-${g.label.replace(/\W+/g, "-")}`;
          return (
            <section key={g.label} aria-label={g.label} className="flex flex-col gap-0.5">
              {g.collapsible ? (
                <button
                  type="button"
                  onClick={() => toggle(g.label)}
                  aria-expanded={expanded}
                  aria-controls={listId}
                  className="flex min-h-10 items-center gap-1 rounded-lg px-1 text-left text-sm font-semibold text-muted-foreground hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <ChevronRight
                    aria-hidden
                    className={cn("size-4 transition-transform", expanded && "rotate-90")}
                  />
                  {g.label}
                  <span className="ml-auto font-normal">{g.apps.length}</span>
                </button>
              ) : (
                <h2 className="px-1 py-1 text-sm font-semibold text-muted-foreground">{g.label}</h2>
              )}
              {expanded ? (
                <ul id={listId} className="flex flex-col">
                  {g.apps.map((a) => (
                    <li key={a.url}>
                      <a
                        href={a.url}
                        aria-current={a.current ? "page" : undefined}
                        className={cn(
                          "flex min-h-12 items-center gap-3 rounded-lg px-1.5 py-1 text-foreground no-underline hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          a.current && "bg-secondary",
                        )}
                      >
                        <Icon app={a} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium leading-tight">{a.name}</span>
                          {a.hint ? (
                            <span className="block truncate text-sm text-muted-foreground">{a.hint}</span>
                          ) : null}
                        </span>
                        {a.down ? <span className="text-xs font-semibold text-danger">Down</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          );
        })}
        <a
          href={allAppsUrl}
          className="border-t border-border px-1 pt-3 text-sm font-semibold no-underline hover:underline"
        >
          All apps and your dashboard<span aria-hidden> ↗</span>
        </a>
      </PopoverContent>
    </Popover>
  );
}
