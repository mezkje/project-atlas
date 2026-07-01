import { cn } from "@/lib/utils";
import { type ElementType, type HTMLAttributes } from "react";

type TypographyProps<T extends ElementType = "p"> = {
  as?: T;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "className">;

export function DisplayXL({
  as: Tag = "h1",
  className,
  ...props
}: TypographyProps<"h1">) {
  return (
    <Tag
      className={cn(
        "text-[2rem] leading-[2.5rem] font-semibold tracking-[-0.02em] text-text-primary sm:text-display-md lg:text-display-xl lg:leading-[3.5rem]",
        className,
      )}
      {...props}
    />
  );
}

export function DisplayLG({
  as: Tag = "h2",
  className,
  ...props
}: TypographyProps<ElementType>) {
  return (
    <Tag
      className={cn(
        "text-display-md font-semibold tracking-[-0.02em] text-text-primary lg:text-display-lg lg:leading-[3rem]",
        className,
      )}
      {...props}
    />
  );
}

export function HeadingLG({
  as: Tag = "h2",
  className,
  ...props
}: TypographyProps<"h2">) {
  return (
    <Tag
      className={cn(
        "text-2xl leading-8 font-semibold tracking-[-0.02em] text-text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function HeadingMD({
  as: Tag = "h3",
  className,
  ...props
}: TypographyProps<ElementType>) {
  return (
    <Tag
      className={cn(
        "text-xl leading-7 font-semibold tracking-[-0.015em] text-text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function HeadingSM({
  as: Tag = "h4",
  className,
  ...props
}: TypographyProps<"h4">) {
  return (
    <Tag
      className={cn(
        "text-base leading-6 font-semibold tracking-[-0.01em] text-text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function BodyLG({
  as: Tag = "p",
  className,
  ...props
}: TypographyProps<"p">) {
  return (
    <Tag
      className={cn(
        "text-base leading-[1.625] text-text-secondary",
        className,
      )}
      {...props}
    />
  );
}

export function BodyMD({
  as: Tag = "p",
  className,
  ...props
}: TypographyProps<"p">) {
  return (
    <Tag
      className={cn("text-sm leading-[1.57] text-text-secondary", className)}
      {...props}
    />
  );
}

export function BodySM({
  as: Tag = "p",
  className,
  ...props
}: TypographyProps<"p">) {
  return (
    <Tag
      className={cn("text-[13px] leading-5 text-text-secondary", className)}
      {...props}
    />
  );
}

export function Caption({
  as: Tag = "span",
  className,
  ...props
}: TypographyProps<"span">) {
  return (
    <Tag
      className={cn("text-xs leading-4 text-text-muted", className)}
      {...props}
    />
  );
}

export function MicroLabel({
  as: Tag = "span",
  className,
  ...props
}: TypographyProps<"span">) {
  return (
    <Tag
      className={cn(
        "text-[11px] leading-[14px] font-medium tracking-[0.04em] text-text-muted uppercase",
        className,
      )}
      {...props}
    />
  );
}

export function MonoText({
  as: Tag = "span",
  className,
  ...props
}: TypographyProps<"span">) {
  return (
    <Tag
      className={cn(
        "font-mono text-sm leading-5 font-medium tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export function Prose({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("max-w-prose text-base leading-[1.625] text-text-secondary", className)}
      {...props}
    >
      {children}
    </div>
  );
}
