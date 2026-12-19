"use client";

import { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

type LessonSection = {
  heading: string;
  body: string[];
  example?: { label: string; text: string };
};

function getLesson(subject: string, topic: string, summary: string): { intro: string; sections: LessonSection[]; check: { question: string; options: string[]; answer: number; explanation: string } } {
  // A small set of hand-written lessons for key topics; others get a sensible structured fallback.
  const key = `${subject}::${topic}`.toLowerCase();

  if (key.includes("quadratic")) {
    return {
      intro: "Quadratic equations show up in exam questions a lot. Once you recognise the pattern, they become routine.",
      sections: [
        {
          heading: "What a quadratic equation is",
          body: [
            "A quadratic equation has the form ax² + bx + c = 0, where a is not zero. The highest power of x is 2 — that’s what makes it quadratic.",
            "The values of x that make the equation true are called the roots (or solutions). A quadratic can have two roots, one repeated root, or no real roots.",
          ],
        },
        {
          heading: "Solving by factorising",
          body: [
            "Look for two numbers that multiply to give a × c and add to give b. Use them to split the middle term, then factorise by grouping.",
            "Once you have two brackets multiplied together equalling zero, set each bracket equal to zero and solve.",
          ],
          example: {
            label: "Worked example",
            text: "Solve x² − 5x + 6 = 0.\nNumbers that multiply to 6 and add to −5 are −2 and −3.\n(x − 2)(x − 3) = 0\nSo x = 2 or x = 3.\nCheck: 2² − 5(2) + 6 = 0 ✓",
          },
        },
        {
          heading: "The quadratic formula",
          body: [
            "When factorising is difficult, use the formula: x = [−b ± √(b² − 4ac)] / 2a.",
            "The part under the square root, b² − 4ac, is called the discriminant. It tells you how many real roots the equation has.",
          ],
        },
      ],
      check: {
        question: "What are the roots of x² − 5x + 6 = 0?",
        options: ["x = 1 and x = 6", "x = 2 and x = 3", "x = −2 and x = −3", "x = 5 and x = 6"],
        answer: 1,
        explanation: "−2 and −3 multiply to 6 and add to −5, so the factors are (x − 2)(x − 3).",
      },
    };
  }

  if (key.includes("photosynth")) {
    return {
      intro: "Photosynthesis is the process plants use to make food from light. It connects biology, chemistry and everyday life.",
      sections: [
        {
          heading: "The basic idea",
          body: [
            "Plants take in carbon dioxide from the air and water from the soil. Using energy from sunlight, they convert these into glucose (a sugar) and oxygen.",
            "The reaction happens mainly in the leaves, inside chloroplasts that contain chlorophyll — the green pigment that absorbs light.",
          ],
          example: {
            label: "The equation",
            text: "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\nCarbon dioxide + water → glucose + oxygen",
          },
        },
        {
          heading: "Why it matters",
          body: [
            "Glucose gives the plant energy to grow. It can also be stored as starch or used to build cellulose for cell walls.",
            "Oxygen is released as a by-product. This is the main source of the oxygen in our atmosphere.",
          ],
        },
        {
          heading: "Factors that affect the rate",
          body: [
            "The rate of photosynthesis depends on light intensity, carbon dioxide concentration, temperature and the amount of chlorophyll.",
            "If any one of these is in short supply, it becomes a limiting factor — increasing the others won’t help much until that one increases.",
          ],
        },
      ],
      check: {
        question: "Which gas is released as a by-product of photosynthesis?",
        options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
        answer: 2,
        explanation: "Plants take in carbon dioxide and release oxygen. The oxygen comes from the splitting of water during the light reaction.",
      },
    };
  }

  if (key.includes("newton")) {
    return {
      intro: "Newton’s laws explain how forces affect motion. They are the foundation for most mechanics questions you’ll see.",
      sections: [
        {
          heading: "First law — inertia",
          body: [
            "An object stays at rest, or keeps moving at a constant speed in a straight line, unless a resultant force acts on it.",
            "This is why you lurch forward when a bus stops suddenly: your body keeps moving while the bus slows down.",
          ],
        },
        {
          heading: "Second law — F = ma",
          body: [
            "The acceleration of an object depends on the net force acting on it and its mass: Force = mass × acceleration.",
            "A bigger force gives a bigger acceleration. A bigger mass gives a smaller acceleration for the same force.",
          ],
          example: {
            label: "Worked example",
            text: "A 5 kg object is pushed with a force of 20 N.\na = F/m = 20/5 = 4 m/s².",
          },
        },
        {
          heading: "Third law — action and reaction",
          body: [
            "When object A exerts a force on object B, object B exerts an equal and opposite force on object A.",
            "The two forces act on different objects, which is why they don’t cancel each other out.",
          ],
        },
      ],
      check: {
        question: "A 10 kg object accelerates at 3 m/s². What is the net force?",
        options: ["13 N", "30 N", "3.3 N", "7 N"],
        answer: 1,
        explanation: "Using F = ma: F = 10 × 3 = 30 N.",
      },
    };
  }

  // Generic structured lesson
  return {
    intro: summary,
    sections: [
      {
        heading: "The core idea",
        body: [
          `Start by understanding what ${topic.toLowerCase()} means in plain language. A good definition tells you what something is and why it matters.`,
          "When you read a definition, try to say it back in your own words. If you can’t, that’s a sign to slow down and look at an example.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "Break the topic into smaller parts. Learn each part, then see how they connect.",
          "Pay attention to the steps or rules the topic uses. In exams, marks often come from showing the right steps, not just the final answer.",
        ],
        example: { label: "Study tip", text: `After reading this section, ask the tutor: “Give me a worked example of ${topic.toLowerCase()}.” Then try a similar question on your own.` },
      },
      {
        heading: "Common mistakes to avoid",
        body: [
          "Don’t memorise the answer without understanding the reason. If the question changes slightly, memorisation breaks down.",
          "Watch for the exact words in the question. Terms like “state”, “explain”, “calculate” and “compare” are asking for different things.",
        ],
      },
    ],
    check: {
      question: `Which approach helps most when learning ${topic.toLowerCase()}?`,
      options: [
        "Memorising answers without reading the steps",
        "Understanding the idea, then practising with examples",
        "Skipping the explanation and going straight to hard questions",
        "Reading once and not checking your understanding",
      ],
      answer: 1,
      explanation: "Understanding first gives you something to build on. Practice then makes it stick and shows you where you’re still unsure.",
    },
  };
}

export function TopicLesson({ subject, topic, summary }: { subject: string; topic: string; summary: string }) {
  const lesson = getLesson(subject, topic, summary);
  const [openCheck, setOpenCheck] = useState(true);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === lesson.check.answer;

  return (
    <div>
      <div className="space-y-8">
        <p className="text-[1.0625rem] leading-[1.8] text-ink-muted border-l-2 border-teal pl-4">
          {lesson.intro}
        </p>

        {lesson.sections.map((section, i) => (
          <section key={section.heading} className="border-t border-line pt-7">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[0.75rem] text-teal tabular-nums">0{i + 1}</span>
              <h2 className="font-sans text-[1.125rem] font-semibold tracking-normal text-ink">
                {section.heading}
              </h2>
            </div>
            <div className="mt-4 space-y-3 pl-7">
              {section.body.map((p, j) => (
                <p key={j} className="text-[0.9375rem] leading-[1.8] text-ink-muted max-w-[42rem]">
                  {p}
                </p>
              ))}
              {section.example && (
                <div className="mt-4 rounded-[6px] border border-line bg-paper-warm px-4 py-4">
                  <p className="text-[0.75rem] font-medium tracking-[0.02em] text-teal uppercase">{section.example.label}</p>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-[0.9375rem] leading-[1.75] text-ink">
                    {section.example.text}
                  </pre>
                </div>
              )}
            </div>
          </section>
        ))}

        {/* Quick check */}
        <section className="border-t border-line pt-7">
          <button
            type="button"
            onClick={() => setOpenCheck((v) => !v)}
            className="flex w-full items-center justify-between gap-4 text-left"
            aria-expanded={openCheck}
            aria-controls="quick-check"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[0.75rem] text-teal tabular-nums">0{lesson.sections.length + 1}</span>
              <h2 className="font-sans text-[1.125rem] font-semibold tracking-normal text-ink">Quick check</h2>
            </div>
            {openCheck ? <ChevronUp size={18} className="text-ink-soft" aria-hidden="true" /> : <ChevronDown size={18} className="text-ink-soft" aria-hidden="true" />}
          </button>

          {openCheck && (
            <div id="quick-check" className="mt-4 pl-7">
              <p className="text-[1rem] leading-[1.7] text-ink font-medium max-w-[40rem]">
                {lesson.check.question}
              </p>
              <div className="mt-4 space-y-2 max-w-[36rem]">
                {lesson.check.options.map((opt, i) => {
                  const isPicked = selected === i;
                  const showCorrect = revealed && i === lesson.check.answer;
                  const showWrong = revealed && isPicked && !isCorrect;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => { if (!revealed) setSelected(i); }}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-[3px] border px-4 py-3 text-left text-[0.9375rem] transition-colors duration-150",
                        !revealed && isPicked && "border-teal bg-teal-soft text-ink",
                        !revealed && !isPicked && "border-line bg-white text-ink-muted hover:border-line-strong",
                        showCorrect && "border-[#b9d7cb] bg-success-soft text-ink",
                        showWrong && "border-[#e6c9c5] bg-danger-soft text-ink",
                        revealed && !showCorrect && !showWrong && "border-line bg-paper text-ink-soft"
                      )}
                      aria-pressed={isPicked}
                    >
                      <span className="font-mono text-[0.8125rem] tabular-nums pt-0.5 text-ink-soft">{String.fromCharCode(65 + i)}.</span>
                      <span className="leading-snug">{opt}</span>
                      {showCorrect && <Check size={16} className="ml-auto mt-0.5 text-success shrink-0" aria-label="Correct" />}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center gap-3">
                {!revealed ? (
                  <button
                    type="button"
                    onClick={() => setRevealed(true)}
                    disabled={selected === null}
                    className="inline-flex items-center rounded-[3px] bg-teal px-4 py-2.5 text-[0.875rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150 disabled:opacity-40 disabled:pointer-events-none"
                  >
                    Check answer
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => { setSelected(null); setRevealed(false); }}
                    className="inline-flex items-center rounded-[3px] border border-line-strong px-4 py-2.5 text-[0.875rem] font-medium text-ink hover:bg-paper-warm transition-colors duration-150"
                  >
                    Try again
                  </button>
                )}
              </div>
              {revealed && (
                <div className={cn("mt-4 rounded-[3px] border px-4 py-4 max-w-[36rem]", isCorrect ? "border-[#b9d7cb] bg-success-soft" : "border-[#ead9a8] bg-amber-soft")}>
                  <p className="text-[0.875rem] font-medium text-ink">{isCorrect ? "Correct." : "Not quite."}</p>
                  <p className="mt-1 text-[0.875rem] leading-[1.7] text-ink-muted">{lesson.check.explanation}</p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
