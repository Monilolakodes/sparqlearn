import type { Metadata } from "next";
import { Suspense } from "react";
import { TutorWorkspace } from "./tutor-workspace";

export const metadata: Metadata = {
  title: "AI Tutor",
  description:
    "Ask a question and get a personalised, step-by-step explanation. Free to try, no account needed.",
};

export default function LearnPage() {
  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[16ch]">
            Ask a question. Learn the method.
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-normal text-text-muted text-pretty">
            Ask the way you would ask a teacher. The AI Tutor explains step by step, uses examples, and helps you work through the parts that are still unclear.
          </p>
        </div>
      </div>
      <div className="container-page py-8 md:py-12">
        <Suspense
          fallback={
            <div className="rounded-md border border-line bg-surface p-10 text-center text-text-soft">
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
