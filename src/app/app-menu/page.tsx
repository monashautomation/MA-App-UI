import { AppShell } from "@monashautomation/ui/app-shell";
import { AppSwitcher } from "@monashautomation/ui/app-switcher";
import { CalendarDays, House, LayoutGrid, ListChecks } from "lucide-react";

/** AppShell with a desktop sidebar and a phone-only tab bar with a count badge (the dashboard layout). */
export default function AppMenuDemo() {
  const icon = "size-6";
  return (
    <AppShell
      appName="Automation Dashboard"
      phoneNavOnly
      sidebarLabel="Apps"
      apps={<AppSwitcher groups={null} />}
      nav={[
        { label: "Home", href: "/app-menu", icon: <House aria-hidden className={icon} />, active: true },
        {
          label: "Action items",
          href: "#",
          icon: <ListChecks aria-hidden className={icon} />,
          badge: (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-warning-bg px-1.5 text-xs font-bold text-warning">
              3
            </span>
          ),
        },
        { label: "Apps", href: "#", icon: <LayoutGrid aria-hidden className={icon} /> },
        { label: "Calendar", href: "#", icon: <CalendarDays aria-hidden className={icon} /> },
      ]}
      sidebar={
        <nav className="flex flex-col gap-1 text-sm">
          <p className="px-2 font-semibold text-muted-foreground">Automation Services</p>
          {[
            "Inventory System",
            "Skills",
            "Ticketing System",
            "A very long app name that keeps going and going",
          ].map((name) => (
            <a
              key={name}
              href="#"
              className="truncate rounded-lg px-2 py-2 text-foreground no-underline hover:bg-secondary"
            >
              {name}
            </a>
          ))}
        </nav>
      }
    >
      <h1 className="text-2xl font-bold">Sidebar layout</h1>
      <p className="mt-2 text-muted-foreground">
        Desktop: the menu on the left, no nav in the header. Phones: the menu is hidden and the nav is a
        bottom tab bar, here with a count on Action items.
      </p>
    </AppShell>
  );
}
