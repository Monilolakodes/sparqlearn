import Link from "next/link";

const columns = [
  {
    heading: "Learn",
    links: [
      { href: "/learn", label: "AI Tutor" },
      { href: "/topics", label: "Topics" },
      { href: "/practicals", label: "Virtual practicals" },
      { href: "/exam", label: "Exam centre" },
      { href: "/practice", label: "Practice centre" },
    ],
  },
  {
    heading: "Product",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/account", label: "Account" },
      { href: "/contact", label: "Help and contact" },
    ],
  },
  {
    heading: "Exams",
    links: [
      { href: "/exam?exam=WAEC", label: "WAEC" },
      { href: "/exam?exam=JAMB", label: "JAMB / UTME" },
      { href: "/exam?exam=NECO", label: "NECO" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface-alt">
      <div className="container-page py-16 md:py-16">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-serif text-xl font-semibold text-text">
              studysparq
            </p>
            <p className="mt-4 max-w-[30ch] text-base leading-normal text-text-muted">
              An AI learning engine for Nigerian students preparing for WAEC, JAMB and NECO.
            </p>
            <a
              href="mailto:hello@studysparq.com"
              className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline decoration-accent decoration-1 underline-offset-4 hover:text-accent-strong active:text-accent-strong"
            >
              hello@studysparq.com
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {columns.map((col) => (
              <div key={col.heading}>
                <p className="text-sm font-semibold text-text">{col.heading}</p>
                <ul className="mt-4 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-sm text-text-muted hover:text-text active:text-text"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 text-xs text-text-soft md:flex-row md:items-center md:justify-between">
          <p>© 2026 studysparq.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <Link href="/contact#privacy" className="inline-flex min-h-11 items-center hover:text-text active:text-text">Privacy</Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center hover:text-text active:text-text">Contact</Link>
            <span>AI explanations can miss things. Check important answers.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
