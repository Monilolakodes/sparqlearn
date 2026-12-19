"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUp, RotateCcw, BookOpen, Sparkles, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Explain photosynthesis like I'm in SS2",
  "How do I solve quadratic equations?",
  "What is Newton's second law?",
  "What is the difference between demand and supply?",
];

function renderContent(text: string) {
  const blocks = text.split(/\n\n+/);
  return blocks.map((block, i) => {
    const lines = block.split("\n");
    const isList = lines.every((l) => /^(\d+\.|-)\s/.test(l.trim()));
    if (isList) {
      const ordered = /^\d+\./.test(lines[0].trim());
      const Tag = ordered ? "ol" : "ul";
      return (
        <Tag key={i} className={cn("my-3 space-y-1.5 pl-5 text-[0.9375rem] leading-[1.75]", ordered ? "list-decimal" : "list-disc")}>
          {lines.map((l, j) => (
            <li key={j}>{inlineFormat(l.replace(/^(\d+\.|-)\s/, ""))}</li>
          ))}
        </Tag>
      );
    }
    return (
      <p key={i} className="my-2 text-[0.9375rem] leading-[1.75] text-ink">
        {inlineFormat(block)}
      </p>
    );
  });
}

function inlineFormat(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, j) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return <strong key={j} className="font-semibold text-ink">{p.slice(2, -2)}</strong>;
    }
    if (p.startsWith("*") && p.endsWith("*")) {
      return <em key={j}>{p.slice(1, -1)}</em>;
    }
    return <span key={j}>{p}</span>;
  });
}

export function TutorWorkspace() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: value };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsThinking(true);
    setError(null);

    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
      if (!res.ok || !data.reply) {
        throw new Error(data.error || "The tutor could not respond. Please try again.");
      }
      const assistantMsg: Message = { id: crypto.randomUUID(), role: "assistant", content: data.reply };
      setMessages((m) => [...m, assistantMsg]);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setIsThinking(false);
      inputRef.current?.focus();
    }
  }

  function reset() {
    setMessages([]);
    setInput("");
    setError(null);
    inputRef.current?.focus();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-8">
        <div className="flex min-h-[480px] flex-col rounded-[6px] border border-line-strong bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <div className="flex size-7 items-center justify-center rounded-full bg-teal-soft text-teal">
                <Sparkles size={14} aria-hidden="true" />
              </div>
              <div>
                <p className="text-[0.875rem] font-medium text-ink">SparqLearn tutor</p>
                <p className="text-[0.75rem] text-ink-soft">AI-powered - check important answers</p>
              </div>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1.5 text-[0.8125rem] text-ink-muted hover:bg-paper-warm hover:text-ink transition-colors duration-150"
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
                      className="text-left rounded-[3px] border border-line bg-[#fbfbf8] px-4 py-3 text-[0.9375rem] text-ink hover:border-line-strong hover:bg-white transition-colors duration-150"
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
                      <div className="max-w-[85%] rounded-[6px] rounded-br-[2px] bg-teal px-4 py-3 text-[0.9375rem] leading-[1.7] text-white">
                        {m.content}
                      </div>
                    ) : (
                      <div className="max-w-[90%] rounded-[6px] rounded-bl-[2px] border border-line bg-[#fbfbf8] px-4 py-4 sm:px-5">
                        <p className="mb-2 font-mono text-[0.625rem] font-medium tracking-[0.1em] text-teal uppercase">Tutor</p>
                        <div>{renderContent(m.content)}</div>
                      </div>
                    )}
                  </div>
                ))}
                {isThinking && (
                  <div className="flex justify-start">
                    <div className="rounded-[6px] border border-line bg-[#fbfbf8] px-4 py-3 text-[0.875rem] text-ink-soft">
                      Thinking through it...
                    </div>
                  </div>
                )}
                {error && (
                  <div className="flex items-start gap-2.5 rounded-[4px] border border-[#f0d4d1] bg-danger-soft px-4 py-3 text-[0.875rem] text-[#8a3a30]" role="alert">
                    <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <p>{error}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="border-t border-line px-4 py-4 sm:px-5">
            <form
              className="flex items-end gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
            >
              <label htmlFor="tutor-input" className="sr-only">Your question</label>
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
                placeholder="Ask about a topic..."
                rows={1}
                className="min-h-[44px] max-h-32 flex-1 resize-none rounded-[3px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] leading-[1.5] text-ink placeholder:text-ink-soft focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-[3px] bg-teal text-white transition-colors duration-150 hover:bg-teal-deep disabled:opacity-40 disabled:pointer-events-none"
                aria-label="Send question"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </button>
            </form>
            <p className="mt-2 text-[0.75rem] text-ink-soft">
              Press Enter to send. The tutor can make mistakes - check important answers with your teacher or textbook.
            </p>
          </div>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="rounded-[6px] border border-line bg-paper-warm/70 p-5">
          <p className="text-[0.875rem] font-medium text-ink">How to get a good answer</p>
          <ul className="mt-3 space-y-2.5 text-[0.875rem] leading-[1.65] text-ink-muted">
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Name the subject and your level (e.g. SS2, JAMB).</span></li>
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Ask for a worked example if the idea feels abstract.</span></li>
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Say &ldquo;explain it more simply&rdquo; if you&rsquo;re stuck.</span></li>
            <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Ask for a practice question to test yourself.</span></li>
          </ul>
        </div>
        <div className="mt-4 rounded-[6px] border border-line bg-white p-5">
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
        <div className="mt-4 rounded-[6px] border border-[#ead9a8] bg-amber-soft/60 p-5">
          <p className="text-[0.8125rem] font-medium text-ink">About AI answers</p>
          <p className="mt-2 text-[0.8125rem] leading-[1.7] text-ink-muted">
            SparqLearn uses AI to explain topics. It can be wrong or incomplete. Use it to learn and practise, and confirm important answers with your teacher, textbook, or syllabus.
          </p>
        </div>
      </aside>
    </div>
  );
}
