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
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-4">
        <div className="rounded-[6px] border border-line bg-white p-5">
          <p className="text-[0.875rem] font-medium text-ink">Filter questions</p>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="exam-filter" className="block text-[0.8125rem] text-ink-muted mb-1.5">Exam</label>
              <select
                id="exam-filter"
                value={exam}
                onChange={(e) => { setExam(e.target.value); setActiveId(null); }}
                className="w-full rounded-[3px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] text-ink focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
              >
                {exams.map((ex) => <option key={ex} value={ex}>{ex === "All" ? "All exams" : ex}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="subject-filter" className="block text-[0.8125rem] text-ink-muted mb-1.5">Subject</label>
              <select
                id="subject-filter"
                value={subject}
                onChange={(e) => { setSubject(e.target.value); setActiveId(null); }}
                className="w-full rounded-[3px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] text-ink focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
              >
                {allSubjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-5 border-t border-line pt-4 text-[0.8125rem] text-ink-muted">
            <p><span className="font-mono tabular-nums text-ink">{filtered.length}</span> question{filtered.length === 1 ? "" : "s"}</p>
            {answeredCount > 0 && (
              <p className="mt-1"><span className="font-mono tabular-nums text-ink">{correctCount}/{answeredCount}</span> correct so far</p>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-[6px] border border-line bg-white overflow-hidden">
          <div className="px-4 py-3 border-b border-line bg-paper-warm/60">
            <p className="text-[0.8125rem] font-medium text-ink">Questions</p>
          </div>
          <ul className="max-h-[360px] overflow-y-auto">
            {filtered.length === 0 && (
              <li className="px-4 py-6 text-[0.875rem] text-ink-muted">No questions match this filter.</li>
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
                      "flex w-full items-start gap-3 px-4 py-3 text-left border-b border-line last:border-b-0 transition-colors duration-150",
                      isActive ? "bg-teal-soft" : "hover:bg-paper-warm"
                    )}
                  >
                    <span className="font-mono text-[0.75rem] text-ink-soft tabular-nums pt-0.5 w-5 shrink-0">{i + 1}</span>
                    <span className="flex-1 min-w-0">
                      <span className={cn("block text-[0.875rem] leading-snug", isActive ? "text-ink font-medium" : "text-ink-muted")}>
                        {q.subject}
                      </span>
                      <span className="block text-[0.75rem] text-ink-soft mt-0.5 truncate">{q.topic}</span>
                    </span>
                    {done ? (
                      correct ? <Check size={15} className="text-success shrink-0 mt-0.5" aria-label="Correct" /> : <X size={15} className="text-danger shrink-0 mt-0.5" aria-label="Incorrect" />
                    ) : (
                      <ChevronRight size={15} className="text-ink-soft shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mt-4 text-[0.75rem] leading-[1.7] text-ink-soft">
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
          <div className="rounded-[6px] border border-line bg-paper-warm p-8 text-center text-[0.9375rem] text-ink-muted">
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
    <div className="rounded-[6px] border border-line-strong bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.75rem]">
        <span className="font-medium text-ink">{q.exam}</span>
        <span className="text-ink-soft" aria-hidden="true">/</span>
        <span className="text-ink-muted">{q.subject}</span>
        <span className="text-ink-soft" aria-hidden="true">/</span>
        <span className="text-ink-muted">{q.topic}</span>
        <span className="ml-auto inline-flex items-center rounded-[3px] bg-amber-soft px-2 py-0.5 font-medium text-[#7a5a12]">
          {q.source === "verified" ? `Past question · ${q.year}` : "Practice question"}
        </span>
      </div>

      <p className="mt-6 text-[1.125rem] leading-[1.75] text-ink font-medium max-w-[42rem]">
        {q.text}
      </p>

      <fieldset className="mt-6">
        <legend className="sr-only">Choose an answer</legend>
        <div className="space-y-2.5">
          {q.options.map((opt, i) => {
            const isPicked = selected === i;
            const showCorrect = revealed && i === q.answer;
            const showWrong = revealed && isPicked && !isCorrect;
            return (
              <label
                key={i}
                className={cn(
                  "flex items-start gap-3 rounded-[3px] border px-4 py-3.5 text-[0.9375rem] transition-colors duration-150 cursor-pointer",
                  !revealed && isPicked && "border-teal bg-teal-soft text-ink",
                  !revealed && !isPicked && "border-line bg-paper hover:border-line-strong text-ink",
                  showCorrect && "border-[#b9d7cb] bg-success-soft text-ink",
                  showWrong && "border-[#e6c9c5] bg-danger-soft text-ink",
                  revealed && !showCorrect && !showWrong && "border-line bg-paper text-ink-soft",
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
                  className="mt-1 size-4 shrink-0 accent-[#1f4e4a]"
                />
                <span className="font-mono text-[0.8125rem] tabular-nums text-ink-soft pt-0.5">{String.fromCharCode(65 + i)}.</span>
                <span className="leading-snug flex-1">{opt}</span>
                {showCorrect && <span className="text-[0.75rem] font-medium text-success shrink-0">Correct answer</span>}
                {showWrong && <span className="text-[0.75rem] font-medium text-danger shrink-0">Your answer</span>}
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
            className="inline-flex items-center rounded-[3px] bg-teal px-5 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150 disabled:opacity-40 disabled:pointer-events-none"
          >
            Check answer
          </button>
        ) : (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-[3px] border border-line-strong px-4 py-2.5 text-[0.875rem] font-medium text-ink hover:bg-paper-warm transition-colors duration-150"
          >
            <RotateCcw size={14} aria-hidden="true" /> Try again
          </button>
        )}
        {!revealed && selected === undefined && (
          <p className="text-[0.8125rem] text-ink-soft">Choose an option to check your answer.</p>
        )}
      </div>

      {revealed && (
        <div className={cn("mt-6 rounded-[6px] border px-5 py-4", isCorrect ? "border-[#b9d7cb] bg-success-soft" : "border-[#ead9a8] bg-amber-soft")}>
          <p className="text-[0.9375rem] font-medium text-ink">
            {isCorrect ? "Correct." : `Not quite. The correct answer is ${String.fromCharCode(65 + q.answer)}.`}
          </p>
          <p className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-muted">
            {q.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
