"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUp, RotateCcw, BookOpen, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Explain photosynthesis like I’m in SS2",
  "How do I solve quadratic equations?",
  "What is Newton’s second law?",
  "What is the difference between demand and supply?",
];

type Knowledge = {
  keywords: string[];
  reply: string;
  followUp: string;
};

const knowledge: Knowledge[] = [
  {
    keywords: ["quadratic", "x2", "x²", "factoris"],
    reply: `A quadratic equation is any equation that can be written as **ax² + bx + c = 0**, where a is not zero.

**How to solve one (by factorising)**
1. **Write it in standard form.** Example: x² − 5x + 6 = 0.
2. **Find two numbers** that multiply to *c* (6) and add to *b* (−5). Here, −2 and −3 work.
3. **Split the middle term and factorise:** (x − 2)(x − 3) = 0.
4. **Set each factor to zero:** x − 2 = 0 or x − 3 = 0. So **x = 2 or x = 3**.

**Why it works:** if two things multiply to zero, at least one of them must be zero.

A quick check: 2² − 5(2) + 6 = 4 − 10 + 6 = 0. It fits.`,
    followUp: "Want to try one? Give me a quadratic equation and I’ll walk you through it.",
  },
  {
    keywords: ["photosynth"],
    reply: `Photosynthesis is how green plants make their own food using light.

**The idea in plain language**
A plant takes in **carbon dioxide** (from the air) and **water** (from the soil). Using energy from **sunlight** (captured by chlorophyll in the leaves), it turns them into **glucose** (a sugar) and releases **oxygen**.

**The equation**
6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂

**What each part is for**
- **Glucose** is the plant’s food — it stores energy for growth.
- **Oxygen** is released into the air (this is the oxygen we breathe).
- **Chlorophyll** is the green pigment that absorbs light.

So the plant is basically turning light energy into chemical energy stored in sugar.`,
    followUp: "Would you like a practice question on photosynthesis, or should I explain the light and dark reactions?",
  },
  {
    keywords: ["newton", "second law", "f=ma", "motion"],
    reply: `Newton’s second law connects **force**, **mass** and **acceleration**.

**The rule**
Force = mass × acceleration, or **F = ma**.

**What it means**
- If you push harder (bigger force) on the same object, it accelerates more.
- If the object is heavier (bigger mass), the same push produces less acceleration.

**A worked example**
A body of mass 5 kg is pushed with a force of 20 N. What is its acceleration?

Use F = ma, so a = F/m = 20 / 5 = **4 m/s²**.

**The unit check:** 1 Newton is the force needed to accelerate 1 kg by 1 m/s². So the units fit.`,
    followUp: "Do you want to try a calculation, or should I explain Newton’s first and third laws too?",
  },
  {
    keywords: ["demand", "supply", "price", "market"],
    reply: `**Demand** and **supply** are the two sides of a market.

**Demand** is how much of a good buyers are willing and able to buy at different prices. The *law of demand*: when price goes up, quantity demanded usually goes down (people buy less).

**Supply** is how much sellers are willing and able to offer at different prices. The *law of supply*: when price goes up, quantity supplied usually goes up (sellers want to sell more).

**Where they meet**
The point where demand equals supply is the **equilibrium price** — the price where the amount buyers want matches the amount sellers offer.

**Example:** if the price of garri rises sharply, many buyers reduce how much they buy (demand falls), but sellers bring more to market (supply rises). The price tends to settle where the two balance.`,
    followUp: "Want me to explain what shifts a demand curve, with an example?",
  },
  {
    keywords: ["ohm", "voltage", "current", "resistance", "circuit"],
    reply: `Ohm’s law describes the relationship between **voltage**, **current** and **resistance** in a circuit.

**The rule**
**V = I × R**
- **V** is voltage (volts, V) — the “push” that moves charge.
- **I** is current (amperes, A) — the flow of charge.
- **R** is resistance (ohms, Ω) — how much the material opposes the flow.

**Example**
A circuit has a 12 V battery and a 4 Ω resistor. The current is I = V/R = 12/4 = **3 A**.

**What this tells you:** if you increase resistance (and keep voltage the same), current goes down. If you increase voltage, current goes up.`,
    followUp: "You can also try this in the Virtual Practicals section — the Ohm’s law simulation lets you change V and R and see I change.",
  },
  {
    keywords: ["essay", "writing", "write"],
    reply: `A good essay has a clear structure. Here’s a simple way to plan one.

**1. Understand the question**
Underline the key words. Is it asking you to argue, describe, narrate, or explain?

**2. Plan before you write (5 minutes)**
- Your **position** or main point.
- 2–3 points that support it.
- One example or reason for each point.

**3. Structure**
- **Introduction:** say what the essay is about and your main point. Keep it short.
- **Body paragraphs:** one main idea per paragraph. Start with the point, explain it, give an example.
- **Conclusion:** restate your main point in a fresh way. Don’t add a new argument.

**4. Keep it clear**
Use short sentences when the idea is complex. Prefer plain words. Read it once to catch errors.

If you tell me the essay topic and the type (argumentative, narrative, descriptive), I can help you plan it.`,
    followUp: "What’s the essay question you’re working on?",
  },
];

