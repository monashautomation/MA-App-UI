"use client";

import { ChevronRight, MoreHorizontal } from "lucide-react";
import * as React from "react";
import { AppTopBar, phoneBarClass, phoneTabClass, phoneTabColour } from "./app-top-bar";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./sheet";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "./sidebar";
import { cn } from "./utils";

/**
 * The Monash Automation side menu (the one Inventory and Printing use), for apps with more
 * places than fit in the top bar. It sits under the shared top bar (`AppTopBar`), so the logo,
 * app name, app switcher and account are where they are in every other app. Menu order:
 *
 *   one primary action → daily places (four at most) → "More" (collapsed until you're on one
 *   of its pages) → Admin → footer rows (a cart)
 *
 * On phones the menu becomes a sheet from the left, and `AppTabBar` puts three daily places,
 * the primary action and "More" (which opens the sheet) along the bottom.
 *
 * Presentational: the app passes items with `active` already worked out, and its own link
 * component (`next/link`, a react-router adapter) via `link`, so navigation stays client-side.
 */

export type AppSidebarLinkProps = {
  href: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  "aria-current"?: "page";
  "aria-label"?: string;
};

/** A link component. Defaults to a plain `<a>`. */
export type AppSidebarLink = React.ComponentType<AppSidebarLinkProps>;

export type AppSidebarItem = {
  label: string;
  href: string;
  icon?: React.ReactNode;
  /** This item is the current page. */
  active?: boolean;
  /** A count shown on the right (pending requests, items in a cart). Hidden when 0. */
  count?: number;
  /** Your own badge instead of `count`, such as one that streams in later. */
  badge?: React.ReactNode;
  /** Highlight the whole row in the warning colour, for things waiting on you (a full cart). */
  attention?: boolean;
};

export type AppSidebarGroup = {
  /** "More" for occasional places (collapsible), "Admin" for admin-only ones. No label for the daily list. */
  label?: string;
  items: AppSidebarItem[];
  /** Collapsed behind its label until opened, or until one of its items is active. */
  collapsible?: boolean;
};

export type AppSidebarAction = {
  label: string;
  icon?: React.ReactNode;
  /** A link… */
  href?: string;
  /** …or a button (opening a scanner, a dialog). */
  onClick?: () => void;
};

/** What opened the phone menu (the tab bar's More), to return focus to when it closes. */
let menuOpener: HTMLElement | null = null;

function DefaultLink({ children, ...props }: AppSidebarLinkProps) {
  return <a {...props}>{children}</a>;
}

function CountBadge({ count }: { count?: number }) {
  if (!count) return null;
  return (
    <span className="ml-auto h-5 min-w-5 rounded-full bg-warning-bg px-1.5 text-center text-xs font-semibold leading-5 tabular-nums text-warning">
      {count}
    </span>
  );
}

const activeMarker =
  "data-[active=true]:font-semibold data-[active=true]:shadow-[inset_3px_0_0_var(--sidebar-primary)]";

function useCloseOnPhone() {
  const { isMobile, setOpenMobile } = useSidebar();
  return () => {
    if (isMobile) setOpenMobile(false);
  };
}

