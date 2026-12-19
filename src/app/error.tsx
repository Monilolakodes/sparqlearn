"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section className="bg-bg">
      <div className="container-page py-16 md:py-24">
        <div className="max-w-[60ch]">
          <h1 className="text-3xl text-balance text-text">
            Something interrupted this page.
          </h1>
          <p className="mt-6 text-lg leading-normal text-text-muted text-pretty">
            Try loading the section again. If it keeps happening, email hello@studysparq.com with the page address.
          </p>
          <div className="mt-8">
            <Button onClick={retry} type="button">
              <RotateCcw size={16} aria-hidden="true" />
              Try again
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
