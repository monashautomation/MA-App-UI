import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Boxes, Home, Inbox, Palette, PanelLeft, Printer } from "lucide-react";
import type { ReactNode } from "react";
import { FormDemo, OverlayDemo, TabsDemo } from "@/components/interactive-demos";
import {
  ChartDemo,
  LayoutDemo,
  MoreOverlaysDemo,
  NavigationDemo,
  ValidatedFormDemo,
} from "@/components/more-demos";
import { AppShell } from "@/registry/ma/blocks/app-shell";
import { EmptyState } from "@/registry/ma/blocks/empty-state";
import { MaLettermark, MaLogo } from "@/registry/ma/blocks/ma-logo";
import { OutageBanner } from "@/registry/ma/blocks/outage-banner";
import { PageHeader } from "@/registry/ma/blocks/page-header";
import { ProgramTag } from "@/registry/ma/blocks/program-tag";
import { SignInCard } from "@/registry/ma/blocks/sign-in-card";
import { StatusBadge } from "@/registry/ma/blocks/status-badge";
import { Alert, AlertDescription, AlertTitle } from "@/registry/ma/ui/alert";
import { Badge } from "@/registry/ma/ui/badge";
import { Button } from "@/registry/ma/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/registry/ma/ui/card";
import { Skeleton } from "@/registry/ma/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/registry/ma/ui/table";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 rounded-2xl bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

// Read values from the theme file so the showcase can never disagree with it.
const tokens = readFileSync(join(process.cwd(), "registry/ma/theme/tokens.css"), "utf8");
const rootBlock = tokens.slice(tokens.indexOf(":root {"), tokens.indexOf("}", tokens.indexOf(":root {")));
function tokenValue(varName: string): string {
  return rootBlock.match(new RegExp(`${varName}:\\s*([^;]+);`))?.[1]?.trim() ?? "";
}

function Swatch({ name, varName }: { name: string; varName: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="size-10 rounded-md border border-border" style={{ background: `var(${varName})` }} />
      <span className="text-sm">
        <span className="font-semibold">{name}</span>
        <br />
        <code className="text-muted-foreground">{varName}</code>
        <br />
        <code className="text-muted-foreground uppercase">{tokenValue(varName)}</code>
      </span>
    </div>
  );
}

