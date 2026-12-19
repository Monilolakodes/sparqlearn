"use client";

import Link from "next/link";
import { useState } from "react";
import { User, BookOpen, BarChart3, Shield } from "lucide-react";

export function AccountClient() {
  const [note, setNote] = useState(false);

  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-10 md:py-14">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">Account</p>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[3rem] text-balance max-w-[18ch]">
            Your learning, in one place.
          </h1>
          <p className="mt-5 max-w-[40rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            You don’t need an account to use the free Starter experience. An account is for
            Premium access and saved progress.
          </p>
        </div>
      </div>

      <div className="container-page py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-line-strong bg-white p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-teal-soft text-teal">
                  <User size={20} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-sans text-[1.0625rem] font-semibold tracking-normal text-ink">Sign in</h2>
                  <p className="text-[0.875rem] text-ink-muted">For Premium access and saved progress.</p>
                </div>
              </div>

              <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setNote(true); }}>
                <div>
                  <label htmlFor="acc-email" className="block text-[0.875rem] font-medium text-ink mb-1.5">Email address</label>
                  <input
                    id="acc-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="w-full rounded-[3px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] text-ink placeholder:text-ink-soft focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                  />
                </div>
                <div>
                  <label htmlFor="acc-password" className="block text-[0.875rem] font-medium text-ink mb-1.5">Password</label>
                  <input
                    id="acc-password"
                    type="password"
                    autoComplete="current-password"
                    className="w-full rounded-[3px] border border-line-strong bg-paper px-3 py-2.5 text-[16px] sm:text-[0.9375rem] text-ink placeholder:text-ink-soft focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal"
                  />
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-[3px] bg-teal px-5 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-teal-deep transition-colors duration-150"
                  >
                    Sign in
                  </button>
                  <button type="button" className="text-[0.875rem] text-ink-muted hover:text-ink text-left sm:ml-2">
                    Forgot password?
                  </button>
                </div>
              </form>

              {note && (
                <div className="mt-6 rounded-[3px] border border-[#ead9a8] bg-amber-soft px-4 py-3" role="status">
                  <p className="text-[0.8125rem] leading-[1.7] text-ink-muted">
                    <span className="font-medium text-ink">Demo note:</span> Sign-in isn’t connected in this frontend prototype. In the live product, accounts are used for Premium access and saved learning history.
                  </p>
                </div>
              )}

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-[0.9375rem] text-ink">
                  Want Premium access?{" "}
                  <Link href="/contact?plan=premium" className="font-medium text-teal hover:text-teal-deep">
                    Contact the team
                  </Link>
                </p>
                <p className="mt-1 text-[0.8125rem] text-ink-soft">Premium is ₦24,000. An account is required for Premium.</p>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-4">
            <div className="rounded-[6px] border border-line bg-white p-5">
              <div className="flex items-center gap-2 text-ink">
                <BookOpen size={16} className="text-teal" aria-hidden="true" />
                <p className="text-[0.875rem] font-medium">No account needed for Starter</p>
              </div>
              <p className="mt-2 text-[0.875rem] leading-[1.7] text-ink-muted">
                You can use the AI tutor, browse topics, and try practice questions without signing in.
              </p>
              <Link href="/learn" className="mt-3 inline-flex text-[0.875rem] font-medium text-teal hover:text-teal-deep">
                Start learning →
              </Link>
            </div>

            <div className="rounded-[6px] border border-line bg-white p-5">
              <div className="flex items-center gap-2 text-ink">
                <BarChart3 size={16} className="text-teal" aria-hidden="true" />
                <p className="text-[0.875rem] font-medium">What an account gives you</p>
              </div>
              <ul className="mt-3 space-y-2 text-[0.875rem] leading-[1.65] text-ink-muted">
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Saved learning history across sessions.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Progress by topic and subject.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Premium access when activated.</span></li>
              </ul>
            </div>

            <div className="rounded-[6px] border border-line bg-paper-warm p-5">
              <div className="flex items-center gap-2 text-ink">
                <Shield size={16} className="text-teal" aria-hidden="true" />
                <p className="text-[0.875rem] font-medium">Your data</p>
              </div>
              <p className="mt-2 text-[0.875rem] leading-[1.7] text-ink-muted">
                We only collect what’s needed to run the service. You can request account and data deletion. See our <Link href="/contact#privacy" className="text-teal underline decoration-[#b9d0cc] underline-offset-2">privacy note</Link>.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
