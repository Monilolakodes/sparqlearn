import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { simulations } from "@/lib/data";
import { OhmsLawSim } from "./ohms-law-sim";
import { ProjectileSim } from "./projectile-sim";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return simulations.filter((s) => s.status === "available").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sim = simulations.find((s) => s.slug === slug);
  if (!sim) return { title: "Practical" };
  return { title: `${sim.title} — Practical`, description: sim.objective };
}

export default async function PracticalPage({ params }: Props) {
  const { slug } = await params;
  const sim = simulations.find((s) => s.slug === slug);
  if (!sim || sim.status !== "available") notFound();

  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-8 md:py-10">
          <Link href="/practicals" className="inline-flex items-center gap-1.5 text-[0.875rem] text-ink-muted hover:text-ink">
            <ArrowLeft size={14} aria-hidden="true" /> All practicals
          </Link>
          <p className="mt-5 font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">{sim.subject} · Virtual practical</p>
          <h1 className="mt-2 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[2.75rem] text-balance max-w-[22ch]">
            {sim.title}
          </h1>
          <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            {sim.objective}
          </p>
        </div>
      </div>

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            {slug === "ohms-law" && <OhmsLawSim />}
            {slug === "projectile-motion" && <ProjectileSim />}
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-[6px] border border-line bg-white p-5">
              <p className="text-[0.875rem] font-medium text-ink">Before you start</p>
              <ul className="mt-3 space-y-2.5 text-[0.875rem] leading-[1.65] text-ink-muted">
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Read the objective so you know what to look for.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Change one variable at a time and watch what happens.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Try to predict the result before you adjust the control.</span></li>
              </ul>
            </div>
            <div className="mt-4 rounded-[6px] border border-line bg-paper-warm p-5">
              <p className="text-[0.875rem] font-medium text-ink">About this simulation</p>
              <p className="mt-2 text-[0.875rem] leading-[1.65] text-ink-muted">
                This is a simplified digital model for learning. Real-world results can vary because of measurement, materials and conditions.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
