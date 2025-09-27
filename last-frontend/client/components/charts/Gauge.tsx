import { useMemo } from "react";
import { cn } from "@/lib/utils";

export default function Gauge({ value, label, className }: { value: number; label?: string; className?: string }) {
  const clamped = Math.min(100, Math.max(0, value));
  const deg = useMemo(() => `${(clamped / 100) * 360}deg`, [clamped]);

  return (
    <div className={cn("relative aspect-square w-full max-w-[180px]", className)}>
      <div
        className="conic-meter rounded-full p-1"
        style={{
          // @ts-expect-error css custom property
          "--value": deg,
        }}
      >
        <div className="glass-strong grid aspect-square w-full place-content-center rounded-full">
          <div className="text-center">
            <div className="font-tech text-3xl text-white">{clamped}%</div>
            <div className="text-xs text-muted-foreground">{label ?? "Risk"}</div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-full border border-white/10" />
    </div>
  );
}
