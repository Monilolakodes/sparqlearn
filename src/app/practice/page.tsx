import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeWorkspace } from "./practice-workspace";

export const metadata: Metadata = {
  title: "Practice Centre",
  description: "Practise by topic, get clear feedback on every answer, and see what to revisit next.",
};

export default function PracticePage() {
  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Practise with purpose. Learn from every answer.
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-normal text-text-muted text-pretty">
            Choose a subject or topic, answer at your own pace, and read the explanation after each question. The goal is not just a score — it is knowing what to fix next.
          </p>
        </div>
      </div>
      <div className="container-page py-8 md:py-12">
        <Suspense fallback={<p className="text-base text-text-muted">Loading practice…</p>}>
          <PracticeWorkspace />
        </Suspense>
      </div>
    </div>
  );
}
