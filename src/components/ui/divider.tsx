import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

type DividerProps = HTMLAttributes<HTMLHRElement> & {
  orientation?: "horizontal" | "vertical";
};

export function Divider({
  className,
  orientation = "horizontal",
  ...props
}: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        className={cn("w-px self-stretch bg-border-subtle", className)}
        {...(props as HTMLAttributes<HTMLDivElement>)}
      />
    );
  }

  return (
    <hr
      className={cn("border-0 border-t border-border-subtle", className)}
      {...props}
    />
  );
}
