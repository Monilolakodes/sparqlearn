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
      "Ask in plain language and get a step-by-step explanation, a worked example, and a follow-up that checks your understanding.",
    href: "/learn",
    note: "Free to try",
  },
  {
    icon: BookOpen,
    title: "Guided topics",
    description:
      "Learn by subject and topic with explanations that break difficult ideas into clear steps you can revisit at your own pace.",
    href: "/topics",
    note: "Six subjects available",
  },
  {
    icon: FlaskConical,
    title: "Virtual practicals",
    description:
      "Test practical concepts by changing variables and seeing the result, so the idea makes sense before you memorise it.",
    href: "/practicals",
    note: "Interactive simulations",
  },
  {
    icon: GraduationCap,
    title: "Exam centre",
    description:
      "Practise WAEC, JAMB and NECO-style questions with explanations that show why an answer is right or wrong.",
    href: "/exam",
    note: "WAEC, JAMB and NECO",
  },
  {
    icon: CheckCircle2,
    title: "Practice centre",
    description:
      "Work through topic quizzes and mixed sets, learn from mistakes, and see which areas need another pass.",
    href: "/practice",
    note: "Feedback on every answer",
  },
  {
    icon: BarChart3,
    title: "Your progress",
    description:
      "See where you are strong and which topics need more attention when you sign in.",
    href: "/account",
    note: "With an account",
  },
];

const howItWorks = [
  {
    title: "Ask or pick a topic",
    description: "Type a question the way you would ask a teacher, or choose a subject and topic to study.",
  },
  {
    title: "Get a clear explanation",
    description: "The tutor breaks the idea into steps, shows a worked example, and answers follow-up questions until it makes sense.",
  },
  {
    title: "Practise and improve",
    description: "Try exam-style questions, learn from each answer, and focus your next session on the topics that need work.",
  },
];

