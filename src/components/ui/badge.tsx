import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { type HTMLAttributes } from "react";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "bg-bg-surface-4 text-text-secondary",
        category: "bg-bg-surface-4 text-text-secondary",
        bull: "bg-semantic-bull-muted text-semantic-bull",
        bear: "bg-semantic-bear-muted text-semantic-bear",
        neutral: "bg-semantic-neutral-muted text-semantic-neutral",
        accent: "bg-accent-primary-muted text-accent-primary",
        warning: "bg-warning/10 text-warning",
        critical: "bg-importance-critical/10 text-importance-critical",
        kbd: "border border-border-default bg-bg-surface-4 font-mono text-[11px] text-text-muted",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { badgeVariants };
