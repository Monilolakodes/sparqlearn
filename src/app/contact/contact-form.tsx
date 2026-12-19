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
  const requestedSubject = sp.get("subject");
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: isPremium ? "Premium enquiry" : requestedSubject || "General question",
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

  function validateField(key: keyof FormState) {
    const next = validate();
    setErrors((current) => ({ ...current, [key]: next[key] }));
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
      <div className="rounded-md border border-success bg-success-soft p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={22} className="text-success shrink-0 mt-1" aria-hidden="true" />
          <div>
            <h2 className="font-sans text-lg font-semibold text-text">Message ready to send</h2>
            <p className="mt-2 text-base leading-normal text-text-muted max-w-[36rem]">
              This is a frontend demo, so your message wasn’t actually sent. In the live product, this form would go to the studysparq team and you’d get a response by email.
            </p>
            <div className="mt-6 rounded-sm border border-line bg-surface px-4 py-4 text-sm text-text-muted">
              <p><span className="font-semibold text-text">Name:</span> {form.name}</p>
              <p className="mt-1"><span className="font-semibold text-text">Email:</span> {form.email}</p>
              <p className="mt-1"><span className="font-semibold text-text">Subject:</span> {form.subject}</p>
            </div>
            <button
              type="button"
              onClick={() => { setStatus("idle"); setForm((f) => ({ ...f, message: "" })); }}
              className="mt-6 inline-flex items-center rounded-sm border border-line-strong bg-surface px-4 py-3 text-sm font-semibold text-text hover:bg-surface-alt"
            >
              Send another message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-8">
      <h2 className="font-sans text-lg font-semibold text-text">
        {isPremium ? "Contact the team about Premium" : "Send a message"}
      </h2>
      <p className="mt-2 text-base leading-normal text-text-muted">
        {isPremium
          ? "Add your details and the team will reply with the next steps for Premium access (₦24,000)."
          : "This is used to respond to your question. No account needed."}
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
            onBlur={() => validateField("name")}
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
            onBlur={() => validateField("email")}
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
            <option>Password help</option>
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
            onBlur={() => validateField("message")}
            className={inputClass(!!errors.message)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
        </Field>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={status === "submitting"}
            aria-busy={status === "submitting"}
            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-6 py-3 text-base font-semibold text-surface hover:bg-accent-strong disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : "Send message"}
          </button>
          <p className="text-sm text-text-soft">Details are used only to respond.</p>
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
      <label htmlFor={id} className="block text-sm font-semibold text-text mb-2">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-2 text-sm text-danger" role="alert">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-sm border ${hasError ? "border-danger" : "border-line-strong"} bg-bg px-3 py-3 text-base text-text placeholder:text-text-soft`;
}