export default function Home() {
  const featuredTopics = subjects
    .flatMap((s) => s.topics.slice(0, 1).map((t) => ({ ...t, subject: s.name, subjectSlug: s.slug })))
    .slice(0, 4);

  return (
    <div>
      <section className="bg-bg">
        <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:gap-12 md:py-24">
          <div className="md:col-span-7">
            <h1 className="max-w-[13ch] text-4xl text-text">
              From confusion to <span className="pen-mark">understanding</span>.
            </h1>
            <p className="mt-8 max-w-[54ch] text-lg leading-normal text-text-muted text-pretty">
              studysparq is an AI learning engine for Nigerian students. Ask a difficult question,
              get an explanation that fits how you learn, and practise for WAEC, JAMB and NECO with feedback that shows what to improve next.
            </p>
            <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href="/learn" className="w-full sm:w-auto">
                Ask the AI Tutor
                <ArrowRight size={16} aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/exam" variant="secondary" className="w-full sm:w-auto">
                Practise exam questions
              </ButtonLink>
            </div>
            <p className="mt-8 max-w-[52ch] text-base leading-normal text-text-muted">
              Free to start. No account needed for Starter. Important answers should still be checked against your teacher, textbook, or syllabus.
            </p>
          </div>

          <div className="md:col-span-5 md:pt-4">
            <div className="rounded-lg border border-line bg-surface p-6">
              <h2 className="text-xl text-text">Ask the AI Tutor</h2>
              <p className="mt-2 text-base leading-normal text-text-muted">
                Pick a question to see how studysparq breaks a topic into clear, workable steps.
              </p>
              <div className="mt-6 space-y-2">
                {[
                  "Explain photosynthesis like I’m in SS2",
                  "How do I solve quadratic equations?",
                  "What is Newton’s second law?",
                ].map((q) => (
                  <Link
                    key={q}
                    href={`/learn?q=${encodeURIComponent(q)}`}
                    className="group flex min-h-11 items-start justify-between gap-4 rounded-sm border border-line bg-bg px-4 py-3 text-base text-text hover:border-accent hover:bg-accent-soft active:bg-surface-deep"
                  >
                    <span className="leading-normal">{q}</span>
                    <ArrowRight
                      size={16}
                      className="mt-1 shrink-0 text-text-soft transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
              <p className="mt-6 text-base leading-normal text-text-muted">
                Ask follow-ups, request worked examples, and keep going until the idea clicks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-alt py-6">
        <div className="container-page max-w-[110ch]">
          <p className="text-sm leading-normal text-text-muted">
            Free to start, with no account needed for Starter. Built for WAEC, JAMB and NECO. Practice questions are labelled by source, and verified past questions will show their year.
          </p>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <h2 className="max-w-[18ch] text-3xl text-text">One place to learn, practise, and improve.</h2>
            </div>
            <div className="md:col-span-5">
              <p className="max-w-[52ch] text-lg leading-normal text-text-muted text-pretty">
                Each part of studysparq supports a real study moment: making sense of a topic, practising exam questions, or testing an idea in a practical.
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
                  className="group flex min-h-11 flex-col bg-surface p-6 hover:bg-bg active:bg-surface-alt"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-sm border border-line bg-bg text-text-soft group-hover:border-accent group-hover:text-accent">
                      <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <span className="text-xs text-text-soft">{p.note}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-text">{p.title}</h3>
                  <p className="mt-2 text-base leading-normal text-text-muted">{p.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text group-hover:text-accent">
                    Open
                    <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-alt">
        <div className="container-page">
          <div className="grid gap-12 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <h2 className="text-3xl text-balance">A study loop that keeps you moving.</h2>
              <p className="mt-4 text-lg leading-normal text-text-muted text-pretty">
                Start with one question. Leave with a clearer next step.
              </p>
            </div>
            <div className="md:col-span-8">
              <ol className="grid gap-8 sm:grid-cols-3">
                {howItWorks.map((item) => (
                  <li key={item.title}>
                    <h3 className="text-lg font-semibold text-text">{item.title}</h3>
                    <p className="mt-2 text-base leading-normal text-text-muted">{item.description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-3xl text-balance">Start with the topic in front of you.</h2>
              <p className="mt-3 max-w-[52ch] text-lg leading-normal text-text-muted">
                Explore a topic with guided explanations you can come back to. More subjects and lessons are added as they are reviewed.
              </p>
            </div>
            <Link href="/topics" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-text hover:text-accent active:text-accent">
              All subjects <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTopics.map((t) => (
              <Link
                key={`${t.subjectSlug}-${t.slug}`}
                href={`/topics/${t.subjectSlug}/${t.slug}`}
                className="group flex min-h-11 flex-col rounded-md border border-line bg-bg p-6 hover:border-accent hover:bg-accent-soft active:bg-surface-deep"
              >
                <p className="text-xs text-text-soft">{t.subject}</p>
                <h3 className="mt-3 text-base font-semibold leading-normal text-text">{t.title}</h3>
                <p className="mt-2 text-base leading-normal text-text-muted">{t.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text group-hover:text-accent">
                  Study this topic
                  <ArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-page grid gap-12 md:grid-cols-12 md:gap-12 items-start">
          <div className="md:col-span-5">
            <h2 className="text-3xl text-balance">Practise for the exam. Learn from every answer.</h2>
            <p className="mt-4 text-lg leading-normal text-text-muted text-pretty">
              Work through WAEC, JAMB and NECO-style questions by subject. Each answer comes with a clear explanation, so mistakes become part of your revision.
            </p>
            <p className="mt-6 text-base text-text-muted">WAEC, JAMB / UTME and NECO.</p>
            <div className="mt-8">
              <ButtonLink href="/exam" variant="secondary">
                Go to exam centre
                <ArrowRight size={15} aria-hidden="true" />
              </ButtonLink>
            </div>
            <p className="mt-6 max-w-[52ch] text-base leading-normal text-text-soft">
              Practice questions are clearly labelled. Verified past questions will show their source and year.
            </p>
          </div>
          <div className="md:col-span-7">
            <SampleQuestionCard />
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[56ch]">
              <h2 className="text-3xl text-balance">See the concept in action.</h2>
              <p className="mt-4 text-lg leading-normal text-text-muted text-pretty">
                Change the variables, watch what happens, and connect the result to the theory. These simulations are digital models for learning, not a replacement for every real lab.
              </p>
            </div>
            <Link href="/practicals" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-text hover:text-accent active:text-accent">
              All practicals <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {simulations.slice(0, 2).map((sim) => (
              <Link
                key={sim.slug}
                href={`/practicals/${sim.slug}`}
                className="group flex min-h-11 flex-col rounded-md border border-line bg-bg p-6 hover:border-accent hover:bg-accent-soft active:bg-surface-deep"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-text-soft">{sim.subject}</span>
                  <span className="text-xs text-text-soft tabular-nums">{sim.duration}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-text">{sim.title}</h3>
                <p className="mt-2 text-base leading-normal text-text-muted max-w-[52ch]">{sim.objective}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text group-hover:text-accent">
                  Open simulation
                  <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface-alt">
        <div className="container-page">
          <div className="grid gap-8 rounded-md border border-line bg-surface p-6 sm:p-8 md:grid-cols-12 md:items-end md:gap-12">
            <div className="md:col-span-7">
              <h2 className="text-3xl text-balance">Start free. Get more support when you need it.</h2>
              <p className="mt-4 max-w-[56ch] text-lg leading-normal text-text-muted text-pretty">
                Starter gives you free access with no account. Premium costs <span className="font-semibold text-text tabular-nums">₦24,000</span> and includes broader learning access with an account. Contact the team to arrange it.
              </p>
            </div>
            <div className="md:col-span-5 md:flex md:justify-end md:pb-1">
              <div className="flex w-full flex-col gap-3 sm:flex-row md:w-auto md:min-w-[220px] md:flex-col">
                <ButtonLink href="/pricing" variant="secondary" className="w-full justify-center">
                  See plans
                </ButtonLink>
                <ButtonLink href="/contact?plan=premium" className="w-full justify-center">
                  Contact Team
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-page">
          <div className="max-w-[60ch]">
            <h2 className="text-3xl text-balance">
              Bring one hard question. Start there.
            </h2>
            <p className="mt-6 text-lg leading-normal text-text-muted text-pretty max-w-[52ch]">
              A useful study session can be short. Ask one question, understand the answer, and build from there.
            </p>
            <div className="mt-8">
              <ButtonLink href="/learn">
                Ask the AI Tutor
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
    <div className="rounded-md border border-line bg-surface p-6 sm:p-8">
      <p className="text-sm text-text-muted">
        {q.exam}, {q.subject}, {q.topic}. <span className="font-semibold text-text">Practice question.</span>
      </p>
      <p className="mt-6 text-lg font-semibold leading-normal text-text max-w-[52ch]">{q.text}</p>
      <ul className="mt-6 space-y-2">
        {q.options.map((opt, i) => {
          const isCorrect = i === q.answer;
          return (
            <li
              key={opt}
              className={`flex items-start gap-3 rounded-sm border px-4 py-4 text-base ${
                isCorrect
                  ? "border-success bg-success-soft text-text"
                  : "border-line bg-bg text-text-muted"
              }`}
            >
              <span className={`text-sm tabular-nums pt-1 ${isCorrect ? "text-success" : "text-text-soft"}`}>
                {String.fromCharCode(65 + i)}.
              </span>
              <span className="leading-normal flex-1">{opt}</span>
              {isCorrect && (
                <span className="text-xs font-semibold text-success shrink-0 pt-1">Correct answer</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-6 rounded-sm border border-line bg-surface-alt px-6 py-4">
        <p className="text-sm font-semibold text-text">Why this is correct</p>
        <p className="mt-2 text-base leading-normal text-text-muted">{q.explanation}</p>
      </div>
    </div>
  );
}
