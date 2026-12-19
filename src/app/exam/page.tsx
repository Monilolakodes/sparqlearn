import type { Metadata } from "next";
import { Suspense } from "react";
import { ExamBrowser } from "./exam-browser";

export const metadata: Metadata = {
  title: "Exam Centre",
  description: "Practise for WAEC, JAMB/UTME and NECO with questions organised by subject and exam.",
};

export default function ExamPage() {
  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Practise for the exam that matters to you.
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-normal text-text-muted text-pretty">
            Choose an exam, pick a subject, and work through practice questions. Every answer
            comes with an explanation. Questions are labelled by source.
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
