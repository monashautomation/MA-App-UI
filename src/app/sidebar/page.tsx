"use client";

import { MaLogo } from "@monashautomation/ui/ma-logo";
import { PageHeader } from "@monashautomation/ui/page-header";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@monashautomation/ui/sidebar";
import { Boxes, Home, Inbox, Printer, Settings } from "lucide-react";

const daily = [
  { label: "Home", icon: Home, active: true },
  { label: "Items", icon: Boxes },
  { label: "Printing", icon: Printer },
  { label: "Requests", icon: Inbox },
];

// For apps with many sections (admin tools). Most apps use AppShell's top nav instead.
export default function SidebarDemo() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <MaLogo title="Monash Automation" className="h-7 w-auto" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Daily</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {daily.map(({ label, icon: Icon, active }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton isActive={active}>
                      <Icon aria-hidden />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings aria-hidden />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-2 border-b border-border px-4">
          <SidebarTrigger aria-label="Toggle sidebar" />
          <span className="font-semibold">Inventory</span>
        </header>
        <div className="p-6">
          <PageHeader
            title="Sidebar layout"
            description="For apps with many sections. Daily items first; the rest under More or Settings."
          />
          <a href="/">Back to all components</a>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
