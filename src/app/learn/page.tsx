import type { Metadata } from "next";
import { Suspense } from "react";
import { TutorWorkspace } from "./tutor-workspace";

export const metadata: Metadata = {
  title: "AI Tutor",
  description:
    "Ask a question and get a clear, step-by-step explanation. Free to try, no account needed.",
};

export default function LearnPage() {
  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm">
        <div className="container-page py-10 md:py-14">
          <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
            AI Tutor
          </p>
          <h1 className="mt-3 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.75rem] text-balance max-w-[18ch]">
            Ask a question. Get a clear explanation.
          </h1>
          <p className="mt-4 max-w-[38rem] text-[1.0625rem] leading-[1.75] text-ink-muted text-pretty">
            Type a topic or question the way you would ask a teacher. The tutor explains
            step by step and you can ask follow-ups. This is a demo tutor for the Starter
            experience.
          </p>
        </div>
      </div>
      <div className="container-page py-8 md:py-10">
        <Suspense fallback={<div className="text-[0.9375rem] text-ink-muted">Loading tutor…</div>}>
          <TutorWorkspace />
        </Suspense>
      </div>
    </div>
  );
}
