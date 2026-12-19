import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail } from "lucide-react";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Help and contact",
  description: "Get help, ask a question, or contact the SparqLearn team about Premium access.",
};

const faqs = [
  {
    q: "Do I need an account to use SparqLearn?",
    a: "No. You can use the Starter experience on the website without creating an account. An account is required if you want Premium access so we can activate and manage it.",
  },
  {
    q: "What does Premium cost?",
    a: "Premium is ₦24,000. The billing period is being confirmed and will be stated clearly before you pay.",
  },
  {
    q: "How do I get Premium?",
    a: "Click “Contact Team” and send us your details. We’ll explain the next steps, including account creation and how access is activated. There is no automatic checkout on this website.",
  },
  {
    q: "Are the past questions official?",
    a: "Practice questions on this demo are labelled as practice questions. When verified past questions are published, they will be clearly labelled with their source and year.",
  },
  {
    q: "Can the AI tutor be wrong?",
    a: "Yes. The tutor is designed to help you learn, but it can make mistakes. Check important answers with your teacher, textbook, or official syllabus. You can also report an incorrect answer through this contact page.",
  },
  {
    q: "Which exams do you cover?",
    a: "The product is being built around WAEC, JAMB/UTME and NECO. The exact subject and question coverage depends on what has been reviewed and approved for release.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-paper">
      <div className="border-b border-line bg-paper-warm/60">
        <div className="container-page py-10 md:py-14">
          <p className="font-mono text-[0.6875rem] font-medium tracking-[0.14em] uppercase text-teal">Help and contact</p>
          <h1 className="mt-4 font-serif text-[2.25rem] leading-[1.1] tracking-[-0.025em] sm:text-[3rem] text-balance max-w-[18ch]">
            How can we help?
          </h1>
          <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-[1.8] text-ink-muted text-pretty">
            Ask a question, report a problem, or contact us about Premium access. You can also email us directly.
          </p>
        </div>
      </div>

      <div className="container-page py-10 md:py-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-6 rounded-[6px] border border-line bg-white p-5">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[6px] bg-teal-soft text-teal">
                  <Mail size={16} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[0.9375rem] font-medium text-ink">Email the team</p>
                  <p className="mt-1 text-[0.875rem] leading-[1.7] text-ink-muted">
                    For Premium access or support, email{" "}
                    <a href="mailto:hello@sparqlearn.com" className="font-medium text-teal underline decoration-[#b9d0cc] underline-offset-2 hover:text-teal-deep">
                      hello@sparqlearn.com
                    </a>.
                  </p>
                </div>
              </div>
            </div>
            <Suspense fallback={<p className="text-[0.9375rem] text-ink-muted">Loading form…</p>}>
              <ContactForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-[6px] border border-line bg-white p-6">
              <h2 className="font-sans text-[1.0625rem] font-semibold tracking-normal text-ink">Common questions</h2>
              <div className="mt-4 divide-y divide-line">
                {faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[0.9375rem] font-medium text-ink">
                      <span className="leading-snug">{faq.q}</span>
                      <span className="mt-0.5 shrink-0 text-ink-soft group-open:rotate-45 transition-transform duration-150" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 text-[0.875rem] leading-[1.75] text-ink-muted pr-6">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div id="privacy" className="mt-6 rounded-[6px] border border-line bg-paper-warm p-6 scroll-mt-24">
              <h2 className="font-sans text-[1.0625rem] font-semibold tracking-normal text-ink">Privacy, in plain language</h2>
              <ul className="mt-4 space-y-3 text-[0.875rem] leading-[1.7] text-ink-muted">
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Starter use does not require an account.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>If you contact us, we use your details to respond to your enquiry.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>We only collect information needed to provide the service.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>Student conversations are not used for advertising profiling.</span></li>
                <li className="flex gap-2"><span className="text-teal mt-0.5">•</span><span>You can ask for your account data to be deleted.</span></li>
              </ul>
              <p className="mt-4 text-[0.8125rem] leading-[1.7] text-ink-soft">
                This is a product demo. A full privacy notice and data handling policy will be published before public launch.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
