"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Check, X, ChevronRight, RotateCcw } from "lucide-react";
import { sampleQuestions, type Question } from "@/lib/data";
import { cn } from "@/lib/utils";

const exams = ["All", "WAEC", "JAMB/UTME", "NECO"] as const;
const allSubjects = ["All subjects", ...Array.from(new Set(sampleQuestions.map((q) => q.subject)))];

export function ExamBrowser() {
  const sp = useSearchParams();
  const initialExam = sp.get("exam");
  const mapped = initialExam === "JAMB" ? "JAMB/UTME" : initialExam;
  const [exam, setExam] = useState<string>(exams.includes(mapped as typeof exams[number]) ? (mapped as string) : "All");
  const [subject, setSubject] = useState("All subjects");
  const [activeId, setActiveId] = useState<string | null>(sampleQuestions[0]?.id ?? null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    return sampleQuestions.filter((q) => {
      if (exam !== "All" && q.exam !== exam) return false;
      if (subject !== "All subjects" && q.subject !== subject) return false;
      return true;
    });
  }, [exam, subject]);

  const active = filtered.find((q) => q.id === activeId) || filtered[0] || null;

  function pick(q: Question, optionIndex: number) {
    if (revealed[q.id]) return;
    setAnswers((a) => ({ ...a, [q.id]: optionIndex }));
  }
  function reveal(q: Question) {
    if (answers[q.id] === undefined) return;
    setRevealed((r) => ({ ...r, [q.id]: true }));
  }
  function resetQuestion(q: Question) {
    setAnswers((a) => { const n = { ...a }; delete n[q.id]; return n; });
    setRevealed((r) => { const n = { ...r }; delete n[q.id]; return n; });
  }

  const answeredCount = filtered.filter((q) => revealed[q.id]).length;
  const correctCount = filtered.filter((q) => revealed[q.id] && answers[q.id] === q.answer).length;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <div className="rounded-md border border-line bg-surface p-6">
          <p className="text-sm font-semibold text-text">Filter questions</p>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="exam-filter" className="block text-sm text-text-muted mb-2">Exam</label>
              <select
                id="exam-filter"
                value={exam}
                onChange={(e) => { setExam(e.target.value); setActiveId(null); }}
                className="w-full rounded-sm border border-line-strong bg-bg px-3 py-3 text-base text-text"
              >
                {exams.map((ex) => <option key={ex} value={ex}>{ex === "All" ? "All exams" : ex}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="subject-filter" className="block text-sm text-text-muted mb-2">Subject</label>
              <select
                id="subject-filter"
                value={subject}
                onChange={(e) => { setSubject(e.target.value); setActiveId(null); }}
                className="w-full rounded-sm border border-line-strong bg-bg px-3 py-3 text-base text-text"
              >
                {allSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-6 pt-4 text-sm text-text-muted">
            <p><span className="font-sans tabular-nums text-text">{filtered.length}</span> question{filtered.length === 1 ? "" : "s"}</p>
            {answeredCount > 0 && (
              <p className="mt-1"><span className="font-sans tabular-nums text-text">{correctCount}/{answeredCount}</span> correct so far</p>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-md border border-line bg-surface overflow-hidden">
          <div className="px-4 py-3 bg-surface-alt/60">
            <p className="text-sm font-semibold text-text">Questions</p>
          </div>
          <ul className="max-h-[360px] overflow-y-auto">
            {filtered.length === 0 && (
              <li className="px-4 py-6 text-sm text-text-muted">No questions match this filter.</li>
            )}
            {filtered.map((q, i) => {
              const isActive = active?.id === q.id;
              const done = revealed[q.id];
              const correct = done && answers[q.id] === q.answer;
              return (
                <li key={q.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(q.id)}
                    className={cn(
                      "flex w-full items-start gap-3 px-4 py-3 text-left",
                      isActive ? "bg-accent-soft" : "hover:bg-surface-alt"
                    )}
                  >
                    <span className="font-sans text-xs text-text-soft tabular-nums pt-1 w-5 shrink-0">{i + 1}</span>
                    <span className="flex-1 min-w-0">
                      <span className={cn("block text-sm leading-normal", isActive ? "text-text font-semibold" : "text-text-muted")}>
                        {q.subject}
                      </span>
                      <span className="block text-xs text-text-soft mt-1 truncate">{q.topic}</span>
                    </span>
                    {done ? (
                      correct ? <Check size={15} className="text-success shrink-0 mt-1" aria-label="Correct" /> : <X size={15} className="text-danger shrink-0 mt-1" aria-label="Incorrect" />
                    ) : (
                      <ChevronRight size={15} className="text-text-soft shrink-0 mt-1" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-4 text-xs leading-normal text-text-soft">
          These are sample practice questions for demonstration. Verified past questions will show their source and year.
        </p>
      </div>

      <div className="lg:col-span-8">
        {active ? (
          <QuestionCard
            key={active.id}
            question={active}
            selected={answers[active.id]}
            revealed={!!revealed[active.id]}
            onPick={(i) => pick(active, i)}
            onReveal={() => reveal(active)}
            onReset={() => resetQuestion(active)}
          />
        ) : (
          <div className="rounded-md border border-line bg-surface-alt p-8 text-center text-base text-text-muted">
            Select a question to begin.
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionCard({
  question: q,
  selected,
  revealed,
  onPick,
  onReveal,
  onReset,
}: {
  question: Question;
  selected: number | undefined;
  revealed: boolean;
  onPick: (i: number) => void;
  onReveal: () => void;
  onReset: () => void;
}) {
  const isCorrect = selected === q.answer;

  return (
    <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <span className="font-semibold text-text">{q.exam}</span>
        <span className="text-text-soft" aria-hidden="true">/</span>
        <span className="text-text-muted">{q.subject}</span>
        <span className="text-text-soft" aria-hidden="true">/</span>
        <span className="text-text-muted">{q.topic}</span>
        <span className="ml-auto inline-flex items-center rounded-sm bg-notice px-2 py-1 font-semibold text-notice-text">
          {q.source === "verified" ? `Past question from ${q.year}` : "Practice question"}
        </span>
      </div>

      <p className="mt-6 text-lg leading-normal text-text font-semibold max-w-[42rem]">
        {q.text}
      </p>

      <fieldset className="mt-6">
        <legend className="sr-only">Choose an answer</legend>
        <div className="space-y-2">
          {q.options.map((opt, i) => {
            const isPicked = selected === i;
            const showCorrect = revealed && i === q.answer;
            const showWrong = revealed && isPicked && !isCorrect;
            return (
              <label
                key={i}
                className={cn(
                  "flex items-start gap-3 rounded-sm border px-4 py-4 text-base cursor-pointer",
                  !revealed && isPicked && "border-accent bg-accent-soft text-text",
                  !revealed && !isPicked && "border-line bg-bg hover:border-line-strong text-text",
                  showCorrect && "border-success bg-success-soft text-text",
                  showWrong && "border-danger bg-danger-soft text-text",
                  revealed && !showCorrect && !showWrong && "border-line bg-bg text-text-soft",
                  revealed && "cursor-default"
                )}
              >
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  value={i}
                  checked={isPicked}
                  onChange={() => onPick(i)}
                  disabled={revealed}
                  className="mt-1 size-4 shrink-0 accent-accent"
                />
                <span className="font-sans text-sm tabular-nums text-text-soft pt-1">{String.fromCharCode(65 + i)}.</span>
                <span className="leading-normal flex-1">{opt}</span>
                {showCorrect && <span className="text-xs font-semibold text-success shrink-0">Correct answer</span>}
                {showWrong && <span className="text-xs font-semibold text-danger shrink-0">Your answer</span>}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {!revealed ? (
          <button
            type="button"
            onClick={onReveal}
            disabled={selected === undefined}
            className="inline-flex items-center rounded-sm bg-accent px-6 py-3 text-base font-semibold text-surface hover:bg-accent-strong disabled:opacity-40 disabled:pointer-events-none"
          >
            Check answer
          </button>
        ) : (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-sm border border-line-strong px-4 py-3 text-sm font-semibold text-text hover:bg-surface-alt"
          >
            <RotateCcw size={14} aria-hidden="true" /> Try again
          </button>
        )}
        {!revealed && selected === undefined && (
          <p className="text-sm text-text-soft">Choose an option to check your answer.</p>
        )}
      </div>

      {revealed && (
        <div className={cn("mt-6 rounded-md border px-6 py-4", isCorrect ? "border-success bg-success-soft" : "border-notice bg-notice")}>
          <p className="text-base font-semibold text-text">
            {isCorrect ? "Correct." : `Not quite. The correct answer is ${String.fromCharCode(65 + q.answer)}.`}
          </p>
          <p className="mt-2 text-base leading-normal text-text-muted">
            {q.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
