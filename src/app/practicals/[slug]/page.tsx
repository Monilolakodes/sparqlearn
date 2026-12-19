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
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-8 md:py-12">
          <Link href="/practicals" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text">
            <ArrowLeft size={14} aria-hidden="true" /> All practicals
          </Link>
          <h1 className="mt-2 font-serif text-3xl text-balance max-w-[22ch]">
            {sim.title}
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-normal text-text-muted text-pretty">
            {sim.objective}
          </p>
        </div>
      </div>

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            {slug === "ohms-law" && <OhmsLawSim />}
            {slug === "projectile-motion" && <ProjectileSim />}
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-md border border-line bg-surface p-6">
              <p className="text-sm font-semibold text-text">Before you start</p>
              <ul className="mt-3 space-y-2 text-base leading-normal text-text-muted">
                <li className="flex gap-2"><span>Read the objective so you know what to look for.</span></li>
                <li className="flex gap-2"><span>Change one variable at a time and watch what happens.</span></li>
                <li className="flex gap-2"><span>Try to predict the result before you adjust the control.</span></li>
              </ul>
            </div>
            <div className="mt-4 rounded-md border border-line bg-surface-alt p-6">
              <p className="text-sm font-semibold text-text">About this simulation</p>
              <p className="mt-2 text-base leading-normal text-text-muted">
                This is a simplified digital model for learning. Real-world results can vary because of measurement, materials and conditions.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
