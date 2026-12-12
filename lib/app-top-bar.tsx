import { LayoutGrid, LifeBuoy } from "lucide-react";
import type { ReactNode } from "react";
import { MaLettermark, MaLogo } from "./ma-logo";
import { cn } from "./utils";

export type AppNavItem = {
  label: string;
  href: string;
  icon?: ReactNode;
  active?: boolean;
  /** e.g. a count, shown on the phone tab bar. */
  badge?: ReactNode;
};

/**
 * The top bar every Monash Automation app has, in the same place with the same contents:
 *
 *   [logo | app name]  [top-level links, small apps only]  ……  [Help] [Apps] [account]
 *
 * The Monash Automation logo goes to the Automation Dashboard (the front door every app shares);
 * the app name goes to this app's own home page.
 *
 * Used by `AppShell` (apps without a side menu) and `AppSidebarLayout` (apps with one), so the
 * logo, app name, app switcher and account never move between apps. Works in server components.
 */
export function AppTopBar({
  appName,
  appHref = "/",
  appMenu,
  nav = [],
  helpHref,
  homeUrl = "https://dash.monashautomation.com",
  libraryUrl = "https://dash.monashautomation.com/apps",
  apps,
  user,
}: {
  appName: string;
  appHref?: string;
  /** Replaces the app name with a switcher between parts of the app (Inventory ↔ Printing). */
  appMenu?: ReactNode;
  /** Top-level links, shown here on desktop. Leave empty when a side menu does the job. */
  nav?: AppNavItem[];
  /** Help / "Report a problem". Same place on every page: WCAG 2.2 3.2.6. */
  helpHref?: string;
  /** Where the Monash Automation logo goes: the Automation Dashboard. */
  homeUrl?: string;
  /** Where "All apps" goes when there's no `apps` switcher: the Automation Dashboard's Apps page. */
  libraryUrl?: string;
  /** The app switcher, e.g. <AppSwitcher groups={…} /> or <ma-app-switcher>. */
  apps?: ReactNode;
  /** The signed-in person: name/avatar, notifications, theme toggle, sign out. */
  user?: ReactNode;
}) {
  const iconLink =
    "inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 text-sm text-foreground no-underline hover:bg-accent sm:px-3";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:gap-4">
        <a
          href={homeUrl}
          className="flex shrink-0 items-center text-foreground no-underline"
          aria-label="Monash Automation dashboard"
        >
          {/* Phones get the lettermark, so the app name still fits beside it. */}
          <MaLettermark title="" className="size-8 shrink-0 sm:hidden" />
          <MaLogo title="" className="hidden h-7 w-auto shrink-0 sm:block" />
        </a>
        <div className="flex min-w-0 items-center border-l border-border pl-3">
          {appMenu ?? (
            <a href={appHref} className="min-w-0 truncate text-lg font-semibold text-foreground no-underline">
              {appName}
            </a>
          )}
        </div>
        {nav.length > 0 ? (
          <nav aria-label="Main" className="ml-2 hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-foreground no-underline hover:bg-accent",
                  item.active && "bg-accent font-semibold",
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
            <a href={helpHref} className={iconLink}>
              <LifeBuoy className="size-4" aria-hidden />
              <span className="hidden sm:inline">Help</span>
              <span className="sr-only sm:hidden">Help</span>
            </a>
          ) : null}
          {apps ?? (
            <a href={libraryUrl} className={iconLink}>
              <LayoutGrid className="size-4" aria-hidden />
              <span className="hidden sm:inline">All apps</span>
              <span className="sr-only sm:hidden">All apps</span>
            </a>
          )}
          {user}
        </div>
      </div>
    </header>
  );
}

/** The phone bottom bar's look, shared by AppShell's tabs and AppSidebarLayout's AppTabBar. */
export const phoneBarClass =
  "fixed inset-x-0 bottom-0 z-40 border-t border-(--ma-platinum)/10 bg-(--ma-onyx) pb-[env(safe-area-inset-bottom)] md:hidden";
export const phoneTabClass =
  "relative flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 text-[11px] font-semibold no-underline outline-none focus-visible:ring-2 focus-visible:ring-primary [&_svg]:size-5";
export const phoneTabColour = (active?: boolean) => (active ? "text-(--ma-blue)" : "text-(--ma-platinum)/75");
