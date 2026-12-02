"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@monashautomation/ui/breadcrumb";
import { Button } from "@monashautomation/ui/button";
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@monashautomation/ui/chart";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@monashautomation/ui/command";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@monashautomation/ui/dropdown-menu";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@monashautomation/ui/form";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@monashautomation/ui/hover-card";
import { Input } from "@monashautomation/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@monashautomation/ui/popover";
import { ScrollArea } from "@monashautomation/ui/scroll-area";
import { Separator } from "@monashautomation/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@monashautomation/ui/sheet";
import { Textarea } from "@monashautomation/ui/textarea";
import { ChevronDown, Menu, Printer } from "lucide-react";
import { useForm } from "react-hook-form";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

export function NavigationDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Inventory</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Printers</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Prusa MK4 #2</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" data-demo="dropdown">
            Item actions <ChevronDown aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuLabel>Prusa MK4 #2</DropdownMenuLabel>
          <DropdownMenuItem>Edit…</DropdownMenuItem>
          <DropdownMenuItem>Move to location…</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete…</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="secondary" data-demo="sheet">
            <Menu aria-hidden /> Open filters
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>
              Narrow the item list. Filters are kept in the URL so you can share them.
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-3 px-4">
            <Input aria-label="Location" placeholder="e.g. Makerspace shelf B" />
          </div>
          <SheetFooter>
            <Button>Apply filters</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}

type RequestForm = { item: string; quantity: string; reason: string };

export function ValidatedFormDemo() {
  const form = useForm<RequestForm>({ defaultValues: { item: "", quantity: "", reason: "" } });
  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit(() => undefined)}
        className="grid max-w-xl gap-4"
        data-demo="form"
      >
        <FormField
          control={form.control}
          name="item"
          rules={{ required: "Name the consumable, e.g. PLA filament (black)." }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Consumable</FormLabel>
              <FormControl>
                <Input placeholder="e.g. PLA filament (black)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="quantity"
          rules={{
            required: "Enter how many you need.",
            pattern: { value: /^[1-9]\d*$/, message: "Use a whole number, e.g. 2." },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quantity</FormLabel>
              <FormControl>
                <Input inputMode="numeric" placeholder="e.g. 2" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="reason"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Why do you need it?</FormLabel>
              <FormControl>
                <Textarea placeholder="e.g. Running low for the outreach day prints" {...field} />
              </FormControl>
              <FormDescription>Optional. Helps admins prioritise.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <Button type="submit">Request consumable</Button>
        </div>
      </form>
    </Form>
  );
}

export function MoreOverlaysDemo() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="flex flex-wrap items-start gap-3">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" data-demo="popover">
              Due date
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-72">
            <p className="text-sm font-semibold">Return by Fri 28 Nov</p>
            <p className="mt-1 text-sm text-muted-foreground">Loans run 7 days. Ask an admin to extend.</p>
          </PopoverContent>
        </Popover>
        <HoverCard>
          <HoverCardTrigger asChild>
            <a href="#" className="inline-flex h-11 items-center text-sm underline underline-offset-4">
              @prusa-mk4-2
            </a>
          </HoverCardTrigger>
          <HoverCardContent className="w-72">
            <div className="flex gap-3">
              <Printer className="size-8 text-muted-foreground" aria-hidden />
              <div>
                <p className="text-sm font-semibold">Prusa MK4 #2</p>
                <p className="text-sm text-muted-foreground">Makerspace · 12 jobs this week</p>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
      <Command className="rounded-lg border border-border" data-demo="command">
        <CommandInput placeholder="Search apps and actions…" />
        <CommandList className="max-h-44">
          <CommandEmpty>Nothing matches.</CommandEmpty>
          <CommandGroup heading="Apps">
            <CommandItem>Inventory</CommandItem>
            <CommandItem>Tickets</CommandItem>
            <CommandItem>Ledger</CommandItem>
            <CommandItem>Directory</CommandItem>
            <CommandItem>Skills</CommandItem>
            <CommandItem>Printing</CommandItem>
            <CommandItem>CRM</CommandItem>
            <CommandItem>Bambuddy</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Actions">
            <CommandItem>
              New request <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

const chartData = [
  { week: "W44", hours: 32 },
  { week: "W45", hours: 41 },
  { week: "W46", hours: 28 },
  { week: "W47", hours: 55 },
  { week: "W48", hours: 47 },
];
const chartConfig = { hours: { label: "Print hours", color: "var(--chart-1)" } } satisfies ChartConfig;

export function ChartDemo() {
  return (
    <ChartContainer config={chartConfig} className="h-56 w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="week" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="hours" fill="var(--color-hours)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}

export function LayoutDemo() {
  const items = Array.from({ length: 20 }, (_, i) => `Activity ${20 - i}: item returned by member ${i + 1}`);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <p className="text-sm font-semibold">Separator</p>
        <div className="mt-3 flex h-6 items-center gap-3 text-sm">
          <span>Loans</span>
          <Separator orientation="vertical" />
          <span>Returns</span>
          <Separator orientation="vertical" />
          <span>Requests</span>
        </div>
        <Separator className="my-4" />
        <p className="text-sm text-muted-foreground">Separators divide groups; they're never the only cue.</p>
      </div>
      <ScrollArea className="h-40 rounded-lg border border-border">
        <ul className="p-3 text-sm">
          {items.map((t) => (
            <li key={t} className="py-1">
              {t}
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
