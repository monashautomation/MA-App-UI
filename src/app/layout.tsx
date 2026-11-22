import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/registry/ma/lib/ma-fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "MA UI",
  description: "Monash Automation shared components and theme",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
