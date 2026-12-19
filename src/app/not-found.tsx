import type { Metadata } from "next";
import { BookOpen, GraduationCap, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The studysparq page you requested could not be found.",
};

export default function NotFound() {
  return (
    <section className="bg-bg">
      <div className="container-page py-16 md:py-24">
        <div className="max-w-[60ch]">
          <p className="font-sans text-lg font-semibold text-accent">404</p>
          <h1 className="mt-4 text-3xl text-balance text-text">
            That page is not here.
          </h1>
          <p className="mt-6 text-lg leading-normal text-text-muted text-pretty">
            The address does not match a studysparq page. The links below lead to the main study areas.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          <ButtonLink href="/learn" variant="secondary" className="w-full justify-start">
            <MessageCircle size={16} aria-hidden="true" />
            AI Tutor
          </ButtonLink>
          <ButtonLink href="/topics" variant="secondary" className="w-full justify-start">
            <BookOpen size={16} aria-hidden="true" />
            Topics
          </ButtonLink>
          <ButtonLink href="/exam" variant="secondary" className="w-full justify-start">
            <GraduationCap size={16} aria-hidden="true" />
            Exam centre
          </ButtonLink>
        </div>

        <p className="mt-8 text-base leading-normal text-text-muted">
          Need help finding something? Email{" "}
          <a href="mailto:hello@studysparq.com" className="font-semibold text-accent underline decoration-accent underline-offset-2 hover:text-accent-strong">
            hello@studysparq.com
          </a>.
        </p>
      </div>
    </section>
  );
}
