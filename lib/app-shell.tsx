import type { ReactNode } from "react";
import { type AppNavItem, AppTopBar, phoneBarClass, phoneTabClass, phoneTabColour } from "./app-top-bar";
import { cn } from "./utils";

export type { AppNavItem };

/**
 * Frame for a Monash Automation app without a side menu: the shared top bar (logo, app name,
 * top-level links, Help, Apps, account) and the page. On phones the links move to the same
 * dark bottom bar every app uses. Apps with more places to go use `AppSidebarLayout` instead,
 * which has the same top bar. Works in server components; pass client widgets via `user`.
 */
export function AppShell({
  appName,
  appHref = "/",
  homeUrl,
  libraryUrl,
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
  /** Where the Monash Automation logo goes (default: the Automation Dashboard). */
  homeUrl?: string;
  libraryUrl?: string;
  /** The app switcher, e.g. <AppSwitcher groups={…} />. Replaces the plain "All apps" link. */
  apps?: ReactNode;
  /** Help / "Report a problem" (e.g. a Tickets link). Same place on every page: WCAG 2.2 3.2.6. */
  helpHref?: string;
  nav?: AppNavItem[];
  user?: ReactNode;
  /** e.g. <OutageBanner />, shown above the top bar */
  banner?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      {banner}
      <AppTopBar
        appName={appName}
        appHref={appHref}
        nav={nav}
        helpHref={helpHref}
        homeUrl={homeUrl}
        libraryUrl={libraryUrl}
        apps={apps}
        user={user}
      />
      <main id="main" className={cn("mx-auto max-w-7xl px-4 py-8", nav.length > 0 && "pb-24 md:pb-8")}>
        {children}
      </main>
      {nav.length > 0 ? (
        <nav aria-label="Main" className={phoneBarClass}>
          <div className="flex px-1 py-1.5">
            {nav.slice(0, 5).map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(phoneTabClass, "flex-1", phoneTabColour(item.active))}
              >
                {item.icon}
                <span className="max-w-full truncate">{item.label}</span>
                {item.badge ? <span className="absolute top-0.5 left-1/2 ml-2">{item.badge}</span> : null}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
