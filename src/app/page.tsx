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
      "Explore practical concepts by changing variables and seeing what happens â€” before or after the lab.",
    href: "/practicals",
    note: "Interactive simulations",
  },
  {
    icon: GraduationCap,
    title: "Exam centre",
    description:
      "Practise with questions built around WAEC, JAMB/UTME and NECO. See the answer and the reason behind it.",
    href: "/exam",
    note: "WAEC Â· JAMB Â· NECO",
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
      "See where youâ€™re strong and which topics need another look. Available when you sign in.",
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
  const featuredTopics = subjects
    .flatMap((s) => s.topics.slice(0, 1).map((t) => ({ ...t, subject: s.name, subjectSlug: s.slug })))
    .slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-paper">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 72% 30%, rgba(26, 92, 86, 0.14) 0%, transparent 68%), radial-gradient(ellipse 35% 35% at 8% 75%, rgba(184, 121, 26, 0.08) 0%, transparent 70%), linear-gradient(180deg, #fbfaf6 0%, #f2f5f3 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(22,34,33,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,34,33,0.028) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="container-page relative grid gap-12 py-16 md:grid-cols-12 md:gap-10 md:py-24 lg:py-28">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cfe0dc] bg-white/75 px-3 py-1.5 backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-teal" aria-hidden="true" />
              <p className="font-mono text-[0.625rem] font-medium tracking-[0.12em] uppercase text-teal">
                For WAEC, JAMB &amp; NECO preparation
              </p>
            </div>
            <h1 className="mt-7 max-w-[11ch] font-serif text-[2.9rem] leading-[1.04] tracking-[-0.035em] text-ink sm:text-[3.75rem] md:text-[4.5rem] text-balance">
              Understand the topic.
              <span className="block text-teal">Not just the answer.</span>
            </h1>
            <p className="mt-7 max-w-[34rem] text-[1.0625rem] leading-[1.85] text-ink-muted text-pretty">
              SparqLearn is a learning space where you can ask questions, get clear explanations,
              practise for WAEC, JAMB and NECO, and explore practicals. Free to start, no
              account needed.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/learn" className="w-full sm:w-auto">
                Start learning free
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/exam" variant="secondary" className="w-full sm:w-auto bg-white/70">
                Browse exam questions
              </ButtonLink>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8125rem] text-ink-muted">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-teal" aria-hidden="true" />
                No sign-up for Starter
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-teal" aria-hidden="true" />
                Real explanations, not just scores
              </span>
            </div>
          </div>

          <div className="md:col-span-5 md:pt-6">
            <div className="rounded-[8px] border border-line-strong bg-white/95 p-5 sm:p-6 shadow-[0_1px_2px_rgba(19,33,32,0.05),0_18px_44px_rgba(19,33,32,0.08)] backdrop-blur-sm">
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[0.6875rem] font-medium tracking-[0.1em] uppercase text-ink-soft">
                  Try asking the tutor
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-2.5 py-1 text-[0.6875rem] font-medium text-teal">
                  <span className="size-1.5 rounded-full bg-[#3a9a7a]" aria-hidden="true" />
                  AI tutor
                </span>
              </div>
              <div className="mt-5 space-y-2.5">
                {[
                  "Explain photosynthesis like Iâ€™m in SS2",
                  "How do I solve quadratic equations?",
                  "What is Newtonâ€™s second law?",
                ].map((q) => (
                  <Link
                    key={q}
                    href={`/learn?q=${encodeURIComponent(q)}`}
                    className="group flex items-start justify-between gap-4 rounded-[6px] border border-line bg-[#fbfbf9] px-4 py-3.5 text-[0.9375rem] text-ink transition-[border-color,background-color,transform] duration-150 hover:border-[#b7cfc9] hover:bg-teal-soft/40"
                  >
                    <span className="leading-[1.55]">{q}</span>
                    <ArrowRight
                      size={16}
                      className="mt-0.5 shrink-0 text-ink-soft transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-teal"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex items-start gap-3 border-t border-line pt-5">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-[6px] bg-teal text-white">
                  <MessageCircle size={16} aria-hidden="true" />
                </div>
                <p className="text-[0.8125rem] leading-[1.7] text-ink-muted">
                  <span className="font-medium text-ink">Step-by-step explanations.</span> Ask follow-ups, get worked examples, and practise what you learn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="border-b border-line bg-paper-warm/70">
        <div className="container-page flex flex-wrap gap-x-8 gap-y-3 py-4">
          {[
            { text: "Free to start", tone: "teal" as const },
            { text: "No account needed for Starter", tone: "teal" as const },
            { text: "Built around WAEC, JAMB & NECO", tone: "teal" as const },
            { text: "Practice questions labelled by source", tone: "amber" as const },
          ].map((item) => (
            <span key={item.text} className="flex items-center gap-2.5 text-[0.8125rem] text-ink-muted">
              <span
                className={`inline-block size-1.5 rounded-full ${item.tone === "amber" ? "bg-amber" : "bg-teal"}`}
                aria-hidden="true"
              />
              {item.text}
            </span>
          ))}
        </div>
      </div>

      {/* What you can do */}
      <section className="section-pad border-b border-line">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
                What you can do here
              </p>
              <h2 className="mt-4 font-serif text-[2rem] leading-[1.12] tracking-[-0.02em] sm:text-[2.5rem] text-balance max-w-[14ch]">
                One place to learn, practise, and prepare.
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-[1rem] leading-[1.8] text-ink-muted max-w-[34rem] text-pretty md:pb-1">
                Each part is built around a real study task â€” understanding a topic, working
                through exam questions, or testing an idea in a practical.
              </p>
            </div>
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
                    <div className="flex size-10 items-center justify-center rounded-[3px] border border-line bg-white text-teal group-hover:border-[#c8d8d5] group-hover:bg-teal-soft transition-colors duration-150">
                      <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[0.625rem] tracking-[0.04em] text-ink-soft uppercase">{p.note}</span>
                  </div>
                  <h3 className="mt-6 font-sans text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-muted">
                    {p.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal">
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
      <section className="section-pad border-b border-line bg-paper-warm/60">
        <div className="container-page">
          <div className="grid gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
                How it works
              </p>
              <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.25rem] text-balance">
                A simple study loop.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.8] text-ink-muted text-pretty">
                You donâ€™t need to set up a classroom or a timetable. Start with one question.
              </p>
            </div>
            <div className="md:col-span-8">
              <ol className="space-y-0">
                {howItWorks.map((item, i) => (
                  <li
                    key={item.step}
                    className={`flex gap-6 py-7 ${i !== 0 ? "border-t border-line" : ""}`}
                  >
                    <span className="font-mono text-[0.75rem] tracking-[0.06em] text-teal tabular-nums pt-1">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-sans text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-muted max-w-[36rem]">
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
              <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
                Subjects and topics
              </p>
              <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.25rem] text-balance">
                Start with what youâ€™re studying.
              </h2>
            </div>
            <Link href="/topics" className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal hover:text-teal-deep transition-colors duration-150">
              See all subjects <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTopics.map((t) => (
              <Link
                key={`${t.subjectSlug}-${t.slug}`}
                href={`/topics/${t.subjectSlug}/${t.slug}`}
                className="group rounded-[6px] border border-line bg-white p-5 transition-[border-color,box-shadow] duration-150 hover:border-line-strong hover:shadow-[0_1px_2px_rgba(22,34,33,0.04),0_8px_20px_rgba(22,34,33,0.03)]"
              >
                <p className="font-mono text-[0.625rem] font-medium tracking-[0.1em] text-ink-soft uppercase">
                  {t.subject}
                </p>
                <h3 className="mt-3 font-sans text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-ink">
                  {t.title}
                </h3>
                <p className="mt-2 text-[0.875rem] leading-[1.7] text-ink-muted">
                  {t.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-teal">
                  Study this topic
                  <ArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Exam + sample question */}
      <section className="section-pad border-b border-line bg-[#f1f4f3]">
        <div className="container-page grid gap-10 md:grid-cols-12 md:gap-12 items-start">
          <div className="md:col-span-5">
            <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
              Exam preparation
            </p>
            <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.25rem] text-balance">
              Practise the way the exam asks.
            </h2>
            <p className="mt-4 text-[1rem] leading-[1.8] text-ink-muted text-pretty">
              Work through questions by subject and exam type. After each answer you see a
              plain explanation â€” so a wrong answer becomes something you understand.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["WAEC", "JAMB / UTME", "NECO"].map((exam) => (
                <span
                  key={exam}
                  className="inline-flex items-center rounded-[3px] border border-line-strong bg-white/70 px-3 py-1.5 font-mono text-[0.6875rem] font-medium tracking-[0.04em] text-ink-muted"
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
            <p className="mt-5 text-[0.8125rem] leading-[1.75] text-ink-soft max-w-[30rem]">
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
              <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
                Virtual practicals
              </p>
              <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.25rem] text-balance">
                Try the experiment, see the idea.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.8] text-ink-muted text-pretty">
                Change the variables, watch the result, and read what it means. Simulations are digital models â€” useful for learning, not a replacement for every real lab.
              </p>
            </div>
            <Link href="/practicals" className="inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal hover:text-teal-deep shrink-0 transition-colors duration-150">
              All practicals <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {simulations.slice(0, 2).map((sim) => (
              <Link
                key={sim.slug}
                href={`/practicals/${sim.slug}`}
                className="group rounded-[6px] border border-line bg-white p-6 transition-[border-color,box-shadow] duration-150 hover:border-line-strong hover:shadow-[0_1px_2px_rgba(22,34,33,0.04),0_8px_20px_rgba(22,34,33,0.03)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[0.625rem] font-medium tracking-[0.1em] text-ink-soft uppercase">{sim.subject}</span>
                  <span className="font-mono text-[0.6875rem] text-ink-soft tabular-nums">{sim.duration}</span>
                </div>
                <h3 className="mt-4 font-sans text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">
                  {sim.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-muted max-w-[34rem]">
                  {sim.objective}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-teal">
                  Open simulation
                  <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="section-pad border-b border-line bg-paper-warm/60">
        <div className="container-page">
          <div className="grid gap-8 rounded-[6px] border border-line bg-white p-6 sm:p-8 md:grid-cols-12 md:items-end md:gap-10">
            <div className="md:col-span-7">
              <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
                Pricing
              </p>
              <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.25rem] text-balance">
                Start free. Go further when youâ€™re ready.
              </h2>
              <p className="mt-4 text-[1rem] leading-[1.8] text-ink-muted max-w-[36rem] text-pretty">
                The Starter plan is free and works without an account. Premium gives you
                expanded access for <span className="font-medium text-ink tabular-nums">â‚¦24,000</span>. To get Premium, youâ€™ll create an account and contact our team.
              </p>
            </div>
            <div className="md:col-span-5 md:flex md:justify-end md:pb-1">
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-stretch md:min-w-[220px]">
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
          <div className="max-w-[40rem]">
            <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">
              Get started
            </p>
            <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] tracking-[-0.02em] sm:text-[2.75rem] text-balance">
              Pick one topic and start there.
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty max-w-[34rem]">
              A good study session doesnâ€™t have to be long. Ask one question, understand it, then practise it.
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

function SampleQuestionCard() {
  const q = sampleQuestions[0];
  return (
    <div className="rounded-[6px] border border-line-strong bg-white p-5 sm:p-7 shadow-[0_1px_2px_rgba(22,34,33,0.04),0_12px_32px_rgba(22,34,33,0.04)]">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-[0.6875rem] font-medium tracking-[0.06em] text-ink uppercase">{q.exam}</span>
        <span className="text-ink-soft/60" aria-hidden="true">/</span>
        <span className="text-[0.8125rem] text-ink-muted">{q.subject}</span>
        <span className="text-ink-soft/60" aria-hidden="true">/</span>
        <span className="text-[0.8125rem] text-ink-muted">{q.topic}</span>
        <span className="ml-auto inline-flex items-center rounded-[3px] border border-[#ead9a8] bg-amber-soft px-2 py-1 font-mono text-[0.625rem] font-medium tracking-[0.04em] text-[#7a5a12] uppercase">
          Practice question
        </span>
      </div>
      <p className="mt-6 text-[1.125rem] leading-[1.75] text-ink font-medium max-w-[38rem]">
        {q.text}
      </p>
      <ul className="mt-6 space-y-2.5">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          return (
            <li
              key={opt}
              className={`flex items-start gap-3 rounded-[3px] border px-4 py-3.5 text-[0.9375rem] ${
                isCorrect
                  ? "border-[#b9d7cb] bg-success-soft text-ink"
                  : "border-line bg-[#fbfbf8] text-ink-muted"
              }`}
            >
              <span className={`font-mono text-[0.75rem] tabular-nums pt-0.5 ${isCorrect ? "text-success" : "text-ink-soft"}`}>
                {String.fromCharCode(65 + i)}.
              </span>
              <span className="leading-snug flex-1">{opt}</span>
              {isCorrect && (
                <span className="text-[0.6875rem] font-medium tracking-[0.02em] text-success shrink-0 pt-0.5">Correct answer</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-5 rounded-[3px] border border-line bg-paper-warm/70 px-5 py-4">
        <p className="font-mono text-[0.625rem] font-medium tracking-[0.1em] uppercase text-ink-soft">Why this is correct</p>
        <p className="mt-2.5 text-[0.9375rem] leading-[1.75] text-ink-muted">
          {q.explanation}
        </p>
      </div>
    </div>
  );
}



