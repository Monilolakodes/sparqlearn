import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Start free with no account. Premium gives expanded learning access for ₦24,000. Contact the studysparq team to get started.",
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
  if (value === true) return <span className="inline-flex items-center gap-2 text-text"><Check size={16} className="text-accent shrink-0" aria-hidden="true" /><span className="sr-only">Included</span><span aria-hidden="true">Included</span></span>;
  if (value === false) return <span className="inline-flex items-center gap-2 text-text-soft"><Minus size={16} className="shrink-0" aria-hidden="true" /><span className="sr-only">Not included</span></span>;
  return <span className="text-text-muted">{value}</span>;
}

export default function PricingPage() {
  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Start free. Add more support when you need it.
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-normal text-text-muted text-pretty">
            Use Starter on the website with no account. If you want broader learning access and saved progress, Premium is available through the studysparq team.
          </p>
        </div>
      </div>

      <div className="container-page py-12 md:py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Starter */}
          <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-8 flex flex-col">
            <p className="text-sm font-semibold text-text-muted">Starter</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-3xl text-text">Free</span>
            </div>
            <p className="mt-3 text-base leading-normal text-text-muted max-w-[28rem]">
              A practical way to start learning. No account needed — ask a question, study a topic, and try practice questions.
            </p>
            <ul className="mt-6 space-y-3 flex-1">
              {[
                "Ask the AI Tutor on selected topics",
                "Study topic explanations by subject",
                "Try sample WAEC, JAMB and NECO practice questions",
                "Use available virtual practicals",
                "See answer explanations and learn from mistakes",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-base text-text-muted">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span className="leading-normal">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/learn" className="w-full sm:w-auto justify-center">Try the AI Tutor free</ButtonLink>
            </div>
          </div>

          {/* Premium */}
          <div className="rounded-md border border-accent bg-surface p-6 sm:p-8 flex flex-col relative">
            <div className="absolute top-0 right-6 -translate-y-1/2">
              <span className="inline-flex rounded-sm bg-accent px-3 py-1 text-xs font-semibold text-surface">Premium</span>
            </div>
            <p className="text-sm font-semibold text-text-muted">Premium</p>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-serif text-3xl text-text tabular-nums">₦24,000</span>
            </div>
            <p className="mt-1 text-sm text-text-soft">Billing period to be confirmed.</p>
            <p className="mt-3 text-base leading-normal text-text-muted max-w-[28rem]">
              For students who want broader coverage, more practice, and learning progress saved in one account.
            </p>
            <ul className="mt-6 space-y-3 flex-1">
              {[
                "Expanded access to the AI Tutor",
                "Broader subject and exam coverage (as available)",
                "More practice questions with answer explanations",
                "Expanded virtual practicals",
                "Saved progress and learning history",
              ].map((item) => (
                <li key={item} className="flex gap-3 text-base text-text-muted">
                  <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  <span className="leading-normal">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/contact?plan=premium" className="w-full sm:w-auto justify-center">Contact Team</ButtonLink>
              <p className="text-sm text-text-soft">No online checkout.</p>
            </div>
          </div>
        </div>

        {/* Comparison */}
        <div className="mt-16">
          <h2 className="font-serif text-xl text-text">Plan comparison</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-base">
              <thead>
                <tr className="border-b border-line-strong">
                  <th className="py-3 pr-4 font-semibold text-text w-[45%]">Feature</th>
                  <th className="py-3 pr-4 font-semibold text-text w-[27.5%]">Starter</th>
                  <th className="py-3 font-semibold text-text w-[27.5%]">Premium</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.feature} className="border-b border-line align-top">
                    <td className="py-4 pr-4 text-text">{row.feature}</td>
                    <td className="py-4 pr-4"><Cell value={row.starter} /></td>
                    <td className="py-4"><Cell value={row.premium} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-base leading-normal text-text-soft max-w-[44rem]">
            Premium coverage depends on content availability and review. Features marked as expanded will be rolled out in phases.
          </p>
        </div>

        {/* How premium works */}
        <div className="mt-16 rounded-md border border-line bg-surface-alt p-6 sm:p-8">
          <h2 className="font-serif text-xl text-text">How Premium works</h2>
          <ol className="mt-6 space-y-4 max-w-[40rem]">
            {[
              { title: "Review the plan", text: "See what Premium includes and confirm it fits what you need." },
              { title: "Contact the team", text: "Use the Contact Team button to send an enquiry. The team will explain the next steps." },
              { title: "Create your account", text: "Premium access is tied to an account so your access and progress can be saved." },
              { title: "Access is activated", text: "After the agreed process is completed, the team activates Premium access." },
            ].map((step) => (
              <li key={step.title} className="flex gap-4">
                <div>
                  <p className="text-base font-semibold text-text">{step.title}</p>
                  <p className="mt-1 text-base leading-normal text-text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-base leading-normal text-text-soft max-w-[40rem]">
            Payment method and activation timing will be confirmed by the team. Premium is not activated automatically through this website.
          </p>
        </div>
      </div>
    </div>
  );
}
