"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export function ContactForm() {
  const sp = useSearchParams();
  const isPremium = sp.get("plan") === "premium";
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: isPremium ? "Premium enquiry" : "General question",
    message: isPremium ? "I’m interested in the Premium plan (₦24,000). Please let me know the next steps." : "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please enter a valid email address.";
    if (!form.message.trim()) next.message = "Please enter a message.";
    return next;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }
    setStatus("submitting");
    // Frontend-only demo: simulate send.
    await new Promise((r) => setTimeout(r, 600));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="rounded-[6px] border border-[#b9d7cb] bg-success-soft p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={22} className="text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="font-sans text-[1.125rem] font-semibold tracking-normal text-ink">Message ready to send</h2>
            <p className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-muted max-w-[36rem]">
              This is a frontend demo, so your message wasn’t actually sent. In the live product, this form would go to the SparqLearn team and you’d get a response by email.
            </p>
            <div className="mt-5 rounded-[3px] border border-line bg-white px-4 py-4 text-[0.875rem] text-ink-muted">
              <p><span className="font-medium text-ink">Name:</span> {form.name}</p>
              <p className="mt-1"><span className="font-medium text-ink">Email:</span> {form.email}</p>
              <p className="mt-1"><span className="font-medium text-ink">Subject:</span> {form.subject}</p>
            </div>
            <button
              type="button"
              onClick={() => { setStatus("idle"); setForm((f) => ({ ...f, message: "" })); }}
              className="mt-5 inline-flex items-center rounded-[3px] border border-line-strong bg-white px-4 py-2.5 text-[0.875rem] font-medium text-ink hover:bg-paper-warm transition-colors duration-150"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[6px] border border-line-strong bg-white p-6 sm:p-7">
      <h2 className="font-sans text-[1.125rem] font-semibold tracking-normal text-ink">
        {isPremium ? "Contact the team about Premium" : "Send a message"}
      </h2>
      <p className="mt-2 text-[0.9375rem] leading-[1.7] text-ink-muted">
        {isPremium
          ? "Tell us a bit about yourself and we’ll get back to you with the next steps for Premium access (₦24,000)."
          : "We’ll use this to respond to your question. No account needed."}
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-5" noValidate>
        <Field label="Your name" id="name" error={errors.name} required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={inputClass(!!errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
        </Field>

        <Field label="Email address" id="email" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={inputClass(!!errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>

        <Field label="Phone number (optional)" id="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={inputClass(!!errors.phone)}
          />
        </Field>

        <Field label="Subject" id="subject" error={errors.subject}>
          <select
            id="subject"
            name="subject"
            value={form.subject}
            onChange={(e) => set("subject", e.target.value)}
            className={inputClass(false)}
          >
            <option>Premium enquiry</option>
            <option>General question</option>
            <option>Report a content error</option>
            <option>Account help</option>
            <option>Other</option>
          </select>
        </Field>

        <Field label="Message" id="message" error={errors.message} required>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className={inputClass(!!errors.message)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
        </Field>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center rounded-[3px] bg-teal px-5 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150 disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : "Send message"}
          </button>
          <p className="text-[0.8125rem] text-ink-soft">We’ll only use your details to respond.</p>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  id,
  error,
  required,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.875rem] font-medium text-ink mb-1.5">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[0.8125rem] text-danger" role="alert">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-[3px] border ${hasError ? "border-[#d8a7a0]" : "border-line-strong"} bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] text-ink placeholder:text-ink-soft focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal`;
}
