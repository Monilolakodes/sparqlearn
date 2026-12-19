import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeWorkspace } from "./practice-workspace";

export const metadata: Metadata = {
  title: "Practice Centre",
  description: "Practise by topic or take a mixed set. Get feedback on every answer and see what to revisit.",
};

export default function PracticePage() {
  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-10 md:py-14">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">Practice Centre</p>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[3rem] text-balance max-w-[18ch]">
            Practise. Check. Learn from the miss.
          </h1>
          <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            Choose a subject or topic, answer questions at your own pace, and read the explanation
            for every answer. This demo uses sample practice questions.
          </p>
        </div>
      </div>
      <div className="container-page py-8 md:py-12">
        <Suspense fallback={<p className="text-[0.9375rem] text-ink-muted">Loading practice…</p>}>
          <PracticeWorkspace />
        </Suspense>
      </div>
    </div>
  );
}
