const events = [
  { t: "08:10", label: "Blast Event (Pit 3)" },
  { t: "09:25", label: "Excavator E-42 Active" },
  { t: "10:05", label: "Haul Truck Convoy" },
];

export default function OperationalPanel() {
  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Operational / External</h3>
      </div>
      <div className="space-y-3">
        {events.map((e) => (
          <div key={e.t} className="flex items-center gap-3">
            <span className="relative grid h-2 w-2 place-content-center">
              <span className="h-2 w-2 rounded-full bg-neon-blue shadow-[0_0_10px_2px_hsla(var(--neon-blue)/.6)]" />
            </span>
            <span className="text-xs text-muted-foreground">{e.t}</span>
            <span className="text-sm text-white">{e.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
