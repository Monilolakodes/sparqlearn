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
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-10 md:py-14">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
            AI Tutor
          </p>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[3rem] text-balance max-w-[16ch]">
            Ask a question. Get a clear explanation.
          </h1>
          <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            Type a topic or question the way you would ask a teacher. The tutor explains
            step by step and you can ask follow-ups. Check important answers with your
            teacher or textbook.
          </p>
        </div>
      </div>
      <div className="container-page py-8 md:py-10">
        <Suspense
          fallback={
            <div className="rounded-[6px] border border-line bg-white p-10 text-center text-ink-soft">
              Loading tutor…
            </div>
          }
        >
          <TutorWorkspace />
        </Suspense>
      </div>
    </div>
  );
}
