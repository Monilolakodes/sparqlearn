import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  GraduationCap,
  MessageCircle,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { subjects, simulations, sampleQuestions } from "@/lib/data";

const pillars = [
  {
    icon: MessageCircle,
    title: "AI Tutor",
    description:
      "Ask a question in plain language. Get a clear explanation, a worked example, and a follow-up question to check you understood.",
    href: "/learn",
    note: "Free to try",
  },
  {
    icon: BookOpen,
    title: "Guided topics",
    description:
      "Learn by subject and topic, with explanations broken into steps you can follow at your own pace.",
    href: "/topics",
    note: "6 subjects at launch",
  },
  {
    icon: FlaskConical,
    title: "Virtual practicals",
    description:
      "Explore practical concepts by changing variables and seeing what happens — before or after the lab.",
    href: "/practicals",
    note: "Interactive simulations",
  },
  {
    icon: GraduationCap,
    title: "Exam centre",
    description:
      "Practise with questions built around WAEC, JAMB/UTME and NECO. See the answer and the reason behind it.",
    href: "/exam",
    note: "WAEC · JAMB · NECO",
  },
  {
    icon: CheckCircle2,
    title: "Practice centre",
    description:
      "Work through topic quizzes and mixed sets. Review what you got wrong and try again.",
    href: "/practice",
    note: "Feedback on every answer",
  },
  {
    icon: BarChart3,
    title: "Your progress",
    description:
      "See where you’re strong and which topics need another look. Available when you sign in.",
    href: "/account",
    note: "With an account",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Ask or pick a topic",
    description:
      "Type a question like you would ask a teacher, or choose a subject and topic to study.",
  },
  {
    step: "02",
    title: "Learn the idea, not just the answer",
    description:
      "Read a step-by-step explanation, see a worked example, and ask follow-up questions until it makes sense.",
  },
  {
    step: "03",
    title: "Practise and see what to revisit",
    description:
      "Try questions, check your answers, and focus your next session on the topics that need work.",
  },
];

