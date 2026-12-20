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
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-8 md:py-12">
          <Link href="/topics" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text">
            <ArrowLeft size={14} aria-hidden="true" /> All topics
          </Link>
          <h1 className="mt-2 font-serif text-3xl text-balance max-w-[20ch]">
            {topic.title}
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-normal text-text-muted text-pretty">
            {topic.summary}
          </p>
        </div>
      </div>

      <div className="container-page py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <TopicLesson subject={subject.name} topic={topic.title} summary={topic.summary} />
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-md border border-line bg-surface p-6 sticky top-24">
              <p className="text-sm font-semibold text-text">In this subject</p>
              <ul className="mt-4 space-y-1">
                {subject.topics.map((t) => {
                  const active = t.slug === topic.slug;
                  return (
                    <li key={t.slug}>
                      <Link
                        href={`/topics/${subject.slug}/${t.slug}`}
                        className={`flex items-start gap-2 rounded-sm px-3 py-2 text-sm leading-normal ${
                          active ? "bg-accent-soft text-accent font-semibold" : "text-text-muted hover:bg-surface-alt hover:text-text"
                        }`}
                        aria-current={active ? "page" : undefined}
                      >
                        <span className={`mt-1 size-2 shrink-0 rounded-sm ${active ? "bg-accent" : "bg-line-strong"}`} aria-hidden="true" />
                        {t.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-6 space-y-3">
                <ButtonLink href={`/learn?q=${encodeURIComponent(`Explain ${topic.title} in ${subject.name} for a secondary school student`)}`} variant="secondary" size="sm" className="w-full justify-center">
                  <MessageCircle size={15} aria-hidden="true" />
                  Ask the AI Tutor about this
                </ButtonLink>
                <ButtonLink href={`/practice?subject=${encodeURIComponent(subject.name)}&topic=${encodeURIComponent(topic.title)}`} variant="ghost" size="sm" className="w-full justify-center">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  Practise this topic
                </ButtonLink>
              </div>

              {next && (
                <div className="mt-6 pt-6">
                  <p className="text-xs text-text-soft">Next topic</p>
                  <Link href={`/topics/${subject.slug}/${next.slug}`} className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-strong">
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
