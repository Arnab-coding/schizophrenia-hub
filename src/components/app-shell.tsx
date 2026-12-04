"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brain, Menu, Search, X } from "lucide-react";

const links = [
  { href: "/", label: "Overview" },
  { href: "/clinical", label: "Clinical atlas" },
  { href: "/medications", label: "Medication guide" },
  { href: "/patient-family", label: "Patient & family" },
  { href: "/learning", label: "Learning room" },
  { href: "/library", label: "Guidelines & library" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"clinical" | "family">("clinical");
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => undefined); }, []);
  return <div className="min-h-screen">
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="flex items-center gap-3 focus-ring rounded-sm">
          <span className="flex h-10 w-10 items-center justify-center bg-forest text-paper"><Brain size={21}/></span>
          <span><span className="block font-serif text-[17px] font-bold tracking-tight text-forest">SCHIZOPHRENIA HUB</span><span className="eyebrow text-muted">Clinical atlas · Est. 2026</span></span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {links.map(l => <Link key={l.href} href={l.href} className={`text-[12px] font-semibold tracking-wide transition-colors hover:text-terracotta ${pathname === l.href ? "text-forest underline decoration-terracotta underline-offset-[9px]" : "text-muted"}`}>{l.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <button aria-label="Search resources" onClick={() => window.location.href="/library"} className="rounded-full p-2 text-muted hover:bg-white"><Search size={17}/></button>
          <span className="h-5 border-l border-line"/>
          <button onClick={() => { const next = mode === "clinical" ? "family" : "clinical"; setMode(next); window.location.href = next === "family" ? "/patient-family" : "/clinical"; }} className="rounded-full border border-line px-3 py-2 text-[11px] font-bold text-forest hover:border-terracotta">{mode === "clinical" ? "Clinical mode" : "Family mode"}</button>
        </div>
        <button className="rounded p-2 text-forest lg:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && <nav className="border-t border-line bg-paper px-5 py-4 lg:hidden">{links.map(l=><Link key={l.href} href={l.href} className="block border-b border-line py-3 text-sm text-forest">{l.label}</Link>)}</nav>}
    </header>
    <main>{children}</main>
    <footer className="border-t border-line bg-forest text-paper">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
        <div><div className="font-serif text-xl">Knowledge. Clinical Practice. Recovery.</div><p className="mt-3 max-w-md text-xs leading-6 text-paper/65">A calm, evidence-aware space for learning about schizophrenia, supporting people, and improving clinical conversations.</p></div>
        <div><div className="eyebrow text-sand">Explore</div><div className="mt-4 flex flex-col gap-2 text-sm text-paper/75"><Link href="/clinical">Clinical atlas</Link><Link href="/medications">Medication guide</Link><Link href="/patient-family">Patient & family</Link><Link href="/learning">Learning room</Link></div></div>
        <div><div className="eyebrow text-sand">Important note</div><p className="mt-4 text-xs leading-6 text-paper/65">Educational information only. Not a substitute for individual assessment, professional supervision, local guidelines or emergency care.</p></div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-[10px] tracking-wide text-paper/45">SCHIZOPHRENIA HUB · AN EDUCATIONAL PROJECT · 2026</div>
    </footer>
  </div>;
}
