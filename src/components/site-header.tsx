"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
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
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-2" aria-label="Sabi home">
          <span className="font-serif text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
            Sabi
          </span>
          <span className="hidden text-[0.6875rem] font-medium tracking-[0.06em] uppercase text-ink-soft sm:inline">
            learn
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-[0.9375rem] transition-colors duration-150",
                  active
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink"
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/account"
            className="px-3 py-2 text-[0.9375rem] text-ink-muted hover:text-ink transition-colors duration-150"
          >
            Sign in
          </Link>
          <Link
            href="/learn"
            className="inline-flex items-center rounded-[4px] bg-teal px-4 py-2 text-[0.9375rem] font-medium text-white transition-colors duration-150 hover:bg-teal-deep"
          >
            Start learning
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-[4px] text-ink-muted hover:text-ink hover:bg-paper-warm md:hidden"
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
          <nav className="container-page flex flex-col py-3" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "py-3 text-[0.9375rem] border-b border-line last:border-b-0",
                    active ? "text-ink font-medium" : "text-ink-muted"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="flex items-center gap-4 pt-4 pb-2">
              <Link href="/account" onClick={() => setOpen(false)} className="text-[0.9375rem] text-ink-muted">
                Sign in
              </Link>
              <Link
                href="/learn"
                onClick={() => setOpen(false)}
                className="inline-flex items-center rounded-[4px] bg-teal px-4 py-2.5 text-[0.9375rem] font-medium text-white"
              >
                Start learning
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
