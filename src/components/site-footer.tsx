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
    heading: "Exams covered",
    links: [
      { href: "/exam?exam=WAEC", label: "WAEC" },
      { href: "/exam?exam=JAMB", label: "JAMB / UTME" },
      { href: "/exam?exam=NECO", label: "NECO" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-warm">
      <div className="container-page py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-serif text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
              Sabi
            </p>
            <p className="mt-3 max-w-[28ch] text-[0.9375rem] leading-relaxed text-ink-muted">
              A learning space that helps you understand, practise, and prepare.
            </p>
            <p className="mt-6 text-[0.8125rem] text-ink-soft">
              Built for students in Nigeria.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            {columns.map((col) => (
              <div key={col.heading}>
                <p className="text-[0.8125rem] font-medium text-ink">{col.heading}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.9375rem] text-ink-muted hover:text-ink transition-colors duration-150"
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
        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-[0.8125rem] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Sabi. A working product name.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/contact#privacy" className="hover:text-ink transition-colors duration-150">Privacy</Link>
            <Link href="/contact" className="hover:text-ink transition-colors duration-150">Contact</Link>
            <span className="text-ink-soft/80">AI can make mistakes. Check important answers.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
