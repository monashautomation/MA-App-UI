"use client";

import { ChevronRight, MoreHorizontal } from "lucide-react";
import * as React from "react";
import { MaLogo } from "./ma-logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "./sidebar";
import { cn } from "./utils";

/**
 * The Monash Automation side menu, the one Inventory and Printing use, for every app whose
 * navigation lives on the left. Same order everywhere so people find things in the same place:
 *
 *   logo → app or workspace switcher → one primary action → daily places (four at most)
 *   → "More" (collapsed until you're on one of its pages) → Admin → footer (account, bell, theme)
 *
 * On phones the menu becomes a sheet, and `AppTabBar` puts three daily places, the primary
 * action and "More" (which opens the sheet) along the bottom.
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
  /** Where the logo goes: the app's home page. */
  homeHref?: string;
  /** The app's name, under the logo. Leave out when `switcher` already names it. */
  appName?: string;
  /** A workspace switcher (Inventory ↔ Printing). Replaces the app name. */
  switcher?: React.ReactNode;
  /** The single big action (Scan, New print, New request). */
  primaryAction?: AppSidebarAction;
  groups: AppSidebarGroup[];
  /** Anything app-specific after the groups (the dashboard's list of your apps). */
  children?: React.ReactNode;
  /** Rows above the account line (a cart). */
  footerItems?: AppSidebarItem[];
  /** The signed-in person: name and where their settings are. */
  account?: { name: string; href?: string; avatar?: React.ReactNode };
  /** Small controls beside the account: notifications, theme toggle, sign out. */
  accountActions?: React.ReactNode;
  link?: AppSidebarLink;
};

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

export function AppSidebar({
  homeHref = "/",
  appName,
  switcher,
  primaryAction,
  groups,
  children,
  footerItems,
  account,
  accountActions,
  link = DefaultLink,
}: AppSidebarProps) {
  const Link = link;
  const close = useCloseOnPhone();
  const accountInner = account ? (
    <>
      {account.avatar ?? (
        <span
          aria-hidden
          className="grid size-7 shrink-0 place-items-center rounded-full bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground"
        >
          {initials(account.name)}
        </span>
      )}
      <span className="truncate">{account.name}</span>
    </>
  ) : null;
  const accountCls =
    "flex min-h-9 min-w-0 flex-1 items-center gap-2 rounded-md p-1 text-left text-sm text-sidebar-foreground no-underline outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring";

  return (
    <Sidebar>
      <SidebarHeader className="gap-3 p-3">
        <Link href={homeHref} onClick={close} className="flex flex-col gap-1 px-1.5 pt-1 no-underline">
          <MaLogo className="h-6 w-auto self-start" title={appName ? "" : undefined} />
          {appName && !switcher ? (
            <span className="text-sm font-semibold text-sidebar-foreground">{appName}</span>
          ) : null}
        </Link>
        {switcher}
        {primaryAction ? <ActionButton action={primaryAction} link={link} /> : null}
      </SidebarHeader>

      <SidebarContent className="ma-scroll-quiet px-1">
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
      </SidebarContent>

      {footerItems?.length || account || accountActions ? (
        <SidebarFooter className="gap-1 border-t border-sidebar-border p-2">
          {footerItems?.length ? (
            <SidebarMenu>
              {footerItems.map((item) => (
                <ItemRow key={item.href} item={item} link={link} />
              ))}
            </SidebarMenu>
          ) : null}
          <div className="flex items-center gap-1 px-1">
            {account?.href ? (
              <Link href={account.href} onClick={close} className={accountCls} aria-label="Account settings">
                {accountInner}
              </Link>
            ) : (
              <div className={cn(accountCls, "hover:bg-transparent")}>{accountInner}</div>
            )}
            {accountActions}
          </div>
        </SidebarFooter>
      ) : null}
    </Sidebar>
  );
}

const tabClass =
  "flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 text-[11px] font-semibold no-underline outline-none focus-visible:ring-2 focus-visible:ring-primary [&_svg]:size-5";

export type AppTabBarProps = {
  /** Up to three daily places: two go left of the primary action, one right. Four without one. */
  tabs: AppSidebarItem[];
  primaryAction?: AppSidebarAction;
  link?: AppSidebarLink;
  /** Hide the bar (a full-screen page). */
  hidden?: boolean;
};

/**
 * Phone-only bottom bar (hidden from `md`, where the side menu is always visible). Onyx in
 * both themes, so it reads as the same object in every app. "More" opens the full side menu.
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
      className={cn(tabClass, item.active ? "text-(--ma-blue)" : "text-(--ma-platinum)/75")}
    >
      {item.icon}
      <span className="max-w-full truncate">{item.label}</span>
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
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-(--ma-platinum)/10 bg-(--ma-onyx) pb-[env(safe-area-inset-bottom)] md:hidden"
    >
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
          onClick={() => setOpenMobile(true)}
          className={cn(tabClass, "text-(--ma-platinum)/75")}
        >
          <MoreHorizontal aria-hidden />
          More
        </button>
      </div>
    </nav>
  );
}

export type AppSidebarLayoutProps = {
  /** An `<AppSidebar>`. */
  sidebar: React.ReactNode;
  /** An `<AppTabBar>` for phones. */
  tabBar?: React.ReactNode;
  /** Above the page (an outage banner). */
  banner?: React.ReactNode;
  /** Left of the top row, after the menu button: breadcrumbs or the page title. */
  topLeft?: React.ReactNode;
  /** Right of the top row: the app switcher (`<ma-app-switcher>` or `AppSwitcher`). */
  topRight?: React.ReactNode;
  /** Hide the menu button (a full-screen page). */
  hideTrigger?: boolean;
  children: React.ReactNode;
};

/**
 * The frame for a side-menu app: menu on the left, a slim top row (menu button, breadcrumbs,
 * app switcher), the page, and the phone tab bar. Leaves room at the bottom on phones so the
 * tab bar never covers content.
 */
export function AppSidebarLayout({
  sidebar,
  tabBar,
  banner,
  topLeft,
  topRight,
  hideTrigger,
  children,
}: AppSidebarLayoutProps) {
  return (
    <SidebarProvider>
      {sidebar}
      <div className="flex min-w-0 flex-1 flex-col">
        {banner}
        <main id="main" className="m-4 min-w-0 pb-24 md:pb-0">
          <div className="flex min-h-9 flex-row items-center gap-2">
            {hideTrigger ? null : <SidebarTrigger />}
            <div className="min-w-0 flex-1">{topLeft}</div>
            {topRight ? <div className="ml-auto shrink-0 text-sm">{topRight}</div> : null}
          </div>
          {children}
        </main>
      </div>
      {tabBar}
    </SidebarProvider>
  );
}
