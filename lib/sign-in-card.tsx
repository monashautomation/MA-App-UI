"use client";

import { Loader2 } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { MaLettermark } from "./ma-logo";

/**
 * Signed-out landing card. Pass your auth library's sign-in button as `action`.
 *
 * Set `signingIn` while the app is signing someone in by itself (they're already signed in to
 * Monash Automation, so it's one quick redirect): the card then says "Signing you in…" instead of
 * asking them to sign in, so switching apps never looks like a login screen. If nothing has
 * happened after `revealAfterMs`, the button appears as a fallback.
 */
export function SignInCard({
  appName,
  description = "Sign in with your Monash Automation account to continue.",
  action,
  signingIn = false,
  revealAfterMs = 5000,
}: {
  appName: string;
  description?: ReactNode;
  action: ReactNode;
  signingIn?: boolean;
  revealAfterMs?: number;
}) {
  const [waitedTooLong, setWaitedTooLong] = useState(false);
  useEffect(() => {
    setWaitedTooLong(false);
    if (!signingIn) return;
    const timer = setTimeout(() => setWaitedTooLong(true), revealAfterMs);
    return () => clearTimeout(timer);
  }, [signingIn, revealAfterMs]);

  if (signingIn) {
    return (
      <section className="mx-auto mt-12 w-full max-w-md rounded-2xl bg-card p-8 text-center shadow-sm">
        <MaLettermark className="mx-auto size-12" />
        <h1 className="mt-4 text-2xl font-bold">{appName}</h1>
        <p
          role="status"
          aria-live="polite"
          className="mt-3 flex items-center justify-center gap-2 text-muted-foreground"
        >
          <Loader2 aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
          Signing you in…
        </p>
        {waitedTooLong ? (
          <div className="mt-6 flex flex-col items-center gap-3">
            <p className="text-sm text-muted-foreground">Taking longer than usual?</p>
            {action}
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <section className="mx-auto mt-12 w-full max-w-md rounded-2xl bg-card p-8 text-center shadow-sm">
      <MaLettermark className="mx-auto size-12" />
      <h1 className="mt-4 text-2xl font-bold">{appName}</h1>
      <p className="mt-2 text-muted-foreground">{description}</p>
      <div className="mt-6 flex justify-center">{action}</div>
    </section>
  );
}
