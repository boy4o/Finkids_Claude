import type { ButtonHTMLAttributes, ReactNode } from "react";
import { FinMark } from "./FinMark";

// Основните компоненти на дизайн системата. Новите екрани се строят само от тях.

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "quiet" };

export function Button({ variant = "primary", className = "", ...rest }: BtnProps) {
  const look = {
    primary: "bg-lime text-bg hover:brightness-110 disabled:bg-surface-2 disabled:text-muted",
    ghost: "border border-line text-ink hover:border-muted",
    quiet: "text-muted hover:text-ink",
  }[variant];
  return (
    <button
      type="button"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold transition disabled:cursor-not-allowed ${look} ${className}`}
      {...rest}
    />
  );
}

export function Coins({ value }: { value: number }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 font-display text-sm font-semibold text-amber"
      aria-label={`${value} ФинКойна`}
    >
      <CoinIcon />
      {value}
    </span>
  );
}

export function CoinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <circle cx="8" cy="8" r="4.5" fill="none" stroke="#0b0f17" strokeWidth="1.4" />
      <path d="M6.4 8h3.2" stroke="#0b0f17" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Реплика на Фин: малкият знак и кратък текст. */
export function FinSays({ children, tone = "text-lime" }: { children: ReactNode; tone?: string }) {
  return (
    <div className="anim-rise flex items-start gap-3" aria-live="polite">
      <FinMark size={36} className={`shrink-0 ${tone}`} />
      <p className="rounded-2xl rounded-tl-sm bg-surface-2 px-4 py-3 text-[15px] leading-snug text-ink">{children}</p>
    </div>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <p className="text-sm font-medium text-muted">{children}</p>;
}
