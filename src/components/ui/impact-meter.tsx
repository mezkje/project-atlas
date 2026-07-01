import { cn } from "@/lib/utils";
import { MonoText } from "@/components/ui/typography";

type ImpactMeterProps = {
  value: number;
  className?: string;
  showLabels?: boolean;
};

/** Bidirectional impact bar (−100 to +100). Visual-only primitive. */
export function ImpactMeter({ value, className, showLabels = true }: ImpactMeterProps) {
  const clamped = Math.max(-100, Math.min(100, value));
  const magnitude = Math.abs(clamped) / 100;
  const isBull = clamped > 10;
  const isBear = clamped < -10;

  return (
    <div className={cn("space-y-2", className)}>
      {showLabels ? (
        <div className="flex items-center justify-between text-[11px] font-medium tracking-wide text-text-muted uppercase">
          <span>Bearish</span>
          <span>Bullish</span>
        </div>
      ) : null}
      <div
        className="relative h-2 overflow-hidden rounded-full bg-bg-inset"
        role="img"
        aria-label={`Impact score ${clamped > 0 ? "+" : ""}${clamped}`}
      >
        <div className="absolute inset-y-0 left-1/2 w-px bg-border-default" aria-hidden />
        {clamped !== 0 ? (
          <div
            className={cn(
              "absolute inset-y-0 rounded-full opacity-90",
              isBull && "left-1/2 bg-semantic-bull",
              isBear && "right-1/2 bg-semantic-bear",
            )}
            style={{ width: `${magnitude * 50}%` }}
          />
        ) : null}
      </div>
      <div className="flex items-center gap-2">
        <MonoText
          className={cn(
            "text-sm",
            isBull && "text-semantic-bull",
            isBear && "text-semantic-bear",
            !isBull && !isBear && "text-text-muted",
          )}
        >
          {clamped > 0 ? "+" : ""}
          {clamped}
        </MonoText>
        <span className="text-xs text-text-muted">
          {isBull ? "Bullish" : isBear ? "Bearish" : "Neutral"}
        </span>
      </div>
    </div>
  );
}
