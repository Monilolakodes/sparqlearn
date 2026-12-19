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
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <div className="rounded-[6px] border border-line-strong bg-white p-6 sm:p-7">
            <p className="text-[0.875rem] font-medium text-ink">Set up a practice session</p>
            <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-muted">
              Pick a subject and topic, then work through the questions one by one.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="p-subject" className="block text-[0.8125rem] text-ink-muted mb-1.5">Subject</label>
                <select
                  id="p-subject"
                  value={subject}
                  onChange={(e) => { setSubject(e.target.value); setTopic("All topics"); }}
                  className="w-full rounded-[3px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] text-ink focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                >
                  {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="p-topic" className="block text-[0.8125rem] text-ink-muted mb-1.5">Topic</label>
                <select
                  id="p-topic"
                  value={safeTopic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-[3px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] text-ink focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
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
                className="inline-flex items-center gap-2 rounded-[3px] bg-teal px-5 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150 disabled:opacity-40 disabled:pointer-events-none"
              >
                Start practice
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <span className="text-[0.875rem] text-ink-muted">
                <span className="font-mono tabular-nums text-ink">{questions.length}</span> question{questions.length === 1 ? "" : "s"} in this set
              </span>
            </div>
            {questions.length === 0 && (
              <p className="mt-4 text-[0.875rem] text-ink-muted">No questions match this selection. Try a different subject or topic.</p>
            )}
          </div>
        </div>
        <aside className="lg:col-span-5">
          <div className="rounded-[6px] border border-line bg-paper-warm p-5">
            <p className="text-[0.875rem] font-medium text-ink">How practice works</p>
            <ul className="mt-3 space-y-2.5 text-[0.875rem] leading-[1.65] text-ink-muted">
              <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Answer one question at a time.</span></li>
              <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Check your answer to see the explanation.</span></li>
              <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Review your score at the end and retry any topic.</span></li>
            </ul>
            <p className="mt-4 text-[0.8125rem] text-ink-soft">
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
        <div className="rounded-[6px] border border-line-strong bg-white p-6 sm:p-8">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">Session complete</p>
          <h2 className="mt-4 font-serif text-[1.75rem] tracking-[-0.01em] text-ink">Your results</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <Stat label="Score" value={`${correctCount}/${questions.length}`} />
            <Stat label="Accuracy" value={`${percent}%`} />
            <Stat label="Answered" value={`${answeredCount}`} />
          </div>
          <p className="mt-6 text-[0.9375rem] leading-[1.75] text-ink-muted">
            {percent >= 80
              ? "Strong work. You understood most of these questions. Try a different topic to keep building."
              : percent >= 50
              ? "A decent start. Review the explanations for the ones you missed, then try the set again."
              : "This topic needs another pass. Read the explanation for each question, then revisit the topic lesson before retrying."}
          </p>

          <div className="mt-8 border-t border-line pt-6">
            <p className="text-[0.875rem] font-medium text-ink">Question review</p>
            <ul className="mt-4 space-y-3">
              {questions.map((q, i) => {
                const ok = answers[q.id] === q.answer;
                return (
                  <li key={q.id} className="flex items-start gap-3 text-[0.875rem]">
                    <span className="mt-0.5">
                      {ok ? <Check size={16} className="text-success" aria-label="Correct" /> : <X size={16} className="text-danger" aria-label="Incorrect" />}
                    </span>
                    <span className="text-ink-muted">
                      <span className="font-mono tabular-nums text-ink-soft mr-2">{i + 1}.</span>
                      <span className="text-ink">{q.topic}:</span> {ok ? "Correct" : `Correct answer was ${String.fromCharCode(65 + q.answer)}`}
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
              className="inline-flex items-center gap-2 rounded-[3px] bg-teal px-5 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150"
            >
              <RotateCcw size={15} aria-hidden="true" /> Try again
            </button>
            <button
              type="button"
              onClick={restart}
              className="inline-flex items-center gap-2 rounded-[3px] border border-line-strong px-5 py-2.5 text-[0.9375rem] font-medium text-ink hover:bg-paper-warm transition-colors duration-150"
            >
              Change topic
            </button>
            <Link href="/topics" className="inline-flex items-center gap-2 rounded-[3px] px-4 py-2.5 text-[0.9375rem] font-medium text-teal hover:text-teal-deep">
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
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-8">
        <div className="rounded-[6px] border border-line-strong bg-white p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.8125rem] text-ink-muted">
              Question <span className="font-mono tabular-nums text-ink">{index + 1}</span> of <span className="font-mono tabular-nums text-ink">{questions.length}</span>
            </p>
            <span className="inline-flex items-center rounded-[3px] bg-amber-soft px-2 py-0.5 text-[0.6875rem] font-medium text-[#7a5a12]">
              Practice question
            </span>
          </div>

          <div className="mt-4 h-1.5 w-full rounded-full bg-[#e7e9e8] overflow-hidden" aria-hidden="true">
            <div className="h-full bg-teal transition-[width] duration-200 ease-out" style={{ width: `${((index + (isRevealed ? 1 : 0)) / questions.length) * 100}%` }} />
          </div>

          <p className="mt-2 text-[0.75rem] text-ink-soft">{q.subject} · {q.topic}</p>

          <p className="mt-5 text-[1.125rem] leading-[1.75] text-ink font-medium max-w-[42rem]">{q.text}</p>

          <fieldset className="mt-6">
            <legend className="sr-only">Choose an answer</legend>
            <div className="space-y-2.5">
              {q.options.map((opt, i) => {
                const isPicked = selected === i;
                const showCorrect = isRevealed && i === q.answer;
                const showWrong = isRevealed && isPicked && !isCorrect;
                return (
                  <label
                    key={i}
                    className={cn(
                      "flex items-start gap-3 rounded-[3px] border px-4 py-3.5 text-[0.9375rem] transition-colors duration-150 cursor-pointer",
                      !isRevealed && isPicked && "border-teal bg-teal-soft text-ink",
                      !isRevealed && !isPicked && "border-line bg-paper hover:border-line-strong text-ink",
                      showCorrect && "border-[#b9d7cb] bg-success-soft text-ink",
                      showWrong && "border-[#e6c9c5] bg-danger-soft text-ink",
                      isRevealed && !showCorrect && !showWrong && "border-line bg-paper text-ink-soft",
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
                      className="mt-1 size-4 shrink-0 accent-[#1f4e4a]"
                    />
                    <span className="font-mono text-[0.8125rem] tabular-nums text-ink-soft pt-0.5">{String.fromCharCode(65 + i)}.</span>
                    <span className="leading-snug flex-1">{opt}</span>
                    {showCorrect && <span className="text-[0.75rem] font-medium text-success shrink-0">Correct answer</span>}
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
                className="inline-flex items-center rounded-[3px] bg-teal px-5 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150 disabled:opacity-40 disabled:pointer-events-none"
              >
                Check answer
              </button>
            ) : (
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-2 rounded-[3px] bg-teal px-5 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150"
              >
                {index < questions.length - 1 ? "Next question" : "See results"}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            )}
          </div>

          {isRevealed && (
            <div className={cn("mt-6 rounded-[6px] border px-5 py-4", isCorrect ? "border-[#b9d7cb] bg-success-soft" : "border-[#ead9a8] bg-amber-soft")}>
              <p className="text-[0.9375rem] font-medium text-ink">
                {isCorrect ? "Correct." : `Not quite. The correct answer is ${String.fromCharCode(65 + q.answer)}.`}
              </p>
              <p className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-muted">{q.explanation}</p>
            </div>
          )}
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="rounded-[6px] border border-line bg-paper-warm p-5">
          <p className="text-[0.875rem] font-medium text-ink">This session</p>
          <dl className="mt-4 space-y-3 text-[0.875rem]">
            <div className="flex justify-between gap-4"><dt className="text-ink-muted">Answered</dt><dd className="font-mono tabular-nums text-ink">{answeredCount}/{questions.length}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-muted">Correct</dt><dd className="font-mono tabular-nums text-ink">{correctCount}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-muted">Remaining</dt><dd className="font-mono tabular-nums text-ink">{questions.length - answeredCount}</dd></div>
          </dl>
          <button
            type="button"
            onClick={restart}
            className="mt-5 inline-flex items-center gap-2 text-[0.8125rem] font-medium text-ink-muted hover:text-ink transition-colors duration-150"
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
    <div className="rounded-[6px] border border-line bg-paper-warm p-4">
      <p className="text-[0.75rem] font-medium tracking-[0.02em] text-ink-soft uppercase">{label}</p>
      <p className="mt-2 font-mono text-[1.75rem] font-medium text-ink tabular-nums tracking-[-0.01em]">{value}</p>
    </div>
  );
}
