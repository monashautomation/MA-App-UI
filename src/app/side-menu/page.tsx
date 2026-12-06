"use client";

import {
  AppSidebar,
  type AppSidebarItem,
  AppSidebarLayout,
  AppTabBar,
} from "@monashautomation/ui/app-sidebar";
import { AppSwitcher } from "@monashautomation/ui/app-switcher";
import { PageHeader } from "@monashautomation/ui/page-header";
import {
  ArrowRightToLine,
  Bell,
  Box,
  FileText,
  History,
  Home,
  PackageOpen,
  ScanLine,
  ShoppingCart,
  Users,
  Wrench,
} from "lucide-react";

/** The side-menu frame with Inventory's menu: daily places, More (with a count), Admin, cart, account. */
export default function SideMenuDemo() {
  const daily: AppSidebarItem[] = [
    { label: "Home", href: "#", icon: <Home />, active: true },
    { label: "Assets", href: "#assets", icon: <Box /> },
    { label: "Consumables", href: "#consumables", icon: <PackageOpen /> },
    { label: "Check in", href: "#checkin", icon: <ArrowRightToLine /> },
  ];
  const scan = { label: "Scan", icon: <ScanLine />, onClick: () => undefined };
  return (
    <AppSidebarLayout
      sidebar={
        <AppSidebar
          appName="Inventory"
          primaryAction={scan}
          groups={[
            { items: daily },
            {
              label: "More",
              collapsible: true,
              items: [
                { label: "My requests", href: "#requests", icon: <FileText />, count: 2 },
                { label: "Loan history", href: "#history", icon: <History /> },
                { label: "Maintenance and calibration records", href: "#maint", icon: <Wrench /> },
              ],
            },
            {
              label: "Admin",
              items: [
                { label: "Pending requests", href: "#pending", icon: <Bell />, count: 5 },
                { label: "Members", href: "#members", icon: <Users /> },
              ],
            },
          ]}
          footerItems={[{ label: "Cart", href: "#cart", icon: <ShoppingCart />, count: 3, attention: true }]}
          account={{ name: "Alex Example-Longname", href: "#settings" }}
        />
      }
      tabBar={<AppTabBar tabs={daily.slice(0, 3)} primaryAction={scan} />}
      topRight={<AppSwitcher groups={null} />}
    >
      <div className="mt-4">
        <PageHeader title="Home" description="Loans due back, low stock and your requests." />
      </div>
    </AppSidebarLayout>
  );
}
