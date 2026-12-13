"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@monashautomation/ui/alert-dialog";
import { Button } from "@monashautomation/ui/button";
import { Checkbox } from "@monashautomation/ui/checkbox";
import { Input } from "@monashautomation/ui/input";
import { Label } from "@monashautomation/ui/label";
import { NumberInput } from "@monashautomation/ui/number-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@monashautomation/ui/select";
import { Toaster } from "@monashautomation/ui/sonner";
import { Switch } from "@monashautomation/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@monashautomation/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@monashautomation/ui/tooltip";
import { useState } from "react";
import { toast } from "sonner";

export function FormDemo() {
  const [notify, setNotify] = useState(true);
  const [copies, setCopies] = useState<number | undefined>(1);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="grid gap-2">
        <Label htmlFor="item">Item name</Label>
        <Input id="item" placeholder="e.g. Prusa MK4 nozzle" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="program">Program</Label>
        <Select>
          <SelectTrigger id="program" className="w-full">
            <SelectValue placeholder="Choose a program" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="robotics">Smart Systems & Robotics</SelectItem>
            <SelectItem value="manufacturing">Manufacturing</SelectItem>
            <SelectItem value="sustainability">Sustainability</SelectItem>
            <SelectItem value="medtech">Medtech</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="agree" />
        <Label htmlFor="agree">I've completed the induction</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="notify" checked={notify} onCheckedChange={setNotify} />
        <Label htmlFor="notify">Email me updates</Label>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="copies">Label copies</Label>
        <NumberInput
          id="copies"
          value={copies}
          onValueChange={setCopies}
          min={1}
          max={50}
          decrementLabel="Fewer copies"
          incrementLabel="More copies"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="filament">Filament to restock (kg)</Label>
        <NumberInput id="filament" defaultValue={2.5} min={0} step={0.5} decimals={1} />
      </div>
    </div>
  );
}

export function OverlayDemo() {
  return (
    <TooltipProvider>
      <Toaster />
      <div className="flex flex-wrap gap-3">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="danger">Delete item</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this item?</AlertDialogTitle>
              <AlertDialogDescription>
                Its loan history is kept, but it disappears from the inventory. This can't be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep item</AlertDialogCancel>
              <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete item
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <Button
          variant="secondary"
          onClick={() => toast.success("Saved", { description: "Your changes are live." })}
        >
          Show toast
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="outline">Hover me</Button>
          </TooltipTrigger>
          <TooltipContent>Tooltips explain, they never hold the only copy of information.</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

export function TabsDemo() {
  return (
    <Tabs defaultValue="daily">
      <TabsList>
        <TabsTrigger value="daily">Daily</TabsTrigger>
        <TabsTrigger value="more">More</TabsTrigger>
      </TabsList>
      <TabsContent value="daily" className="pt-3 text-sm text-muted-foreground">
        Things most people use every visit.
      </TabsContent>
      <TabsContent value="more" className="pt-3 text-sm text-muted-foreground">
        Everything else.
      </TabsContent>
    </Tabs>
  );
}
