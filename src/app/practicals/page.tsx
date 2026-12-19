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
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Try the experiment. See the idea.
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-normal text-text-muted text-pretty">
            These simulations let you change variables and observe the result. They’re built to
            help you understand the concept — they’re digital models, not a replacement for every
            real laboratory.
          </p>
        </div>
      </div>

      <div className="container-page py-12 md:py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {simulations.map((sim) => {
            const available = sim.status === "available";
            const CardInner = (
              <>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-text-soft">{sim.subject}</span>
                  <span className={`inline-flex items-center rounded-sm px-2 py-1 text-xs font-semibold ${available ? "bg-success-soft text-success" : "bg-surface-alt text-text-soft border border-line"}`}>
                    {available ? "Available" : "Coming soon"}
                  </span>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <div className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                    <FlaskConical size={18} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-sans text-lg font-semibold text-text">{sim.title}</h2>
                    <p className="mt-2 text-base leading-normal text-text-muted">{sim.objective}</p>
                  </div>
                </div>
                <p className="mt-4 text-base leading-normal text-text-muted pl-12">{sim.description}</p>
                <div className="mt-6 flex items-center justify-between pl-12">
                  <span className="text-xs text-text-soft">{sim.duration}</span>
                  {available && (
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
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
                  className="group rounded-md border border-line bg-surface p-6 hover:border-line-strong"
                >
                  {CardInner}
                </Link>
              );
            }
            return (
              <div key={sim.slug} className="rounded-md border border-line bg-surface-alt/50 p-6">
                {CardInner}
              </div>
            );
          })}
        </div>

        <div className="mt-12 rounded-md border border-line bg-surface-alt px-6 py-4">
          <p className="text-sm leading-normal text-text-muted">
            <span className="font-semibold text-text">A note on simulations.</span> These are simplified digital models for learning. They help you build intuition, but real experiments can behave differently because of measurement limits, materials and conditions.
          </p>
        </div>
      </div>
    </div>
  );
}