export default function Showcase() {
  return (
    <AppShell
      appName="UI"
      helpHref="https://tickets.monashautomation.com"
      nav={[
        { label: "Home", href: "#start", icon: <Home className="size-4" />, active: true },
        { label: "Colours", href: "#colours", icon: <Palette className="size-4" /> },
        { label: "Blocks", href: "#blocks", icon: <Boxes className="size-4" /> },
        { label: "Data", href: "#data", icon: <Printer className="size-4" /> },
        { label: "Sidebar", href: "/sidebar", icon: <PanelLeft className="size-4" /> },
      ]}
      banner={<OutageBanner message="Example: Bambuddy is under maintenance until 6 pm." href="#" />}
    >
      <PageHeader
        title="Monash Automation UI"
        description="Theme and components shared by every MA app, installed as source code from this repo."
        actions={
          <Button asChild>
            <a href="#start">Get started</a>
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6">
        <Section id="start" title="Use it in an app">
          <ol className="list-decimal space-y-2 pl-5 text-sm [&_code]:[overflow-wrap:anywhere]">
            <li>
              Apps made from <code>MA-App-Template</code> already have every component and the theme.
            </li>
            <li>
              To add or update components in another app, from a checkout of this repo (after{" "}
              <code>pnpm install</code>):{" "}
              <code className="rounded bg-muted px-1.5 py-0.5">
                node scripts/add.mjs ../my-app button dialog
              </code>
            </li>
            <li>
              Everything at once:{" "}
              <code className="rounded bg-muted px-1.5 py-0.5">node scripts/add.mjs ../my-app</code>. What
              exists: <code>COMPONENTS.md</code>.
            </li>
            <li>
              Import the font once in the root layout: <code>import &quot;@/lib/ma-fonts&quot;</code>
            </li>
            <li>
              Add the colour lint to CI: <code>node scripts/check-brand-colours.mjs src</code>
            </li>
          </ol>
        </Section>

        <Section id="colours" title="Colours">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Swatch name="Automation Blue (accent)" varName="--ma-blue" />
            <Swatch name="Automation Onyx" varName="--ma-onyx" />
            <Swatch name="Automation Platinum" varName="--ma-platinum" />
            <Swatch name="Background" varName="--background" />
            <Swatch name="Card" varName="--card" />
            <Swatch name="Link" varName="--link" />
          </div>
          <h3 className="mt-6 text-sm font-semibold">Program colours (identity only, never status)</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Swatch name="Smart Systems & Robotics" varName="--ma-program-robotics" />
            <Swatch name="Manufacturing" varName="--ma-program-manufacturing" />
            <Swatch name="Sustainability" varName="--ma-program-sustainability" />
            <Swatch name="Medtech" varName="--ma-program-medtech" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <ProgramTag program="robotics" />
            <ProgramTag program="manufacturing" />
            <ProgramTag program="sustainability" />
            <ProgramTag program="medtech" />
          </div>
          <h3 className="mt-6 text-sm font-semibold">
            Status (meaning only; red only when someone must act)
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            <StatusBadge tone="success">Returned</StatusBadge>
            <StatusBadge tone="info">On loan</StatusBadge>
            <StatusBadge tone="warning">Due tomorrow</StatusBadge>
            <StatusBadge tone="danger">Overdue</StatusBadge>
            <StatusBadge tone="neutral">Archived</StatusBadge>
          </div>
        </Section>

        <Section id="typography" title="Typography">
          <div className="grid gap-3">
            <p className="text-3xl font-bold tracking-tight">Page title · Blinker Bold 30</p>
            <p className="text-xl font-semibold">Section heading · Blinker SemiBold 20</p>
            <p className="text-base">
              Body text · Blinker Regular 16. Plain, short, active: “You’ve borrowed 3 items. Return them by
              Friday.”
            </p>
            <p className="text-sm text-muted-foreground">Secondary text · 14, muted foreground</p>
            <p className="text-sm font-semibold">Label · 14 SemiBold</p>
            <p className="tabular-nums">Numbers in tables use tabular figures: 1,240.50 · 12 · 3</p>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Fallback: Source Sans 3. Excon is for the stacked logo only. Sentence case everywhere.
          </p>
        </Section>

        <Section id="navigation" title="Navigation">
          <NavigationDemo />
        </Section>

        <Section id="buttons" title="Buttons and badges">
          <div className="flex flex-wrap gap-3">
            <Button>Approve order</Button>
            <Button variant="secondary">Save draft</Button>
            <Button variant="outline">Export</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="danger">Remove</Button>
            <Button variant="link">View history</Button>
            <Button disabled>Disabled</Button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            One primary (Blue) button per view. Text on Blue is Onyx: white on Automation Blue fails contrast.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </Section>

        <Section id="forms" title="Forms">
          <FormDemo />
          <h3 className="mt-8 mb-3 text-sm font-semibold">
            Validation: errors next to the field, saying how to fix it (submit it empty)
          </h3>
          <ValidatedFormDemo />
        </Section>

        <Section id="overlays" title="Dialogs, toasts, tooltips, tabs">
          <OverlayDemo />
          <div className="mt-6">
            <TabsDemo />
          </div>
          <div className="mt-6">
            <MoreOverlaysDemo />
          </div>
        </Section>

        <Section id="blocks" title="Blocks">
          <div className="grid gap-6 lg:grid-cols-2">
            <EmptyState
              icon={<Inbox />}
              title="No requests yet"
              description="Requests you make for consumables show up here."
              action={<Button>New request</Button>}
            />
            <SignInCard appName="Inventory" action={<Button>Sign in with Monash Automation</Button>} />
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-8">
            <MaLogo className="h-10 w-auto" />
            <MaLettermark className="size-10" />
          </div>
          <div className="mt-6 grid gap-3">
            <Alert>
              <AlertTitle>Heads up</AlertTitle>
              <AlertDescription>
                Alerts use neutral surfaces; colour comes from the status they carry.
              </AlertDescription>
            </Alert>
          </div>
        </Section>

        <Section id="charts" title="Charts">
          <ChartDemo />
          <p className="mt-2 text-sm text-muted-foreground">
            Chart colours come from --chart-1 … --chart-5 (darker in light mode for contrast).
          </p>
        </Section>

        <Section id="layout" title="Layout helpers">
          <LayoutDemo />
        </Section>

        <Section id="data" title="Data">
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Printers</CardTitle>
                <CardDescription>Tables keep row actions to one primary per row.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Jobs</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Prusa MK4 #1</TableCell>
                      <TableCell>
                        <StatusBadge tone="info">Printing</StatusBadge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">12</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Bambu X1C</TableCell>
                      <TableCell>
                        <StatusBadge tone="success">Idle</StatusBadge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">3</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Prusa MK4 #2</TableCell>
                      <TableCell>
                        <StatusBadge tone="danger">Error</StatusBadge>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">0</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Loading</CardTitle>
                <CardDescription>Skeletons while data arrives.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          </div>
        </Section>
      </div>
    </AppShell>
  );
}
