import { useState } from "react";

const initial = [
  { id: 1, t: "10:22", severity: "High", msg: "Rapid tilt derivative near sensor T-07" },
  { id: 2, t: "09:58", severity: "Medium", msg: "Increased vibration RMS on V-12" },
  { id: 3, t: "09:10", severity: "Low", msg: "Rainfall intensity exceeded baseline" },
];

export default function AlertsPanel() {
  const [open, setOpen] = useState<number | null>(1);

  const badge = (sev: string) => {
    const map: Record<string, string> = {
      High: "bg-red-500/20 text-red-300 border-red-500/30",
      Medium: "bg-yellow-400/20 text-yellow-200 border-yellow-400/30",
      Low: "bg-neon-green/20 text-green-200 border-neon-green/30",
    };
    return map[sev] ?? "bg-white/10 text-white border-white/10";
  };

  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Alerts</h3>
      </div>
      <div className="space-y-2">
        {initial.map((a) => (
          <div key={a.id} className="rounded-lg border border-white/10 bg-white/5">
            <button
              className="flex w-full items-center justify-between gap-3 px-3 py-2 text-left"
              onClick={() => setOpen((o) => (o === a.id ? null : a.id))}
            >
              <div className="flex items-center gap-3">
                <span className={`rounded px-2 py-0.5 text-xs border ${badge(a.severity)}`}>{a.severity}</span>
                <span className="text-sm text-white">{a.msg}</span>
              </div>
              <span className="text-xs text-muted-foreground">{a.t}</span>
            </button>
            {open === a.id && (
              <div className="border-t border-white/10 px-3 py-2 text-xs text-muted-foreground">
                Contributing features: tilt d/dt, vibration RMS spikes, rainfall. Cross-correlation peak at 0.82.
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
