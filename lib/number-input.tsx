"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import * as React from "react";

import { cn } from "./utils";

/**
 * A number field with − and + buttons (quantities, label copies, restock amounts).
 *
 * - Buttons sit either side of the field and are 44 px on phones (36 px from `sm`), so they can be
 *   tapped; native spin buttons are hidden because they're too small to use.
 * - Arrow Up/Down step, Page Up/Down step ×10, Home/End jump to min/max (WAI-ARIA spinbutton).
 * - Every change (typing, buttons, keys, the clamp on blur) is reported through `onValueChange`,
 *   so a form always sees what the field shows. An empty field reports `undefined`.
 */
type NumberInputProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"
> & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number | undefined) => void;
  min?: number;
  max?: number;
  /** How much the buttons and arrow keys change the value. Default 1. */
  step?: number;
  /** Decimal places allowed. Default 0 (whole numbers). */
  decimals?: number;
  /** Accessible names for the buttons, e.g. "Fewer copies" / "More copies". */
  decrementLabel?: string;
  incrementLabel?: string;
  /** Classes for the outer group (width etc.); `className` goes on the text field. */
  groupClassName?: string;
};

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

function round(n: number, decimals: number) {
  const f = 10 ** decimals;
  return Math.round(n * f) / f;
}

function format(n: number | undefined, decimals: number) {
  return n === undefined ? "" : n.toFixed(decimals);
}

function NumberInput({
  value: valueProp,
  defaultValue,
  onValueChange,
  min = Number.NEGATIVE_INFINITY,
  max = Number.POSITIVE_INFINITY,
  step = 1,
  decimals = 0,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  groupClassName,
  className,
  disabled,
  onBlur,
  onKeyDown,
  ...props
}: NumberInputProps) {
  // Controlled when `value` is passed; the internal copy keeps the field usable either way.
  const [inner, setInner] = React.useState<number | undefined>(valueProp ?? defaultValue);
  const value = valueProp !== undefined ? valueProp : inner;
  const [draft, setDraft] = React.useState(() => format(value, decimals));

  // Keep the text in step when the value changes from outside (form reset, buttons).
  React.useEffect(() => {
    setDraft((d) => {
      const parsed = d.trim() === "" ? undefined : Number(d);
      return parsed === value ? d : format(value, decimals);
    });
  }, [value, decimals]);

  const commit = (next: number | undefined) => {
    const v = next === undefined ? undefined : round(next, decimals);
    setInner(v);
    setDraft(format(v, decimals));
    onValueChange?.(v);
  };

  const stepBy = (delta: number) => {
    const base = value ?? (Number.isFinite(min) ? min : 0);
    commit(clamp(value === undefined ? base : base + delta, min, max));
  };

  const allowed = decimals > 0 ? /^-?\d*(\.\d*)?$/ : /^-?\d*$/;

  return (
    <div
      data-slot="number-input"
      className={cn(
        "flex w-full max-w-48 items-stretch rounded-md shadow-xs",
        disabled && "opacity-50",
        groupClassName,
      )}
    >
      <button
        type="button"
        aria-label={decrementLabel}
        disabled={disabled || (value !== undefined && value <= min)}
        onClick={() => stepBy(-step)}
        // Not in the tab order: the field's arrow keys do the same, so keyboard users get one stop.
        tabIndex={-1}
        className="border-input text-foreground hover:bg-accent inline-flex size-11 shrink-0 items-center justify-center rounded-l-md border border-r-0 bg-transparent transition-colors outline-none disabled:pointer-events-none disabled:opacity-50 sm:size-9 dark:bg-input/30"
      >
        <MinusIcon className="size-4" aria-hidden />
      </button>
      <input
        {...props}
        type="text"
        inputMode={decimals > 0 ? "decimal" : "numeric"}
        role="spinbutton"
        aria-valuenow={value}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        data-slot="input"
        disabled={disabled}
        value={draft}
        onChange={(e) => {
          const text = e.target.value.trim();
          if (!allowed.test(text) || (text.startsWith("-") && min >= 0)) return;
          setDraft(text);
          const n = text === "" || text === "-" || text === "." ? undefined : Number(text);
          if (n === undefined || Number.isFinite(n)) {
            setInner(n);
            onValueChange?.(n);
          }
        }}
        onBlur={(e) => {
          if (value !== undefined && (value < min || value > max)) commit(clamp(value, min, max));
          else setDraft(format(value, decimals));
          onBlur?.(e);
        }}
        onKeyDown={(e) => {
          const keys: Record<string, () => void> = {
            ArrowUp: () => stepBy(step),
            ArrowDown: () => stepBy(-step),
            PageUp: () => stepBy(step * 10),
            PageDown: () => stepBy(-step * 10),
            Home: () => Number.isFinite(min) && commit(min),
            End: () => Number.isFinite(max) && commit(max),
          };
          const action = keys[e.key];
          if (action) {
            e.preventDefault();
            action();
          }
          onKeyDown?.(e);
        }}
        className={cn(
          "border-input placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 h-11 w-full min-w-0 border bg-transparent px-3 text-center text-base tabular-nums outline-none transition-[color,box-shadow] sm:h-9 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:relative focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          className,
        )}
      />
      <button
        type="button"
        aria-label={incrementLabel}
        disabled={disabled || (value !== undefined && value >= max)}
        onClick={() => stepBy(step)}
        tabIndex={-1}
        className="border-input text-foreground hover:bg-accent inline-flex size-11 shrink-0 items-center justify-center rounded-r-md border border-l-0 bg-transparent transition-colors outline-none disabled:pointer-events-none disabled:opacity-50 sm:size-9 dark:bg-input/30"
      >
        <PlusIcon className="size-4" aria-hidden />
      </button>
    </div>
  );
}

export { NumberInput, type NumberInputProps };
