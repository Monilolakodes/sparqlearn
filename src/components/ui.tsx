import Link from "next/link";
import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-teal text-white hover:bg-teal-deep border border-teal hover:border-teal-deep shadow-[0_1px_2px_rgba(22,34,33,0.08)]",
  secondary:
    "bg-transparent text-ink border border-line-strong hover:bg-white hover:border-[#93a5a1]",
  ghost:
    "bg-transparent text-ink-muted hover:text-ink hover:bg-paper-warm border border-transparent",
};

const sizes = {
  md: "px-5 py-2.5 text-[0.9375rem]",
  sm: "px-3.5 py-2 text-[0.8125rem]",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "md" | "sm" }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[3px] font-medium tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
        styles[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  href: string;
  variant?: Variant;
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[3px] font-medium tracking-[-0.01em] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98]",
        styles[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center mx-auto", className)}>
      {eyebrow && (
        <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] uppercase text-teal">
          {eyebrow}
        </p>
      )}
      <h2 className={cn("text-[1.875rem] sm:text-[2.375rem] leading-[1.12] tracking-[-0.02em] text-balance", eyebrow ? "mt-4" : "")}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 text-[1.0625rem] leading-[1.75] text-ink-muted max-w-[38rem] text-pretty", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
