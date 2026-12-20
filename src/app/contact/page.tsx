import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail } from "lucide-react";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Help and contact",
  description: "Get help, ask a question, or contact the studysparq team about Premium access.",
};

const faqs = [
  {
    q: "Do I need an account to use studysparq?",
    a: "No. You can use the Starter experience on the website without creating an account. An account is required for Premium access and management.",
  },
  {
    q: "What does Premium cost?",
    a: "Premium is ₦24,000. The billing period is being confirmed and will be stated clearly before you pay.",
  },
  {
    q: "How do I get Premium?",
    a: "Use “Contact Team” to send your details. The team will explain the next steps, including account creation and access activation. There is no automatic checkout on this website.",
  },
  {
    q: "Are the past questions official?",
    a: "Practice questions on this demo are labelled as practice questions. When verified past questions are published, they will be clearly labelled with their source and year.",
  },
  {
    q: "Can the AI Tutor make mistakes?",
    a: "Yes. The tutor is designed to help you understand topics step by step, but it can miss details or make mistakes. Check important exam answers with your teacher, textbook, or syllabus, and report incorrect answers through this page.",
  },
  {
    q: "Which exams are covered?",
    a: "The product is being built around WAEC, JAMB/UTME and NECO. The exact subject and question coverage depends on what has been reviewed and approved for release.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-bg">
      <div className="bg-surface-alt/60">
        <div className="container-page py-12 md:py-16">
          <h1 className="mt-4 font-serif text-3xl text-balance max-w-[18ch]">
            Need help or want Premium access?
          </h1>
          <p className="mt-6 max-w-[38rem] text-lg leading-normal text-text-muted text-pretty">
            Ask a question, report a problem, or contact the team about Premium access. You can also email directly.
          </p>
        </div>
      </div>

      <div className="container-page py-12 md:py-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="mb-6 rounded-md border border-line bg-surface p-6">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                  <Mail size={16} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base font-semibold text-text">Email the team</p>
                  <p className="mt-1 text-base leading-normal text-text-muted">
                    For Premium access or support, email{" "}
                    <a href="mailto:hello@studysparq.com" className="font-semibold text-accent underline decoration-accent underline-offset-2 hover:text-accent-strong">
                      hello@studysparq.com
                    </a>.
                  </p>
                </div>
              </div>
            </div>
            <Suspense fallback={<p className="text-base text-text-muted">Loading form…</p>}>
              <ContactForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-md border border-line bg-surface p-6">
              <h2 className="font-sans text-lg font-semibold text-text">Common questions</h2>
              <div className="mt-4 space-y-5">
                {faqs.map((faq) => (
                  <details key={faq.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold text-text">
                      <span className="leading-normal">{faq.q}</span>
                      <span className="mt-1 shrink-0 text-text-soft group-open:rotate-45 transition-transform duration-150" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-3 text-base leading-normal text-text-muted pr-6">{faq.a}</p>
                  </details>
                ))}
              </div>
            </div>

            <div id="privacy" className="mt-6 rounded-md border border-line bg-surface-alt p-6 scroll-mt-24">
              <h2 className="font-sans text-lg font-semibold text-text">Privacy, in plain language</h2>
              <ul className="mt-4 space-y-3 text-base leading-normal text-text-muted">
                <li className="flex gap-2"><span>Starter use does not require an account.</span></li>
                <li className="flex gap-2"><span>Enquiry details are used only to respond.</span></li>
                <li className="flex gap-2"><span>Only information needed to provide the service is collected.</span></li>
                <li className="flex gap-2"><span>Student conversations are not used for advertising profiling.</span></li>
                <li className="flex gap-2"><span>You can ask for your account data to be deleted.</span></li>
              </ul>
              <p className="mt-4 text-base leading-normal text-text-soft">
                This is a product demo. A full privacy notice and data handling policy will be published before public launch.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
