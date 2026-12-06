import { LayoutGrid, LifeBuoy } from "lucide-react";
import type { ReactNode } from "react";
import { MaLogo } from "./ma-logo";
import { cn } from "./utils";

export type AppNavItem = { label: string; href: string; icon?: ReactNode; active?: boolean };

/**
 * Shared Monash Automation app frame: logo, app name, primary nav, a way to every other app
 * (`apps`, usually an <AppSwitcher>, else an "All apps" link to the dashboard's Apps page),
 * and a slot for the user menu. On phones the
 * nav moves to a bottom bar (the inventory pattern), labels always visible.
 * Works in server components; pass client widgets (sign-out) via `user`.
 */
export function AppShell({
  appName,
  appHref = "/",
  libraryUrl = "https://dash.monashautomation.com/apps",
  apps,
  helpHref,
  nav = [],
  user,
  banner,
  children,
}: {
  appName: string;
  appHref?: string;
  /** Where "All apps" goes when there's no `apps` switcher: the Automation Dashboard's Apps page. */
  libraryUrl?: string;
  /** The app switcher, e.g. <AppSwitcher groups={…} />. Replaces the plain "All apps" link. */
  apps?: ReactNode;
  /** Help / "Report a problem" (e.g. a Tickets link). Same place on every page: WCAG 2.2 3.2.6. */
  helpHref?: string;
  nav?: AppNavItem[];
  user?: ReactNode;
  /** e.g. <OutageBanner />, shown above the header */
  banner?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      {banner}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4">
          <a href={appHref} className="flex min-w-0 items-center gap-3 text-foreground no-underline">
            <MaLogo title="" className="h-7 w-auto shrink-0" />
            {/* Long names truncate on phones instead of pushing the header sideways. */}
            <span className="min-w-0 truncate border-l border-border pl-3 text-lg font-semibold">
              {appName}
            </span>
          </a>
          {nav.length > 0 ? (
            <nav aria-label="Main" className="ml-4 hidden items-center gap-1 md:flex">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-foreground no-underline hover:bg-accent",
                    item.active && "bg-accent",
                  )}
                >
                  {item.icon}
                  {item.label}
                </a>
              ))}
            </nav>
          ) : null}
          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
            {helpHref ? (
              <a
                href={helpHref}
                className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 text-sm text-foreground no-underline hover:bg-accent sm:px-3"
              >
                <LifeBuoy className="size-4" aria-hidden />
                <span className="hidden sm:inline">Help</span>
                <span className="sr-only sm:hidden">Help</span>
              </a>
            ) : null}
            {apps ?? (
              <a
                href={libraryUrl}
                className="inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 text-sm text-foreground no-underline hover:bg-accent sm:px-3"
              >
                <LayoutGrid className="size-4" aria-hidden />
                <span className="hidden sm:inline">All apps</span>
                <span className="sr-only sm:hidden">All apps</span>
              </a>
            )}
            {user}
          </div>
        </div>
      </header>
      <main className={cn("mx-auto max-w-7xl px-4 py-8", nav.length > 0 && "pb-24 md:pb-8")}>{children}</main>
      {nav.length > 0 ? (
        <nav
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-card md:hidden"
        >
          {nav.slice(0, 5).map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground no-underline",
                item.active && "font-semibold text-foreground",
              )}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  );
}
