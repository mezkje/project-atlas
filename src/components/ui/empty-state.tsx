import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type LucideIcon } from "lucide-react";
import Link from "next/link";
import { type ReactNode } from "react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  className?: string;
  children?: ReactNode;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
  children,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border-subtle bg-bg-surface-1/40 px-6 py-20 text-center",
        className,
      )}
      role="status"
    >
      <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-bg-surface-3">
        <Icon className="size-6 text-text-muted" strokeWidth={1.5} aria-hidden />
      </div>
      <h3 className="text-base font-semibold tracking-[-0.01em] text-text-primary">{title}</h3>
      {description ? (
        <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-text-muted">{description}</p>
      ) : null}
      {action ? (
        <div className="mt-8">
          {action.href ? (
            <Link href={action.href} className={buttonVariants({ variant: "secondary" })}>
              {action.label}
            </Link>
          ) : (
            <Button variant="secondary" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </div>
      ) : null}
      {children}
    </div>
  );
}
