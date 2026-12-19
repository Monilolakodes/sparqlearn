import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Start free with no account. Premium gives expanded access for ₦24,000 — contact our team to get started.",
};

const rows: { feature: string; starter: string | boolean; premium: string | boolean }[] = [
  { feature: "Access without an account", starter: true, premium: "Account required" },
  { feature: "AI Tutor", starter: "Selected topics (demo)", premium: "Expanded access" },
  { feature: "Learning topics and explanations", starter: "Selected topics", premium: "Broader coverage" },
  { feature: "Exam practice (WAEC, JAMB, NECO)", starter: "Sample practice sets", premium: "Broader practice coverage" },
  { feature: "Virtual practicals", starter: "Selected simulations", premium: "Expanded simulations" },
  { feature: "Practice feedback", starter: "Answer explanations", premium: "Deeper feedback" },
  { feature: "Progress insights", starter: "Session-level only", premium: "Saved progress (with account)" },
  { feature: "Support", starter: "Help centre", premium: "Priority contact" },
];

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <span className="inline-flex items-center gap-2 text-ink"><Check size={16} className="text-teal shrink-0" aria-hidden="true" /><span className="sr-only">Included</span><span aria-hidden="true">Included</span></span>;
  if (value === false) return <span className="inline-flex items-center gap-2 text-ink-soft"><Minus size={16} className="shrink-0" aria-hidden="true" /><span className="sr-only">Not included</span></span>;
  return <span className="text-ink-muted">{value}</span>;
}

export default function PricingPage() {
  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-10 md:py-14">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">Pricing</p>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[3rem] text-balance max-w-[18ch]">
            Start free. Go further when you’re ready.
          </h1>
          <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            Use the Starter plan on the website with no account. If you want expanded access,
            Premium is available through our team.
          </p>
        </div>
      </div>

      <div className="container-page py-10 md:py-14">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Starter */}
          <div className="rounded-[6px] border border-line-strong bg-white p-6 sm:p-8 flex flex-col">
            <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-ink-muted">Starter</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-[2.5rem] tracking-[-0.02em] text-ink">Free</span>
            </div>
            <p className="mt-3 text-[0.9375rem] leading-[1.7] text-ink-muted max-w-[28rem]">
              A useful way to learn and practise. No account needed — open the site and start.
            </p>
            <ul className="mt-6 space-y-3 flex-1">
              {[
                "Use the AI tutor on selected topics",
                "Study topic explanations by subject",
                "Try sample exam practice questions",
                "Use available virtual practicals",
                "See answer explanations and review mistakes",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] text-ink-muted">
                  <Check size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                  <span className="leading-[1.65]">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/learn" className="w-full sm:w-auto justify-center">Start learning free</ButtonLink>
            </div>
          </div>

          {/* Premium */}
          <div className="rounded-[6px] border border-teal bg-white p-6 sm:p-8 flex flex-col relative">
            <div className="absolute top-0 right-6 -translate-y-1/2">
              <span className="inline-flex rounded-[3px] bg-teal px-3 py-1 text-[0.75rem] font-medium text-white">Premium</span>
            </div>
            <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-ink-muted">Premium</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-[2.5rem] tracking-[-0.02em] text-ink tabular-nums">₦24,000</span>
            </div>
            <p className="mt-1 text-[0.8125rem] text-ink-soft">Billing period to be confirmed.</p>
            <p className="mt-3 text-[0.9375rem] leading-[1.7] text-ink-muted max-w-[28rem]">
              Expanded learning access for students who want more coverage and deeper practice.
              Premium requires an account.
            </p>
            <ul className="mt-6 space-y-3 flex-1">
              {[
                "Expanded AI tutor access",
                "Broader subject and exam coverage (as available)",
                "More practice questions and feedback",
                "Expanded virtual practicals",
                "Saved progress and learning history",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-[0.9375rem] text-ink-muted">
                  <Check size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                  <span className="leading-[1.65]">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/contact?plan=premium" className="w-full sm:w-auto justify-center">Contact Team</ButtonLink>
              <p className="text-[0.8125rem] text-ink-soft">No online checkout.</p>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div className="mt-14">
          <h2 className="font-serif text-[1.5rem] tracking-[-0.01em] text-ink">Plan comparison</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-[0.9375rem]">
              <thead>
                <tr className="border-b border-line-strong">
                  <th className="py-3 pr-4 font-medium text-ink w-[45%]">Feature</th>
                  <th className="py-3 pr-4 font-medium text-ink w-[27.5%]">Starter</th>
                  <th className="py-3 font-medium text-ink w-[27.5%]">Premium</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-line align-top">
                    <td className="py-4 pr-4 text-ink">{row.feature}</td>
                    <td className="py-4 pr-4"><Cell value={row.starter} /></td>
                    <td className="py-4"><Cell value={row.premium} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[0.8125rem] leading-[1.7] text-ink-soft max-w-[44rem]">
            Premium coverage depends on content availability and review. Features marked as expanded will be rolled out in phases.
          </p>
        </div>

        {/* How premium works */}
        <div className="mt-14 rounded-[6px] border border-line bg-paper-warm p-6 sm:p-8">
          <h2 className="font-serif text-[1.35rem] tracking-[-0.01em] text-ink">How Premium works</h2>
          <ol className="mt-5 space-y-4 max-w-[40rem]">
            {[
              { title: "Review the plan", text: "See what Premium includes and confirm it fits what you need." },
              { title: "Contact our team", text: "Use the Contact Team button to reach us. We’ll explain the next steps." },
              { title: "Create your account", text: "Premium access is tied to an account so your access and progress can be saved." },
              { title: "We activate your access", text: "After the agreed process is completed, your Premium access is activated by our team." },
            ].map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="font-mono text-[0.8125rem] text-teal tabular-nums pt-0.5">0{i + 1}</span>
                <div>
                  <p className="text-[0.9375rem] font-medium text-ink">{step.title}</p>
                  <p className="mt-1 text-[0.875rem] leading-[1.7] text-ink-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[0.8125rem] leading-[1.7] text-ink-soft max-w-[40rem]">
            Payment method and activation timing will be confirmed by the team. We don’t activate Premium automatically through this website.
          </p>
        </div>
      </div>
    </div>
  );
}
