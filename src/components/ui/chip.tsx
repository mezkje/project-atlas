import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { X } from "lucide-react";
import Link from "next/link";
import { type HTMLAttributes } from "react";

const chipVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-bg-surface-3 font-mono text-xs font-medium transition-colors duration-[150ms]",
  {
    variants: {
      size: {
        sm: "h-7 px-2.5",
        md: "h-8 px-2.5",
      },
      variant: {
        default: "text-text-primary hover:bg-bg-surface-4",
        selected: "border-accent-primary bg-accent-primary-muted text-text-primary",
        bull: "text-semantic-bull",
        bear: "text-semantic-bear",
      },
      interactive: {
        true: "cursor-pointer",
        false: "",
      },
    },
    defaultVariants: {
      size: "sm",
      variant: "default",
      interactive: true,
    },
  },
);

export interface ChipProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof chipVariants> {
  href?: string;
  direction?: "bull" | "bear" | "neutral";
  removable?: boolean;
  onRemove?: () => void;
}

export function Chip({
  className,
  size,
  variant,
  interactive,
  href,
  direction,
  removable,
  onRemove,
  children,
  ...props
}: ChipProps) {
  const directionDot =
    direction && direction !== "neutral" ? (
      <span
        className={cn(
          "size-1.5 rounded-full",
          direction === "bull" && "bg-semantic-bull",
          direction === "bear" && "bg-semantic-bear",
        )}
        aria-hidden
      />
    ) : null;

  const content = (
    <>
      {directionDot}
      {children}
      {removable ? (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onRemove?.();
          }}
          className="ml-0.5 rounded-sm p-0.5 text-text-muted hover:bg-bg-surface-4 hover:text-text-primary"
          aria-label="Remove"
        >
          <X className="size-3" />
        </button>
      ) : null}
    </>
  );

  const classes = cn(chipVariants({ size, variant, interactive, className }));

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <span className={classes} {...props}>
      {content}
    </span>
  );
}

export { chipVariants };
