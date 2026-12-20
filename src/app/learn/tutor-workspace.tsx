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
  "Explain photosynthesis like I’m in SS2",
  "How do I solve quadratic equations step by step?",
  "What is Newton’s second law?",
  "Help me understand the difference between demand and supply",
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
        <Tag key={i} className={cn("my-3 space-y-2 pl-5 text-base leading-normal", ordered ? "list-decimal" : "list-disc")}>
          {lines.map((l, j) => (
            <li key={j}>{inlineFormat(l.replace(/^(\d+\.|-)\s/, ""))}</li>
          ))}
        </Tag>
      );
    }
    return (
      <p key={i} className="my-2 text-base leading-normal text-text">
        {inlineFormat(block)}
      </p>
    );
  });
}

function inlineFormat(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, j) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return <strong key={j} className="font-semibold text-text">{p.slice(2, -2)}</strong>;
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
        <div className="flex min-h-[480px] flex-col rounded-md border border-line-strong bg-surface">
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-sm bg-accent-soft text-accent">
                <Sparkles size={14} aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-text">studysparq AI Tutor</p>
                <p className="text-xs text-text-soft">Personalised explanations — check important answers</p>
              </div>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-2 rounded-sm px-3 py-2 text-sm text-text-muted hover:bg-surface-alt hover:text-text"
              >
                <RotateCcw size={14} aria-hidden="true" />
                New chat
              </button>
            )}
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-5 sm:px-6" aria-live="polite">
            {messages.length === 0 ? (
              <div className="mx-auto max-w-[32rem] py-8 sm:py-12">
                <p className="font-serif text-xl text-text">
                  What do you want to understand?
                </p>
                <p className="mt-2 text-base leading-normal text-text-muted">
                  Ask a question, paste a problem, or pick a suggestion. The tutor will explain it step by step.
                </p>
                <div className="mt-6 flex flex-col gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => void send(s)}
                      className="text-left rounded-sm border border-line bg-surface-alt px-4 py-3 text-base text-text hover:border-line-strong hover:bg-surface"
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
                      <div className="max-w-[85%] rounded-md  bg-accent px-4 py-3 text-base leading-normal text-surface">
                        {m.content}
                      </div>
                    ) : (
                      <div className="max-w-[90%] rounded-md  border border-line bg-surface-alt px-4 py-4 sm:px-6">
                        <div>{renderContent(m.content)}</div>
                      </div>
                    )}
                  </div>
                ))}
                {isThinking && (
                  <div className="flex justify-start">
                    <div className="rounded-md border border-line bg-surface-alt px-4 py-3 text-sm text-text-soft">
                      Thinking through it...
                    </div>
                  </div>
                )}
                {error && (
                  <div className="flex items-start gap-2 rounded-sm border border-danger bg-danger-soft px-4 py-3 text-sm text-danger" role="alert">
                    <AlertCircle size={16} className="mt-1 shrink-0" aria-hidden="true" />
                    <p>{error}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="px-4 py-4 sm:px-6">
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
                placeholder="Ask a question or paste a problem..."
                rows={1}
                className="min-h-[44px] max-h-32 flex-1 resize-none rounded-sm border border-line-strong bg-bg px-3 py-3 text-base text-text placeholder:text-text-soft"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent text-surface hover:bg-accent-strong disabled:opacity-40 disabled:pointer-events-none"
                aria-label="Ask the tutor"
              >
                <ArrowUp size={18} aria-hidden="true" />
              </button>
            </form>
            <p className="mt-2 text-xs text-text-soft">
              Press Enter to send. Use the explanation to learn the method, then check important exam answers with your teacher or textbook.
            </p>
          </div>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="rounded-md border border-line bg-surface-alt/70 p-6">
          <p className="text-sm font-semibold text-text">Get a more useful answer</p>
          <ul className="mt-3 space-y-2 text-base leading-normal text-text-muted">
            <li className="flex gap-2"><span>Name the subject and your level (for example, SS2 or JAMB).</span></li>
            <li className="flex gap-2"><span>Ask for a worked example when a concept feels abstract.</span></li>
            <li className="flex gap-2"><span>Say where you got stuck so the explanation can focus there.</span></li>
            <li className="flex gap-2"><span>Ask for a practice question after the explanation to test yourself.</span></li>
          </ul>
        </div>
        <div className="mt-4 rounded-md border border-line bg-surface p-6">
          <div className="flex items-center gap-2 text-text">
            <BookOpen size={16} className="text-accent" aria-hidden="true" />
            <p className="text-sm font-semibold">Prefer a structured lesson?</p>
          </div>
          <p className="mt-2 text-base leading-normal text-text-muted">
            Browse topics by subject and work through guided explanations at your own pace.
          </p>
          <Link href="/topics" className="mt-3 inline-flex text-sm font-semibold text-accent hover:text-accent-strong">
            Go to topics →
          </Link>
        </div>
        <div className="mt-4 rounded-md border border-notice bg-notice/60 p-6">
          <p className="text-sm font-semibold text-text">A note on accuracy</p>
          <p className="mt-2 text-base leading-normal text-text-muted">
            The tutor is here to help you understand. It can still miss details or make mistakes, so confirm important exam answers with your teacher, textbook, or syllabus.
          </p>
        </div>
      </aside>
    </div>
  );
}
