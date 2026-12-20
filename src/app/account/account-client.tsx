"use client";

import Link from "next/link";
import { useState } from "react";
import { User, BookOpen, BarChart3, Shield, ArrowRight } from "lucide-react";

type FieldErrors = {
  email?: string;
  password?: string;
};

export function AccountClient() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [note, setNote] = useState(false);

  function checkEmail(value: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      ? undefined
      : "Enter a valid email address.";
  }

  function checkPassword(value: string) {
    return value.length >= 8
      ? undefined
      : "Use at least 8 characters.";
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = {
      email: checkEmail(email),
      password: checkPassword(password),
    };
    setErrors(next);
    if (!next.email && !next.password) setNote(true);
  }

  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Keep your learning in one place.
          </h1>
          <p className="mt-6 max-w-[40rem] text-lg leading-normal text-text-muted text-pretty">
            You don’t need an account to use Starter. Sign in when you want Premium access and a place to keep your learning progress.
          </p>
        </div>
      </div>

      <div className="container-page py-12 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="rounded-md border border-line-strong bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex size-12 items-center justify-center rounded-sm bg-accent-soft text-accent">
                  <User size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-sans text-lg font-semibold text-text">Sign in</h2>
                  <p className="text-sm text-text-muted">For Premium access and saved progress.</p>
                </div>
              </div>

              <form className="mt-6 space-y-4" onSubmit={onSubmit} noValidate>
                <div>
                  <label htmlFor="acc-email" className="block text-sm font-semibold text-text mb-2">
                    Email address
                  </label>
                  <input
                    id="acc-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setErrors((current) => ({ ...current, email: undefined }));
                    }}
                    onBlur={() => setErrors((current) => ({ ...current, email: checkEmail(email) }))}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "acc-email-error" : undefined}
                    className={`w-full rounded-sm border bg-bg px-3 py-3 text-base text-text placeholder:text-text-soft ${
                      errors.email ? "border-danger" : "border-line-strong"
                    }`}
                  />
                  {errors.email && (
                    <p id="acc-email-error" className="mt-2 text-sm text-danger" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="acc-password" className="block text-sm font-semibold text-text mb-2">
                    Password
                  </label>
                  <input
                    id="acc-password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setErrors((current) => ({ ...current, password: undefined }));
                    }}
                    onBlur={() => setErrors((current) => ({ ...current, password: checkPassword(password) }))}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "acc-password-error" : undefined}
                    className={`w-full rounded-sm border bg-bg px-3 py-3 text-base text-text placeholder:text-text-soft ${
                      errors.password ? "border-danger" : "border-line-strong"
                    }`}
                  />
                  {errors.password && (
                    <p id="acc-password-error" className="mt-2 text-sm text-danger" role="alert">
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center justify-center rounded-sm bg-accent px-6 py-3 text-base font-semibold text-surface hover:bg-accent-strong active:bg-accent-strong on-accent"
                  >
                    Sign in
                  </button>
                  <Link
                    href="/contact?subject=Password%20help"
                    className="inline-flex min-h-11 items-center text-sm text-text-muted hover:text-text active:text-text"
                  >
                    Password help
                  </Link>
                </div>
              </form>

              {note && (
                <div className="mt-6 rounded-sm border border-notice bg-notice px-4 py-3" role="status">
                  <p className="text-sm leading-normal text-text-muted">
                    <span className="font-semibold text-text">Demo note:</span> Sign-in isn’t connected in this frontend prototype. In the live product, accounts are used for Premium access and saved learning history.
                  </p>
                </div>
              )}

              <div className="mt-6 pt-6">
                <p className="text-base text-text">
                  Want Premium access?{" "}
                  <Link href="/contact?plan=premium" className="font-semibold text-accent hover:text-accent-strong">
                    Contact the team
                  </Link>
                </p>
                <p className="mt-1 text-sm text-text-soft">Premium is ₦24,000. An account is required for Premium.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-4">
            <div className="rounded-md border border-line bg-surface p-6">
              <div className="flex items-center gap-2 text-text">
                <BookOpen size={16} className="text-accent" aria-hidden="true" />
                <p className="text-sm font-semibold">No account needed for Starter</p>
              </div>
              <p className="mt-2 text-base leading-normal text-text-muted">
                You can ask the AI Tutor, browse topics, and try practice questions without signing in.
              </p>
              <Link href="/learn" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-strong">
                Ask the AI Tutor
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-md border border-line bg-surface p-6">
              <div className="flex items-center gap-2 text-text">
                <BarChart3 size={16} className="text-accent" aria-hidden="true" />
                <p className="text-sm font-semibold">What an account gives you</p>
              </div>
              <ul className="mt-3 space-y-2 text-base leading-normal text-text-muted">
                <li className="flex gap-2"><span>Saved learning history across sessions.</span></li>
                <li className="flex gap-2"><span>Progress by topic and subject.</span></li>
                <li className="flex gap-2"><span>Premium access when activated.</span></li>
              </ul>
            </div>

            <div className="rounded-md border border-line bg-surface-alt p-6">
              <div className="flex items-center gap-2 text-text">
                <Shield size={16} className="text-accent" aria-hidden="true" />
                <p className="text-sm font-semibold">Your data</p>
              </div>
              <p className="mt-2 text-base leading-normal text-text-muted">
                Only what’s needed to run the service is collected. You can request account and data deletion. See the <Link href="/contact#privacy" className="text-accent underline decoration-accent underline-offset-2">privacy note</Link>.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
