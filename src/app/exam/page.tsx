import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamBrowser } from "./exam-browser";

export const metadata: Metadata = {
  title: "Exam Centre",
  description: "Practise for WAEC, JAMB/UTME and NECO with questions organised by subject and exam.",
};

export default function ExamPage() {
  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm">
        <div className="container-page py-10 md:py-14">
          <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">Exam Centre</p>
          <h1 className="mt-3 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.75rem] text-balance max-w-[18ch]">
            Practise for the exam that matters to you.
          </h1>
          <p className="mt-4 max-w-[40rem] text-[1.0625rem] leading-[1.75] text-ink-muted text-pretty">
            Choose an exam, pick a subject, and work through practice questions. Every answer
            comes with an explanation. Questions are labelled by source.
          </p>
        </div>
      </div>
      <div className="container-page py-8 md:py-12">
        <Suspense fallback={<p className="text-[0.9375rem] text-ink-muted">Loading questions…</p>}>
          <ExamBrowser />
        </Suspense>
      </div>
    </div>
  );
}
