import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", error, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-10 w-full rounded-md border border-border-default bg-bg-surface-3 px-3 text-sm text-text-primary transition-colors duration-[150ms] placeholder:text-text-muted focus:border-accent-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-40",
          error && "border-error focus:border-error",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-border-default bg-bg-surface-3 px-3 py-2 text-sm text-text-primary transition-colors duration-[150ms] placeholder:text-text-muted focus:border-accent-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-40",
          error && "border-error focus:border-error",
          className,
        )}
        {...props}
      />
    );
  },
);

Textarea.displayName = "Textarea";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-medium text-text-primary", className)}
      {...props}
    />
  );
}