export default function Home() {
  const featuredTopics = subjects.flatMap((s) =>
    s.topics.slice(0, 1).map((t) => ({ ...t, subject: s.name, subjectSlug: s.slug }))
  ).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line bg-paper">
        <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24">
          <div className="md:col-span-7">
            <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
              For secondary school and exam preparation
            </p>
            <h1 className="mt-5 max-w-[14ch] font-serif text-[2.5rem] leading-[1.08] tracking-[-0.02em] text-ink sm:text-[3.25rem] md:text-[3.75rem] text-balance">
              Understand the topic. Not just the answer.
            </h1>
            <p className="mt-6 max-w-[36rem] text-[1.0625rem] leading-[1.75] text-ink-muted text-pretty">
              Sabi is a learning space where you can ask questions, get clear explanations,
              practise for WAEC, JAMB and NECO, and explore practicals. Free to start, no
              account needed.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/learn" className="w-full sm:w-auto">
                Start learning free
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/exam" variant="secondary" className="w-full sm:w-auto">
                Browse exam questions
              </ButtonLink>
            </div>
            <p className="mt-5 text-[0.8125rem] text-ink-soft">
              No sign-up for the free tier. Premium is available by enquiry.
            </p>
          </div>

          <div className="md:col-span-5 md:pt-6">
            <div className="rounded-[8px] border border-line-strong bg-white p-5 sm:p-6">
              <p className="text-[0.8125rem] font-medium text-ink-muted">Try asking</p>
              <div className="mt-4 space-y-2">
                {[
                  "Explain photosynthesis like I’m in SS2",
                  "How do I solve quadratic equations?",
                  "What is Newton’s second law?",
                ].map((q) => (
                  <Link
                    key={q}
                    href={`/learn?q=${encodeURIComponent(q)}`}
                    className="group flex items-start justify-between gap-4 rounded-[4px] border border-line bg-paper px-4 py-3 text-[0.9375rem] text-ink transition-colors duration-150 hover:border-line-strong hover:bg-paper-warm"
                  >
                    <span className="leading-snug">{q}</span>
                    <ArrowRight
                      size={16}
                      className="mt-0.5 shrink-0 text-ink-soft transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                <div className="flex size-8 items-center justify-center rounded-full bg-teal-soft text-teal">
                  <MessageCircle size={16} aria-hidden="true" />
                </div>
                <p className="text-[0.8125rem] leading-relaxed text-ink-muted">
                  The tutor explains step by step and asks follow-up questions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-b border-line bg-paper-warm">
        <div className="container-page flex flex-wrap gap-x-8 gap-y-3 py-4 text-[0.8125rem] text-ink-muted">
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-teal" aria-hidden="true" />
            Free to start
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-teal" aria-hidden="true" />
            No account needed for Starter
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-teal" aria-hidden="true" />
            Built around WAEC, JAMB &amp; NECO
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block size-1.5 rounded-full bg-amber" aria-hidden="true" />
            Practice questions are labelled by source
          </span>
        </div>
      </div>

      {/* What you can do */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <div className="max-w-[40rem]">
            <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
              What you can do here
            </p>
            <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.15] tracking-[-0.015em] sm:text-[2.125rem] text-balance">
              One place to learn, practise, and prepare.
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.75] text-ink-muted max-w-[38rem] text-pretty">
              Each part is built around a real study task — understanding a topic, working
              through exam questions, or testing an idea in a practical.
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <Link
                  key={p.title}
                  href={p.href}
                  className="group flex flex-col bg-paper p-6 transition-colors duration-150 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-10 items-center justify-center rounded-[6px] bg-teal-soft text-teal">
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <span className="text-[0.75rem] text-ink-soft">{p.note}</span>
                  </div>
                  <h3 className="mt-5 font-sans text-[1.0625rem] font-semibold tracking-normal text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-muted">
                    {p.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal">
                    Open
                    <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-pad border-b border-line bg-paper-warm">
        <div className="container-page">
          <div className="grid gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
                How it works
              </p>
              <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.2] tracking-[-0.015em] sm:text-[2rem] text-balance">
                A simple study loop.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.75] text-ink-muted text-pretty">
                You don’t need to set up a classroom or a timetable. Start with one question.
              </p>
            </div>
            <div className="md:col-span-8">
              <ol className="space-y-0">
                {howItWorks.map((item, i) => (
                  <li
                    key={item.step}
                    className={cnRow("flex gap-5 py-6", i !== 0 && "border-t border-line")}
                  >
                    <span className="font-mono text-[0.8125rem] text-teal tabular-nums pt-1">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-sans text-[1.0625rem] font-semibold tracking-normal text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-muted max-w-[34rem]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Topics preview */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
                Subjects and topics
              </p>
              <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.2] tracking-[-0.015em] sm:text-[2rem] text-balance">
                Start with what you’re studying.
              </h2>
            </div>
            <Link href="/topics" className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-teal hover:text-teal-deep">
              See all subjects <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTopics.map((t) => (
              <Link
                key={`${t.subjectSlug}-${t.slug}`}
                href={`/topics/${t.subjectSlug}/${t.slug}`}
                className="group rounded-[6px] border border-line bg-white p-5 transition-colors duration-150 hover:border-line-strong"
              >
                <p className="text-[0.75rem] font-medium tracking-[0.02em] text-ink-soft uppercase">
                  {t.subject}
                </p>
                <h3 className="mt-3 font-sans text-[1rem] font-semibold leading-snug tracking-normal text-ink">
                  {t.title}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-[1.65] text-ink-muted">
                  {t.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-[0.8125rem] font-medium text-teal">
                  Study this topic
                  <ArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Exam + sample question */}
      <section className="section-pad border-b border-line bg-[#f3f5f4]">
        <div className="container-page grid gap-10 md:grid-cols-12 md:gap-12 items-start">
          <div className="md:col-span-5">
            <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
              Exam preparation
            </p>
            <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.2] tracking-[-0.015em] sm:text-[2rem] text-balance">
              Practise the way the exam asks.
            </h2>
            <p className="mt-4 text-[1rem] leading-[1.75] text-ink-muted text-pretty">
              Work through questions by subject and exam type. After each answer you see a
              plain explanation — so a wrong answer becomes something you understand.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["WAEC", "JAMB / UTME", "NECO"].map((exam) => (
                <span
                  key={exam}
                  className="inline-flex items-center rounded-[4px] border border-line-strong bg-white px-3 py-1.5 text-[0.8125rem] font-medium text-ink"
                >
                  {exam}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <ButtonLink href="/exam" variant="secondary">
                Go to Exam Centre
                <ArrowRight size={15} aria-hidden="true" />
              </ButtonLink>
            </div>
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-ink-soft max-w-[30rem]">
              Practice questions are clearly labelled. Verified past questions will show their source and year.
            </p>
          </div>
          <div className="md:col-span-7">
            <SampleQuestionCard />
          </div>
        </div>
      </section>

      {/* Practicals preview */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[36rem]">
              <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
                Virtual practicals
              </p>
              <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.2] tracking-[-0.015em] sm:text-[2rem] text-balance">
                Try the experiment, see the idea.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.75] text-ink-muted text-pretty">
                Change the variables, watch the result, and read what it means. Simulations are digital models — useful for learning, not a replacement for every real lab.
              </p>
            </div>
            <Link href="/practicals" className="inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-teal hover:text-teal-deep shrink-0">
              All practicals <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {simulations.slice(0, 2).map((sim) => (
              <Link
                key={sim.slug}
                href={`/practicals/${sim.slug}`}
                className="group rounded-[6px] border border-line bg-white p-6 transition-colors duration-150 hover:border-line-strong"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[0.75rem] font-medium tracking-[0.02em] text-ink-soft uppercase">{sim.subject}</span>
                  <span className="text-[0.75rem] text-ink-soft">{sim.duration}</span>
                </div>
                <h3 className="mt-3 font-sans text-[1.0625rem] font-semibold tracking-normal text-ink">
                  {sim.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-muted">
                  {sim.objective}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal">
                  Open simulation
                  <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="section-pad border-b border-line bg-paper-warm">
        <div className="container-page">
          <div className="grid gap-8 rounded-[8px] border border-line bg-white p-6 sm:p-8 md:grid-cols-12 md:items-center md:gap-10">
            <div className="md:col-span-7">
              <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-teal">
                Pricing
              </p>
              <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.2] tracking-[-0.015em] sm:text-[2rem] text-balance">
                Start free. Go further when you’re ready.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.75] text-ink-muted max-w-[36rem] text-pretty">
                The Starter plan is free and works without an account. Premium gives you
                expanded access for <span className="font-medium text-ink tabular-nums">₦24,000</span>. To get Premium, you’ll create an account and contact our team.
              </p>
            </div>
            <div className="md:col-span-5 md:flex md:justify-end">
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch">
                <ButtonLink href="/pricing" className="justify-center">
                  See plans
                </ButtonLink>
                <ButtonLink href="/contact?plan=premium" variant="secondary" className="justify-center">
                  Contact team
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-pad">
        <div className="container-page">
          <div className="max-w-[38rem]">
            <h2 className="font-serif text-[1.75rem] leading-[1.2] tracking-[-0.015em] sm:text-[2.125rem] text-balance">
              Pick one topic and start there.
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-[1.75] text-ink-muted text-pretty">
              A good study session doesn’t have to be long. Ask one question, understand it, then practise it.
            </p>
            <div className="mt-8">
              <ButtonLink href="/learn">
                Start learning free
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function cnRow(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

function SampleQuestionCard() {
  const q = sampleQuestions[0];
  return (
    <div className="rounded-[8px] border border-line-strong bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.75rem]">
        <span className="font-medium text-ink">{q.exam}</span>
        <span className="text-ink-soft" aria-hidden="true">/</span>
        <span className="text-ink-muted">{q.subject}</span>
        <span className="text-ink-soft" aria-hidden="true">/</span>
        <span className="text-ink-muted">{q.topic}</span>
        <span className="ml-auto inline-flex items-center rounded-[3px] bg-amber-soft px-2 py-0.5 font-medium text-[#7a5a12]">
          Practice question
        </span>
      </div>
      <p className="mt-5 text-[1.0625rem] leading-[1.7] text-ink font-medium">
        {q.text}
      </p>
      <ul className="mt-5 space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          return (
            <li
              key={opt}
              className={cnRow(
                "flex items-start gap-3 rounded-[4px] border px-4 py-3 text-[0.9375rem]",
                isCorrect
                  ? "border-[#b9d7cb] bg-success-soft text-ink"
                  : "border-line bg-paper text-ink-muted"
              )}
            >
              <span className={cnRow("font-mono text-[0.8125rem] tabular-nums pt-0.5", isCorrect ? "text-success" : "text-ink-soft")}>
                {String.fromCharCode(65 + i)}.
              </span>
              <span className="leading-snug">{opt}</span>
              {isCorrect && (
                <span className="ml-auto text-[0.75rem] font-medium text-success shrink-0">Correct answer</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-5 rounded-[4px] border border-line bg-paper-warm px-4 py-4">
        <p className="text-[0.8125rem] font-medium text-ink">Why this is correct</p>
        <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-muted">
          {q.explanation}
        </p>
      </div>
    </div>
  );
}
