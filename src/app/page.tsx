import { Boxes, Home, Inbox, Palette, Printer } from "lucide-react";
import type { ReactNode } from "react";
import { FormDemo, OverlayDemo, TabsDemo } from "@/components/interactive-demos";
import { AppShell } from "@/registry/ma/blocks/app-shell";
import { ChoiceCard } from "@/registry/ma/blocks/choice-card";
import { CopyField } from "@/registry/ma/blocks/copy-field";
import { EmptyState } from "@/registry/ma/blocks/empty-state";
import { MaLettermark, MaLogo } from "@/registry/ma/blocks/ma-logo";
import { Meter } from "@/registry/ma/blocks/meter";
import { OutageBanner } from "@/registry/ma/blocks/outage-banner";
import { PageHeader } from "@/registry/ma/blocks/page-header";
import { ProgramTag } from "@/registry/ma/blocks/program-tag";
import { SectionCard } from "@/registry/ma/blocks/section-card";
import { SectionNav } from "@/registry/ma/blocks/section-nav";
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

function Swatch({ name, varName }: { name: string; varName: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="size-10 rounded-md border border-border" style={{ background: `var(${varName})` }} />
      <span className="text-sm">
        <span className="font-semibold">{name}</span>
        <br />
        <code className="text-muted-foreground">{varName}</code>
      </span>
    </div>
  );
}

export default function Showcase() {
  return (
    <AppShell
      appName="UI"
      nav={[
        { label: "Home", href: "#start", icon: <Home className="size-4" />, active: true },
        { label: "Colours", href: "#colours", icon: <Palette className="size-4" /> },
        { label: "Blocks", href: "#blocks", icon: <Boxes className="size-4" /> },
        { label: "Data", href: "#data", icon: <Printer className="size-4" /> },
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

      <div className="grid gap-6">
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
          <div className="mt-6 flex flex-wrap gap-2">
            <ProgramTag program="robotics" />
            <ProgramTag program="manufacturing" />
            <ProgramTag program="sustainability" />
            <ProgramTag program="medtech" />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <StatusBadge tone="success">Returned</StatusBadge>
            <StatusBadge tone="info">On loan</StatusBadge>
            <StatusBadge tone="warning">Due tomorrow</StatusBadge>
            <StatusBadge tone="danger">Overdue</StatusBadge>
            <StatusBadge tone="neutral">Archived</StatusBadge>
          </div>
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
        </Section>

        <Section id="overlays" title="Dialogs, toasts, tooltips, tabs">
          <OverlayDemo />
          <div className="mt-6">
            <TabsDemo />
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

        <Section id="sections" title="Sections, choices and usage">
          <SectionNav
            label="Example area"
            items={[
              { label: "Overview", href: "#sections", active: true },
              { label: "Approvals", href: "#sections", badge: <Badge variant="warning">2</Badge> },
              { label: "Machines", href: "#sections" },
              { label: "Image library", href: "#sections" },
              { label: "Network & services", href: "#sections" },
              { label: "Audit log", href: "#sections" },
            ]}
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <SectionCard title="Connect" actions={<Button variant="outline">Open console</Button>}>
              <div className="grid gap-3">
                <CopyField value="ssh ubuntu@wiki.netbird.selfhosted" label="Copy SSH command" />
                <CopyField value="a-very-long-value-that-scrolls-instead-of-wrapping-on-a-narrow-phone-screen.example.monashautomation.com:8443" />
              </div>
            </SectionCard>
            <SectionCard title="Usage">
              <div className="grid gap-4">
                <Meter label="vCPUs" detail="2 / 8" value={2} max={8} />
                <Meter label="Memory" detail="15 / 16 GB" value={15} max={16} />
                <Meter label="pve1" detail="RAM 40%" value={40} max={100} tone="success" />
              </div>
            </SectionCard>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <ChoiceCard selected title="Ubuntu 24.04" description="Boots in seconds with your SSH key.">
              <Badge variant="secondary">Linux</Badge>
            </ChoiceCard>
            <ChoiceCard selected={false} title="Debian 12" description="Minimal cloud image." />
            <ChoiceCard
              selected={false}
              disabled
              title="Windows 11"
              description="Not available on this cluster."
            />
          </div>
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
