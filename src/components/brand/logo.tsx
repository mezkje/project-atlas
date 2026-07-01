import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showText?: boolean;
};

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
        className,
      )}
      aria-label="AlphaSignal home"
    >
      <div className="flex size-8 items-center justify-center rounded-md border border-border-subtle bg-accent-primary-muted transition-colors group-hover:border-border-default">
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden
          className="text-accent-primary"
        >
          <path
            d="M2 13L6 9L9 11L14 5L16 7"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="7" r="1.5" fill="currentColor" />
        </svg>
      </div>
      {showText ? (
        <span className="text-[0.9375rem] font-semibold tracking-[-0.025em] text-text-primary">
          AlphaSignal
        </span>
      ) : null}
    </Link>
  );
}
