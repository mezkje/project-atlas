import { BodyMD, DisplayLG, MicroLabel } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14 lg:mb-16",
        align === "center" && "mx-auto max-w-2xl text-center",
        className,
      )}
    >
      {eyebrow ? <MicroLabel className="mb-3 block">{eyebrow}</MicroLabel> : null}
      <DisplayLG as="h2" className={cn(align === "center" && "text-balance")}>
        {title}
      </DisplayLG>
      {description ? (
        <BodyMD className={cn("mt-4 text-text-muted", align === "center" && "mx-auto")}>
          {description}
        </BodyMD>
      ) : null}
    </div>
  );
}
