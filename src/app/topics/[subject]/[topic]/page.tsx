import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle, CheckCircle2 } from "lucide-react";
import { subjects } from "@/lib/data";
import { ButtonLink } from "@/components/ui";
import { TopicLesson } from "./topic-lesson";

type Props = { params: Promise<{ subject: string; topic: string }> };

export async function generateStaticParams() {
  return subjects.flatMap((s) => s.topics.map((t) => ({ subject: s.slug, topic: t.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subject: sSlug, topic: tSlug } = await params;
  const subject = subjects.find((s) => s.slug === sSlug);
  const topic = subject?.topics.find((t) => t.slug === tSlug);
  if (!subject || !topic) return { title: "Topic" };
  return { title: `${topic.title} — ${subject.name}`, description: topic.summary };
}

export default async function TopicPage({ params }: Props) {
  const { subject: sSlug, topic: tSlug } = await params;
  const subject = subjects.find((s) => s.slug === sSlug);
  const topic = subject?.topics.find((t) => t.slug === tSlug);
  if (!subject || !topic) notFound();

  const topicIndex = subject.topics.findIndex((t) => t.slug === tSlug);
  const next = subject.topics[topicIndex + 1];

  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-8 md:py-10">
          <Link href="/topics" className="inline-flex items-center gap-1.5 text-[0.875rem] text-ink-muted hover:text-ink">
            <ArrowLeft size={14} aria-hidden="true" /> All topics
          </Link>
          <p className="mt-5 font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">{subject.name}</p>
          <h1 className="mt-2 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[2.75rem] text-balance max-w-[20ch]">
            {topic.title}
          </h1>
          <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            {topic.summary}
          </p>
        </div>
      </div>

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <TopicLesson subject={subject.name} topic={topic.title} summary={topic.summary} />
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-[6px] border border-line bg-white p-5 sticky top-24">
              <p className="text-[0.875rem] font-medium text-ink">In this subject</p>
              <ul className="mt-4 space-y-1">
                {subject.topics.map((t) => {
                  const active = t.slug === topic.slug;
                  return (
                    <li key={t.slug}>
                      <Link
                        href={`/topics/${subject.slug}/${t.slug}`}
                        className={`flex items-start gap-2.5 rounded-[3px] px-3 py-2 text-[0.875rem] leading-snug transition-colors duration-150 ${
                          active ? "bg-teal-soft text-teal font-medium" : "text-ink-muted hover:bg-paper-warm hover:text-ink"
                        }`}
                        aria-current={active ? "page" : undefined}
                      >
                        <span className={`mt-1 size-1.5 shrink-0 rounded-full ${active ? "bg-teal" : "bg-line-strong"}`} aria-hidden="true" />
                        {t.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-line pt-5 space-y-3">
                <ButtonLink href={`/learn?q=${encodeURIComponent(`Explain ${topic.title} in ${subject.name} for a secondary school student`)}`} variant="secondary" size="sm" className="w-full justify-center">
                  <MessageCircle size={15} aria-hidden="true" />
                  Ask the tutor about this
                </ButtonLink>
                <ButtonLink href={`/practice?subject=${encodeURIComponent(subject.name)}&topic=${encodeURIComponent(topic.title)}`} variant="ghost" size="sm" className="w-full justify-center">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  Practise this topic
                </ButtonLink>
              </div>

              {next && (
                <div className="mt-6 border-t border-line pt-5">
                  <p className="text-[0.75rem] text-ink-soft">Next topic</p>
                  <Link href={`/topics/${subject.slug}/${next.slug}`} className="mt-1 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal hover:text-teal-deep">
                    {next.title} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
