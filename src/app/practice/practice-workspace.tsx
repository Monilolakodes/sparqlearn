"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, X, RotateCcw, ArrowRight } from "lucide-react";
import { sampleQuestions } from "@/lib/data";
import { cn } from "@/lib/utils";
import Link from "next/link";

const subjects = ["All subjects", ...Array.from(new Set(sampleQuestions.map((q) => q.subject)))];

export function PracticeWorkspace() {
  const sp = useSearchParams();
  const initialSubject = sp.get("subject") || "All subjects";
  const initialTopic = sp.get("topic") || "All topics";

  const [subject, setSubject] = useState(subjects.includes(initialSubject) ? initialSubject : "All subjects");
  const topicsForSubject = useMemo(() => {
    const pool = subject === "All subjects" ? sampleQuestions : sampleQuestions.filter((q) => q.subject === subject);
    return ["All topics", ...Array.from(new Set(pool.map((q) => q.topic)))];
  }, [subject]);
  const [topic, setTopic] = useState(topicsForSubject.includes(initialTopic) ? initialTopic : "All topics");

  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    return sampleQuestions.filter((q) => {
      if (subject !== "All subjects" && q.subject !== subject) return false;
      if (topic !== "All topics" && q.topic !== topic) return false;
      return true;
    });
  }, [subject, topic]);

  const current = questions[index];
  const answeredCount = questions.filter((q) => revealed[q.id]).length;
  const correctCount = questions.filter((q) => revealed[q.id] && answers[q.id] === q.answer).length;

  function start() {
    setStarted(true);
    setIndex(0);
    setAnswers({});
    setRevealed({});
    setFinished(false);
  }
  function pick(optionIndex: number) {
    if (!current || revealed[current.id]) return;
    setAnswers((a) => ({ ...a, [current.id]: optionIndex }));
  }
  function check() {
    if (!current || answers[current.id] === undefined) return;
    setRevealed((r) => ({ ...r, [current.id]: true }));
  }
  function next() {
    if (index < questions.length - 1) setIndex((i) => i + 1);
    else setFinished(true);
  }
  function restart() {
    setStarted(false);
    setIndex(0);
    setAnswers({});
    setRevealed({});
    setFinished(false);
  }

  // keep topic valid when subject changes
  const safeTopic = topicsForSubject.includes(topic) ? topic : "All topics";

  if (!started) {
    return (
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-8">
            <p className="text-sm font-semibold text-text">Set up a practice session</p>
            <p className="mt-2 text-base leading-normal text-text-muted">
              Pick a subject and topic, then work through the questions one by one.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="p-subject" className="block text-sm text-text-muted mb-2">Subject</label>
                <select
                  id="p-subject"
                  value={subject}
                  onChange={(e) => { setSubject(e.target.value); setTopic("All topics"); }}
                  className="w-full rounded-sm border border-line-strong bg-bg px-3 py-3 text-base text-text"
                >
                  {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="p-topic" className="block text-sm text-text-muted mb-2">Topic</label>
                <select
                  id="p-topic"
                  value={safeTopic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-sm border border-line-strong bg-bg px-3 py-3 text-base text-text"
                >
                  {topicsForSubject.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={start}
                disabled={questions.length === 0}
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-base font-semibold text-surface hover:bg-accent-strong disabled:opacity-40 disabled:pointer-events-none"
              >
                Start practice session
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <span className="text-sm text-text-muted">
                <span className="font-sans tabular-nums text-text">{questions.length}</span> question{questions.length === 1 ? "" : "s"} in this set
              </span>
            </div>
            {questions.length === 0 && (
              <p className="mt-4 text-sm text-text-muted">No questions match this selection. Try a different subject or topic.</p>
            )}
          </div>
        </div>
        <aside className="lg:col-span-5">
          <div className="rounded-md border border-line bg-surface-alt p-6">
            <p className="text-sm font-semibold text-text">How practice works</p>
            <ul className="mt-3 space-y-2 text-base leading-normal text-text-muted">
              <li className="flex gap-2"><span>Answer one question at a time.</span></li>
              <li className="flex gap-2"><span>Check your answer to see the explanation.</span></li>
              <li className="flex gap-2"><span>Review your score at the end and retry any topic.</span></li>
            </ul>
            <p className="mt-4 text-sm text-text-soft">
              This demo uses a small set of sample practice questions. A full release would include broader verified coverage.
            </p>
          </div>
        </aside>
      </div>
    );
  }

  if (finished) {
    const percent = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;
    return (
      <div className="max-w-[44rem]">
        <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-8">
          <h2 className="mt-4 font-serif text-2xl text-text">Your results</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Stat label="Score" value={`${correctCount}/${questions.length}`} />
            <Stat label="Accuracy" value={`${percent}%`} />
            <Stat label="Answered" value={`${answeredCount}`} />
          </div>
          <p className="mt-6 text-base leading-normal text-text-muted">
            {percent >= 80
              ? "Strong work. You understood most of these questions. Try a different topic to keep building."
              : percent >= 50
              ? "A decent start. Review the explanations for the ones you missed, then try the set again."
              : "This topic needs another pass. Read the explanation for each question, then revisit the topic lesson before retrying."}
          </p>

          <div className="mt-8 pt-6">
            <p className="text-sm font-semibold text-text">Question review</p>
            <ul className="mt-4 space-y-3">
              {questions.map((q, i) => {
                const ok = answers[q.id] === q.answer;
                return (
                  <li key={q.id} className="flex items-start gap-3 text-sm">
                    <span className="mt-1">
                      {ok ? <Check size={16} className="text-success" aria-label="Correct" /> : <X size={16} className="text-danger" aria-label="Incorrect" />}
                    </span>
                    <span className="text-text-muted">
                      <span className="font-sans tabular-nums text-text-soft mr-2">{i + 1}.</span>
                      <span className="text-text">{q.topic}:</span> {ok ? "Correct" : `Correct answer was ${String.fromCharCode(65 + q.answer)}`}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-base font-semibold text-surface hover:bg-accent-strong"
            >
              <RotateCcw size={15} aria-hidden="true" /> Try again
            </button>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-6 py-3 text-base font-semibold text-text hover:bg-surface-alt"
            >
              Change topic
            </button>
            <Link href="/topics" className="inline-flex items-center gap-2 rounded-sm px-4 py-3 text-base font-semibold text-accent hover:text-accent-strong">
              Go to topics
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // question view
  const q = current;
  const selected = answers[q.id];
  const isRevealed = !!revealed[q.id];
  const isCorrect = selected === q.answer;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-8">
        <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-muted">
              Question <span className="font-sans tabular-nums text-text">{index + 1}</span> of <span className="font-sans tabular-nums text-text">{questions.length}</span>
            </p>
            <span className="inline-flex items-center rounded-sm bg-notice px-2 py-1 text-xs font-semibold text-notice-text">
              Practice question
            </span>
          </div>

          <div className="mt-4 h-2 w-full rounded-sm bg-line overflow-hidden" aria-hidden="true">
            <div
              className="h-full w-full origin-left bg-accent transition-transform duration-200 ease-out"
              style={{ transform: `scaleX(${(index + (isRevealed ? 1 : 0)) / questions.length})` }}
            />
          </div>

          <p className="mt-2 text-xs text-text-soft">{q.subject}, {q.topic}</p>

          <p className="mt-6 text-lg leading-normal text-text font-semibold max-w-[42rem]">{q.text}</p>

          <fieldset className="mt-6">
            <legend className="sr-only">Choose an answer</legend>
            <div className="space-y-2">
              {q.options.map((opt, i) => {
                const isPicked = selected === i;
                const showCorrect = isRevealed && i === q.answer;
                const showWrong = isRevealed && isPicked && !isCorrect;
                return (
                  <label
                    key={i}
                    className={cn(
                      "flex items-start gap-3 rounded-sm border px-4 py-4 text-base cursor-pointer",
                      !isRevealed && isPicked && "border-accent bg-accent-soft text-text",
                      !isRevealed && !isPicked && "border-line bg-bg hover:border-line-strong text-text",
                      showCorrect && "border-success bg-success-soft text-text",
                      showWrong && "border-danger bg-danger-soft text-text",
                      isRevealed && !showCorrect && !showWrong && "border-line bg-bg text-text-soft",
                      isRevealed && "cursor-default"
                    )}
                  >
                    <input
                      type="radio"
                      name={`pq-${q.id}`}
                      value={i}
                      checked={isPicked}
                      onChange={() => pick(i)}
                      disabled={isRevealed}
                      className="mt-1 size-4 shrink-0 accent-accent"
                    />
                    <span className="font-sans text-sm tabular-nums text-text-soft pt-1">{String.fromCharCode(65 + i)}.</span>
                    <span className="leading-normal flex-1">{opt}</span>
                    {showCorrect && <span className="text-xs font-semibold text-success shrink-0">Correct answer</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {!isRevealed ? (
              <button
                type="button"
                onClick={check}
                disabled={selected === undefined}
                className="inline-flex items-center rounded-sm bg-accent px-6 py-3 text-base font-semibold text-surface hover:bg-accent-strong disabled:opacity-40 disabled:pointer-events-none"
              >
                Check answer
              </button>
            ) : (
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-6 py-3 text-base font-semibold text-surface hover:bg-accent-strong"
              >
                {index < questions.length - 1 ? "Next question" : "See results"}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          {isRevealed && (
            <div className={cn("mt-6 rounded-md border px-6 py-4", isCorrect ? "border-success bg-success-soft" : "border-notice bg-notice")}>
              <p className="text-base font-semibold text-text">
                {isCorrect ? "Correct." : `Not quite. The correct answer is ${String.fromCharCode(65 + q.answer)}.`}
              </p>
              <p className="mt-2 text-base leading-normal text-text-muted">{q.explanation}</p>
            </div>
          )}
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="rounded-md border border-line bg-surface-alt p-6">
          <p className="text-sm font-semibold text-text">This session</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-text-muted">Answered</dt><dd className="font-sans tabular-nums text-text">{answeredCount}/{questions.length}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-text-muted">Correct</dt><dd className="font-sans tabular-nums text-text">{correctCount}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-text-muted">Remaining</dt><dd className="font-sans tabular-nums text-text">{questions.length - answeredCount}</dd></div>
          </dl>
          <button
            type="button"
            onClick={restart}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text-muted hover:text-text"
          >
            <RotateCcw size={13} aria-hidden="true" /> End session
          </button>
        </div>
      </aside>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-line bg-surface-alt p-4">
      <p className="text-xs font-semibold text-text-soft">{label}</p>
      <p className="mt-2 font-sans text-2xl font-semibold text-text tabular-nums">{value}</p>
    </div>
  );
}