function ItemRow({ item, link: Link }: { item: AppSidebarItem; link: AppSidebarLink }) {
  const close = useCloseOnPhone();
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={item.active}
        className={cn(
          activeMarker,
          "text-sidebar-foreground no-underline",
          item.attention && "bg-warning-bg text-warning hover:bg-warning-bg",
        )}
      >
        <Link href={item.href} onClick={close} aria-current={item.active ? "page" : undefined}>
          {item.icon}
          <span className="truncate">{item.label}</span>
          {item.badge ?? <CountBadge count={item.count} />}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function CollapsibleGroup({ group, link }: { group: AppSidebarGroup; link: AppSidebarLink }) {
  const hasActive = group.items.some((i) => i.active);
  const [openState, setOpen] = React.useState(false);
  const open = openState || hasActive;
  const total = group.items.reduce((n, i) => n + (i.count ?? 0), 0);
  const id = React.useId();
  return (
    <SidebarGroup className="py-0">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls={id}
            className="text-sidebar-foreground/70"
          >
            <ChevronRight
              aria-hidden
              className={cn(
                "transition-transform duration-200 motion-reduce:transition-none",
                open && "rotate-90",
              )}
            />
            <span>{group.label ?? "More"}</span>
            {!open ? <CountBadge count={total} /> : null}
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
      {open ? (
        <SidebarMenu id={id}>
          {group.items.map((item) => (
            <ItemRow key={item.href} item={item} link={link} />
          ))}
        </SidebarMenu>
      ) : null}
    </SidebarGroup>
  );
}

function ActionButton({ action, link: Link }: { action: AppSidebarAction; link: AppSidebarLink }) {
  const close = useCloseOnPhone();
  const cls =
    "inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground no-underline outline-none hover:bg-primary/85 focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:size-4 [&_svg]:shrink-0";
  if (action.href) {
    return (
      <Link href={action.href} onClick={close} className={cls}>
        {action.icon}
        {action.label}
      </Link>
    );
  }
  return (
    <button
      type="button"
      className={cls}
      onClick={() => {
        close();
        action.onClick?.();
      }}
    >
      {action.icon}
      {action.label}
    </button>
  );
}

export type AppSidebarProps = {
  /** The single big action (Scan, New print, New request). */
  primaryAction?: AppSidebarAction;
  groups: AppSidebarGroup[];
  /** Anything app-specific after the groups (the dashboard's list of your apps). */
  children?: React.ReactNode;
  /** Rows pinned to the bottom of the menu (a cart). */
  footerItems?: AppSidebarItem[];
  /** Accessible name for the menu. */
  label?: string;
  link?: AppSidebarLink;
};

function MenuBody({ primaryAction, groups, children, footerItems, link = DefaultLink }: AppSidebarProps) {
  return (
    <>
      <div className="ma-scroll-quiet flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-2 py-3">
        {primaryAction ? (
          <div className="px-1 pb-2">
            <ActionButton action={primaryAction} link={link} />
          </div>
        ) : null}
        {groups.map((group, i) =>
          group.collapsible ? (
            <CollapsibleGroup key={group.label ?? i} group={group} link={link} />
          ) : (
            <SidebarGroup key={group.label ?? i} className="py-1">
              {group.label ? (
                <SidebarGroupLabel className="uppercase tracking-wider">{group.label}</SidebarGroupLabel>
              ) : null}
              <SidebarMenu>
                {group.items.map((item) => (
                  <ItemRow key={item.href} item={item} link={link} />
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ),
        )}
        {children}
      </div>
      {footerItems?.length ? (
        <div className="border-t border-sidebar-border p-2">
          <SidebarMenu>
            {footerItems.map((item) => (
              <ItemRow key={item.href} item={item} link={link} />
            ))}
          </SidebarMenu>
        </div>
      ) : null}
    </>
  );
}

/**
 * The menu itself: a sticky column under the top bar from `md`, a sheet from the left on
 * phones (opened by the tab bar's "More"). Use inside `AppSidebarLayout`.
 */
export function AppSidebar({ label = "Menu", ...props }: AppSidebarProps) {
  const { openMobile, setOpenMobile } = useSidebar();
  return (
    <>
      <nav
        aria-label={label}
        className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex"
      >
        <MenuBody {...props} />
      </nav>
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent
          side="left"
          onCloseAutoFocus={(e) => {
            // Opened from outside (the tab bar's More), so Radix has no trigger to return to:
            // put focus back there, so keyboard and screen reader users keep their place.
            if (menuOpener?.isConnected) {
              e.preventDefault();
              menuOpener.focus();
            }
          }}
          className="flex w-72 flex-col gap-0 bg-sidebar p-0 pt-10 text-sidebar-foreground md:hidden"
        >
          <SheetTitle className="sr-only">{label}</SheetTitle>
          <SheetDescription className="sr-only">Every place in this app.</SheetDescription>
          <MenuBody {...props} />
        </SheetContent>
      </Sheet>
    </>
  );
}

export type AppTabBarProps = {
  /** Up to three daily places: two go left of the primary action, one right. Four without one. */
  tabs: AppSidebarItem[];
  primaryAction?: AppSidebarAction;
  link?: AppSidebarLink;
  /** Hide the bar (a full-screen page). */
  hidden?: boolean;
};

/**
 * Phone-only bottom bar (hidden from `md`, where the side menu is always visible). Same look as
 * AppShell's phone bar, so it reads as the same object in every app. "More" opens the side menu.
 */
export function AppTabBar({ tabs, primaryAction, link = DefaultLink, hidden }: AppTabBarProps) {
  const { setOpenMobile } = useSidebar();
  if (hidden) return null;
  const Link = link;
  const slots = primaryAction ? 3 : 4;
  const shown = tabs.slice(0, slots);

  const tab = (item: AppSidebarItem) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={item.active ? "page" : undefined}
      className={cn(phoneTabClass, phoneTabColour(item.active))}
    >
      {item.icon}
      <span className="max-w-full truncate">{item.label}</span>
      {item.badge ? (
        <span className="absolute top-0.5 left-1/2 ml-2">{item.badge}</span>
      ) : item.count ? (
        <span className="absolute top-0.5 left-1/2 ml-2 grid h-4 min-w-4 place-items-center rounded-full bg-warning-bg px-1 text-[10px] font-bold text-warning">
          {item.count}
        </span>
      ) : null}
    </Link>
  );

  let centre: React.ReactNode = null;
  if (primaryAction) {
    const inner = (
      <>
        <span
          aria-hidden
          className="-mt-7 grid size-14 place-items-center rounded-full border-4 border-(--ma-onyx) bg-primary text-primary-foreground shadow-md [&_svg]:size-6"
        >
          {primaryAction.icon}
        </span>
        <span className="mt-0.5 text-[11px] font-semibold text-(--ma-platinum)">{primaryAction.label}</span>
      </>
    );
    const cls =
      "flex flex-col items-center no-underline outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md";
    centre = primaryAction.href ? (
      <Link href={primaryAction.href} className={cls} aria-label={primaryAction.label}>
        {inner}
      </Link>
    ) : (
      <button type="button" onClick={primaryAction.onClick} className={cls} aria-label={primaryAction.label}>
        {inner}
      </button>
    );
  }

  const cols = shown.length + (centre ? 1 : 0) + 1;
  return (
    <nav aria-label="Main" className={phoneBarClass}>
      <div
        className="grid items-end px-1 py-1.5"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {centre ? (
          <>
            {shown.slice(0, 2).map(tab)}
            {centre}
            {shown.slice(2).map(tab)}
          </>
        ) : (
          shown.map(tab)
        )}
        <button
          type="button"
          onClick={(e) => {
            menuOpener = e.currentTarget;
            setOpenMobile(true);
          }}
          className={cn(phoneTabClass, phoneTabColour(false))}
        >
          <MoreHorizontal aria-hidden />
          More
        </button>
      </div>
    </nav>
  );
}

export type AppSidebarLayoutProps = {
  appName: string;
  appHref?: string;
  /** Replaces the app name in the top bar with a switcher (Inventory ↔ Printing). */
  appMenu?: React.ReactNode;
  helpHref?: string;
  /** Where the Monash Automation logo goes (default: the Automation Dashboard). */
  homeUrl?: string;
  libraryUrl?: string;
  /** The app switcher (`<AppSwitcher>` or `<ma-app-switcher>`). */
  apps?: React.ReactNode;
  /** The signed-in person, top right: avatar/name, notifications, theme toggle, sign out. */
  user?: React.ReactNode;
  /** An `<AppSidebar>`. */
  sidebar: React.ReactNode;
  /** An `<AppTabBar>` for phones. */
  tabBar?: React.ReactNode;
  /** Above the top bar (an outage banner). */
  banner?: React.ReactNode;
  /** A row above the page: breadcrumbs. */
  crumbs?: React.ReactNode;
  children: React.ReactNode;
};

/**
 * Frame for an app with a side menu: the shared top bar (same as `AppShell`), the menu on the
 * left under it, the page, and the phone tab bar. Leaves room at the bottom on phones so the
 * tab bar never covers content.
 */
export function AppSidebarLayout({
  appName,
  appHref,
  appMenu,
  helpHref,
  homeUrl,
  libraryUrl,
  apps,
  user,
  sidebar,
  tabBar,
  banner,
  crumbs,
  children,
}: AppSidebarLayoutProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      {banner}
      <AppTopBar
        appName={appName}
        appHref={appHref}
        appMenu={appMenu}
        helpHref={helpHref}
        homeUrl={homeUrl}
        libraryUrl={libraryUrl}
        apps={apps}
        user={user}
      />
      <SidebarProvider className="min-h-0 items-start">
        {sidebar}
        <main id="main" className="min-w-0 flex-1 px-4 py-6 pb-28 md:pb-8 lg:px-7">
          {crumbs ? <div className="mb-4 min-h-6">{crumbs}</div> : null}
          {children}
        </main>
        {tabBar}
      </SidebarProvider>
    </div>
  );
}
