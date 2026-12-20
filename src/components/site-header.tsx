"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/learn", label: "AI Tutor" },
  { href: "/topics", label: "Topics" },
  { href: "/practicals", label: "Practicals" },
  { href: "/exam", label: "Exam Centre" },
  { href: "/practice", label: "Practice" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3 hit-area">
          <span className="font-serif text-xl font-semibold text-text">
            studysparq
          </span>
          <span className="hidden h-4 w-px bg-line-strong/70 sm:block" aria-hidden="true" />
          <span className="hidden text-xs text-text-soft sm:block">Study platform</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-3 text-sm",
                  active ? "text-text" : "text-text-muted hover:text-text"
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-px bg-accent" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/account"
            className="inline-flex items-center text-sm text-text-muted hover:text-text active:text-text hit-area"
          >
            Sign in
          </Link>
          <Link
            href="/learn"
            className="group inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-3 text-sm font-semibold text-surface hover:bg-accent-strong active:bg-accent-strong on-accent"
          >
            Ask the AI Tutor
            <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-sm text-text-muted hover:bg-surface-alt hover:text-text active:bg-surface-deep md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-bg md:hidden">
          <nav className="container-page flex flex-col py-4" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center justify-between py-3 text-base",
                    active ? "font-semibold text-text" : "text-text-muted"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <span>{item.label}</span>
                  {active && <span className="size-2 rounded-sm bg-accent" aria-hidden="true" />}
                </Link>
              );
            })}
            <div className="flex items-center gap-6 pt-6 pb-1">
              <Link href="/account" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center text-base text-text-muted active:text-text">
                Sign in
              </Link>
              <Link
                href="/learn"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-3 text-base font-semibold text-surface active:bg-accent-strong on-accent"
              >
                Ask the AI Tutor
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