function findAnswer(input: string): { reply: string; followUp: string } {
  const lower = input.toLowerCase();
  for (const k of knowledge) {
    if (k.keywords.some((kw) => lower.includes(kw))) {
      return { reply: k.reply, followUp: k.followUp };
    }
  }
  return {
    reply: `Good question. Here’s a clear way to think about “${input}”:

**1. Start with the definition.** Say what the idea means in one plain sentence.
**2. Break it into parts.** Most topics make more sense when you learn one piece at a time.
**3. Use an example.** A small, concrete example shows how the idea works in practice.
**4. Check yourself.** Try explaining it back in your own words, or answer one practice question.

I can go deeper if you tell me the **subject** (for example Mathematics, Biology, or Economics) and the level you’re studying for (SS1–SS3, WAEC, JAMB, or NECO).`,
    followUp: "Which subject is this for, and what level are you studying at?",
  };
}

function renderContent(text: string) {
  // Simple markdown-ish rendering: bold and paragraphs/lists
  const blocks = text.split(/\n\n+/);
  return blocks.map((block, i) => {
    const lines = block.split("\n");
    const isList = lines.every((l) => /^(\d+\.|-)\s/.test(l) || l.trim() === "");
    if (isList) {
      const items = lines.filter((l) => l.trim());
      const ordered = /^\d+\./.test(items[0] || "");
      const Tag = ordered ? "ol" : "ul";
      return (
        <Tag key={i} className={cn("my-3 space-y-1.5 pl-5 text-[0.9375rem] leading-[1.75]", ordered ? "list-decimal" : "list-disc")}>
          {items.map((l, j) => (
            <li key={j}>{inlineFormat(l.replace(/^(\d+\.|-)\s/, ""))}</li>
          ))}
        </Tag>
      );
    }
    // heading-like bold line
    if (lines.length === 1 && lines[0].startsWith("**") && lines[0].endsWith("**")) {
      return <p key={i} className="mt-4 mb-2 font-semibold text-ink text-[0.9375rem]">{lines[0].slice(2, -2)}</p>;
    }
    return (
      <p key={i} className="my-2 text-[0.9375rem] leading-[1.75] text-ink-muted [&:first-child]:mt-0 [&:last-child]:mb-0">
        {lines.map((line, j) => (
          <span key={j}>
            {j > 0 && <br />}
            {inlineFormat(line)}
          </span>
        ))}
      </p>
    );
  });
}

function inlineFormat(text: string) {
  // handle **bold**
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong>;
    }
    // handle *italic*
    const italics = part.split(/(\*[^*]+\*)/g);
    return italics.map((p, j) => {
      if (p.startsWith("*") && p.endsWith("*") && !p.startsWith("**")) {
        return <em key={`${i}-${j}`}>{p.slice(1, -1)}</em>;
      }
      return <span key={`${i}-${j}`}>{p}</span>;
    });
  });
}

