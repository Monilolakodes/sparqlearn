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
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/92 backdrop-blur-md">
      <div className="container-page flex h-[4.25rem] items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group" aria-label="SparqLearn home">
          <span className="font-serif text-[1.5rem] font-semibold tracking-[-0.03em] text-ink">
            SparqLearn
          </span>
          <span className="hidden h-4 w-px bg-line-strong/70 sm:block" aria-hidden="true" />
          <span className="hidden font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase text-ink-soft sm:block">
            Study platform
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 text-[0.875rem] tracking-[-0.01em] transition-colors duration-150",
                  active
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink"
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-px bg-teal" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/account"
            className="text-[0.875rem] text-ink-muted hover:text-ink transition-colors duration-150"
          >
            Sign in
          </Link>
          <Link
            href="/learn"
            className="group inline-flex items-center gap-2 rounded-[3px] bg-teal px-4 py-2.5 text-[0.875rem] font-medium text-white transition-colors duration-150 hover:bg-teal-deep"
          >
            Start learning
            <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-[3px] text-ink-muted hover:text-ink hover:bg-paper-warm md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line bg-paper md:hidden">
          <nav className="container-page flex flex-col py-4" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "py-3 text-[0.9375rem] border-b border-line last:border-b-0 flex items-center justify-between",
                    active ? "text-ink font-medium" : "text-ink-muted"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <span>{item.label}</span>
                  {active && <span className="size-1.5 rounded-full bg-teal" aria-hidden="true" />}
                </Link>
              );
            })}
            <div className="flex items-center gap-5 pt-5 pb-1">
              <Link href="/account" onClick={() => setOpen(false)} className="text-[0.9375rem] text-ink-muted">
                Sign in
              </Link>
              <Link
                href="/learn"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-[3px] bg-teal px-4 py-2.5 text-[0.9375rem] font-medium text-white"
              >
                Start learning
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
