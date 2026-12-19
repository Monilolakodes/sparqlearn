import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { simulations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Virtual practicals",
  description: "Interactive simulations that help you explore practical concepts by changing variables and seeing results.",
};

export default function PracticalsPage() {
  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-10 md:py-14">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">Virtual practicals</p>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[3rem] text-balance max-w-[18ch]">
            Try the experiment. See the idea.
          </h1>
          <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            These simulations let you change variables and observe the result. They’re built to
            help you understand the concept — they’re digital models, not a replacement for every
            real laboratory.
          </p>
        </div>
      </div>

      <div className="container-page py-10 md:py-14">
        <div className="grid gap-4 md:grid-cols-2">
          {simulations.map((sim) => {
            const available = sim.status === "available";
            const CardInner = (
              <>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[0.75rem] font-medium tracking-[0.02em] text-ink-soft uppercase">{sim.subject}</span>
                  <span className={`inline-flex items-center rounded-[3px] px-2 py-0.5 text-[0.6875rem] font-medium ${available ? "bg-success-soft text-success" : "bg-paper-warm text-ink-soft border border-line"}`}>
                    {available ? "Available" : "Coming soon"}
                  </span>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[6px] bg-teal-soft text-teal">
                    <FlaskConical size={18} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-sans text-[1.0625rem] font-semibold tracking-normal text-ink">{sim.title}</h2>
                    <p className="mt-1.5 text-[0.9375rem] leading-[1.7] text-ink-muted">{sim.objective}</p>
                  </div>
                </div>
                <p className="mt-4 text-[0.875rem] leading-[1.7] text-ink-muted pl-12">{sim.description}</p>
                <div className="mt-5 flex items-center justify-between pl-12">
                  <span className="text-[0.75rem] text-ink-soft">{sim.duration}</span>
                  {available && (
                    <span className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal">
                      Open simulation
                      <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  )}
                </div>
              </>
            );

            if (available) {
              return (
                <Link
                  key={sim.slug}
                  href={`/practicals/${sim.slug}`}
                  className="group rounded-[6px] border border-line bg-white p-6 transition-colors duration-150 hover:border-line-strong"
                >
                  {CardInner}
                </Link>
              );
            }
            return (
              <div key={sim.slug} className="rounded-[6px] border border-line bg-paper-warm/50 p-6">
                {CardInner}
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-[6px] border border-line bg-paper-warm px-5 py-4">
          <p className="text-[0.875rem] leading-[1.7] text-ink-muted">
            <span className="font-medium text-ink">A note on simulations.</span> These are simplified digital models for learning. They help you build intuition, but real experiments can behave differently because of measurement limits, materials and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
