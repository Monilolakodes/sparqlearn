import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { subjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Topics",
  description: "Browse subjects and learn with clear, step-by-step explanations you can revisit at your own pace.",
};

export default function TopicsPage() {
  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Learn the topic, one clear step at a time.
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-normal text-text-muted text-pretty">
            Pick a subject, choose a topic, and work through a guided explanation at your own pace. When something is still unclear, take the question to the AI Tutor.
          </p>
        </div>
      </div>

      <div className="container-page py-12 md:py-16">
        <div className="space-y-10">
          {subjects.map((subject) => (
            <section key={subject.slug} id={subject.slug} className="scroll-mt-24">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between pb-4">
                <div>
                  <h2 className="font-serif text-xl text-text">{subject.name}</h2>
                  <p className="mt-1 text-base text-text-muted">{subject.description}</p>
                </div>
                <p className="text-sm text-text-soft">{subject.topics.length} topics</p>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subject.topics.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/topics/${subject.slug}/${topic.slug}`}
                    className="group rounded-md border border-line bg-surface p-6 hover:border-line-strong"
                  >
                    <h3 className="font-sans text-base font-semibold leading-normal text-text">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-base leading-normal text-text-muted">
                      {topic.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                      Open topic
                      <ArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-12 text-sm text-text-soft pt-6">
          More subjects and topics will be added based on curriculum coverage and review. Content shown here is for demonstration.
        </p>
      </div>
    </div>
  );
}
