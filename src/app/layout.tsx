import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "Schizophrenia Hub — Clinical Atlas",
  description: "A thoughtful clinical learning and patient education resource on schizophrenia and related psychotic disorders.",
  applicationName: "Schizophrenia Hub",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Clinical Atlas" }
};
export const viewport: Viewport = { themeColor: "#253C35", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><AppShell>{children}</AppShell></body></html>;
}