export function TutorWorkspace() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const seeded = useRef(false);

  useEffect(() => {
    if (initialQ && !seeded.current) {
      seeded.current = true;
      void send(initialQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQ]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  async function send(text: string) {
    const value = text.trim();
    if (!value || isThinking) return;
    const userMsg: Message = { id: String(Date.now()), role: "user", content: value };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsThinking(true);
    // small deliberate delay to feel like thinking, but short
    await new Promise((r) => setTimeout(r, 450));
    const { reply, followUp } = findAnswer(value);
    const assistantMsg: Message = {
      id: String(Date.now() + 1),
      role: "assistant",
      content: reply + "\n\n" + followUp,
    };
    setMessages((m) => [...m, assistantMsg]);
    setIsThinking(false);
  }

  function reset() {
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-8">
        <div className="flex min-h-[480px] flex-col rounded-[8px] border border-line-strong bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <div className="flex size-7 items-center justify-center rounded-full bg-teal-soft text-teal">
                <Sparkles size={14} aria-hidden="true" />
              </div>
              <div>
                <p className="text-[0.875rem] font-medium text-ink">Sabi tutor</p>
                <p className="text-[0.75rem] text-ink-soft">Demo mode · answers are illustrative</p>
              </div>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[0.8125rem] text-ink-muted hover:bg-paper-warm hover:text-ink transition-colors duration-150"
              >
                <RotateCcw size={14} aria-hidden="true" />
                New chat
              </button>
            )}
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-5 sm:px-5" aria-live="polite">
            {messages.length === 0 ? (
              <div className="mx-auto max-w-[32rem] py-8 sm:py-12">
                <p className="font-serif text-[1.35rem] text-ink tracking-[-0.01em]">
                  What do you want to understand today?
                </p>
                <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-muted">
                  Pick a suggestion or type your own question below.
                </p>
                <div className="mt-6 flex flex-col gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void send(s)}
                      className="text-left rounded-[4px] border border-line bg-paper px-4 py-3 text-[0.9375rem] text-ink hover:border-line-strong hover:bg-paper-warm transition-colors duration-150"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((m) => (
                  <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
                    {m.role === "user" ? (
                      <div className="max-w-[85%] rounded-[8px] rounded-br-[2px] bg-teal px-4 py-3 text-[0.9375rem] leading-[1.7] text-white">
                        {m.content}
                      </div>
                    ) : (
                      <div className="max-w-[90%] rounded-[8px] rounded-bl-[2px] border border-line bg-paper px-4 py-4 sm:px-5">
                        <p className="mb-2 text-[0.75rem] font-medium tracking-[0.02em] text-teal uppercase">Tutor</p>
                        <div>{renderContent(m.content)}</div>
                      </div>
                    )}
                  </div>
                ))}
                {isThinking && (
                  <div className="flex justify-start">
                    <div className="rounded-[8px] border border-line bg-paper px-4 py-3 text-[0.875rem] text-ink-soft">
                      Thinking through it…
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-line p-3 sm:p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
              className="flex items-end gap-2"
            >
              <label htmlFor="tutor-input" className="sr-only">Ask a question</label>
              <textarea
                id="tutor-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    void send(input);
                  }
                }}
                placeholder="Ask about a topic…"
                rows={1}
                className="min-h-[44px] max-h-32 flex-1 resize-none rounded-[4px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] leading-[1.5] text-ink placeholder:text-ink-soft focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-[4px] bg-teal text-white transition-colors duration-150 hover:bg-teal-deep disabled:opacity-40 disabled:pointer-events-none"
                aria-label="Send question"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </button>
            </form>
            <p className="mt-2 text-[0.75rem] text-ink-soft">
              Press Enter to send. The tutor can make mistakes — check important answers with your teacher or textbook.
            </p>
          </div>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="rounded-[8px] border border-line bg-paper-warm p-5">
          <p className="text-[0.875rem] font-medium text-ink">How to get a good answer</p>
          <ul className="mt-3 space-y-2.5 text-[0.875rem] leading-[1.65] text-ink-muted">
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Name the subject and your level (e.g. SS2, JAMB).</span></li>
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Ask for a worked example if the idea feels abstract.</span></li>
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Say “explain it more simply” if you’re stuck.</span></li>
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Ask for a practice question to test yourself.</span></li>
          </ul>
        </div>
        <div className="mt-4 rounded-[8px] border border-line bg-white p-5">
          <div className="flex items-center gap-2 text-ink">
            <BookOpen size={16} className="text-teal" aria-hidden="true" />
            <p className="text-[0.875rem] font-medium">Prefer a structured lesson?</p>
          </div>
          <p className="mt-2 text-[0.875rem] leading-[1.65] text-ink-muted">
            Browse topics by subject and work through them step by step.
          </p>
          <Link href="/topics" className="mt-3 inline-flex text-[0.875rem] font-medium text-teal hover:text-teal-deep">
            Go to topics →
          </Link>
        </div>
      </aside>
    </div>
  );
}
