import Link from "next/link";
import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "border border-accent bg-accent text-surface hover:border-accent-strong hover:bg-accent-strong active:bg-accent-strong on-accent",
  secondary:
    "border border-line-strong bg-surface text-text hover:border-accent hover:bg-accent-soft active:bg-surface-deep",
  ghost:
    "border border-transparent bg-transparent text-text-muted hover:bg-surface-alt hover:text-text active:bg-surface-deep",
};

const sizes = {
  md: "min-h-11 px-6 py-3 text-base",
  sm: "min-h-11 px-4 py-2 text-sm",
};

const shared =
  "inline-flex items-center justify-center gap-2 rounded-sm font-semibold disabled:pointer-events-none disabled:opacity-50";

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "md" | "sm" }) {
  return (
    <button
      className={cn(shared, styles[variant], sizes[size], className)}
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
    <Link href={href} className={cn(shared, styles[variant], sizes[size], className)}>
      {children}
    </Link>
  );
}

export function SectionHeading({
  title,
  description,
  className,
  align = "left",
}: {
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", className)}>
      <h2 className="text-2xl text-balance">{title}</h2>
      {description && (
        <p className={cn("mt-4 max-w-[58ch] text-lg leading-normal text-text-muted text-pretty", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
}
