import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  size?: "marketing" | "content" | "prose" | "full";
};

const sizeClasses = {
  marketing: "mx-auto w-full max-w-marketing px-4 sm:px-6 lg:px-8",
  content: "mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8",
  prose: "mx-auto w-full max-w-prose px-4 sm:px-6",
  full: "w-full px-4 sm:px-6 lg:px-8",
};

export function Container({
  className,
  size = "content",
  ...props
}: ContainerProps) {
  return <div className={cn(sizeClasses[size], className)} {...props} />;
}

export function Section({
  className,
  ...props
}: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn("py-20 lg:py-28", className)}
      {...props}
    />
  );
}

export function SectionHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto mb-12 max-w-2xl text-center lg:mb-16", className)}
      {...props}
    />
  );
}
