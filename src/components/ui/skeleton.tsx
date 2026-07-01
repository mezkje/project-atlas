import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  shimmer?: boolean;
};

export function Skeleton({ className, shimmer = true, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-md bg-bg-surface-3",
        shimmer && "skeleton-shimmer",
        className,
      )}
      aria-hidden
      {...props}
    />
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border-subtle bg-bg-surface-2 p-5",
        className,
      )}
    >
      <div className="mb-3 flex items-center gap-2">
        <Skeleton className="size-2 rounded-full" />
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-16" />
      </div>
      <Skeleton className="mb-2 h-5 w-full" />
      <Skeleton className="mb-4 h-5 w-3/4" />
      <Skeleton className="mb-3 h-2 w-full" />
      <div className="flex gap-2">
        <Skeleton className="h-7 w-14 rounded-sm" />
        <Skeleton className="h-7 w-14 rounded-sm" />
        <Skeleton className="h-7 w-14 rounded-sm" />
      </div>
    </div>
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn("h-4", i === lines - 1 ? "w-3/5" : "w-full")}
        />
      ))}
    </div>
  );
}

export function SkeletonPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-40" />
      </div>
      <Skeleton className="h-[180px] w-full rounded-lg" />
      <div className="flex gap-4 overflow-hidden">
        <Skeleton className="h-[120px] w-80 shrink-0 rounded-lg" />
        <Skeleton className="h-[120px] w-80 shrink-0 rounded-lg" />
        <Skeleton className="h-[120px] w-80 shrink-0 rounded-lg" />
      </div>
    </div>
  );
}
