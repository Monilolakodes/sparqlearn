import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { subjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Topics",
  description: "Browse subjects and topics. Learn step by step with clear explanations.",
};

export default function TopicsPage() {
  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-10 md:py-14">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">Learning topics</p>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[3rem] text-balance max-w-[18ch]">
            Study by subject, one topic at a time.
          </h1>
          <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            Pick a subject, choose a topic, and work through a clear explanation at your own pace.
            These are the subjects available in this demo.
          </p>
        </div>
      </div>

      <div className="container-page py-10 md:py-14">
        <div className="space-y-10">
          {subjects.map((subject) => (
            <section key={subject.slug} id={subject.slug} className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-line pb-4">
                <div>
                  <h2 className="font-serif text-[1.5rem] tracking-[-0.01em] text-ink">{subject.name}</h2>
                  <p className="mt-1 text-[0.9375rem] text-ink-muted">{subject.description}</p>
                </div>
                <p className="text-[0.8125rem] text-ink-soft">{subject.topics.length} topics</p>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subject.topics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/topics/${subject.slug}/${topic.slug}`}
                    className="group rounded-[6px] border border-line bg-white p-5 transition-colors duration-150 hover:border-line-strong"
                  >
                    <h3 className="font-sans text-[1rem] font-semibold leading-snug tracking-normal text-ink">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-[0.875rem] leading-[1.65] text-ink-muted">
                      {topic.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-[0.8125rem] font-medium text-teal">
                      Open topic
                      <ArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-12 text-[0.8125rem] text-ink-soft border-t border-line pt-6">
          More subjects and topics will be added based on curriculum coverage and review. Content shown here is for demonstration.
        </p>
      </div>
    </div>
  );
}
