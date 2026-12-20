import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamBrowser } from "./exam-browser";

export const metadata: Metadata = {
  title: "Exam Centre",
  description: "Practise for WAEC, JAMB/UTME and NECO with exam-style questions and clear explanations for every answer.",
};

export default function ExamPage() {
  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Practise for the exam. Understand the answer.
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-normal text-text-muted text-pretty">
            Choose WAEC, JAMB/UTME or NECO, pick a subject, and work through exam-style questions. Each answer includes an explanation so you can learn from every attempt.
          </p>
        </div>
      </div>
      <div className="container-page py-8 md:py-12">
        <Suspense fallback={<p className="text-base text-text-muted">Loading questions…</p>}>
          <ExamBrowser />
        </Suspense>
      </div>
    </div>
  );
}
