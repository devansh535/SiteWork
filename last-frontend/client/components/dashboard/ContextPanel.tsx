const items = [
  { label: "Slope Angle", value: "38°" },
  { label: "Rock Type", value: "Granite" },
  { label: "Elevation", value: "2,340 m" },
  { label: "Fracture Density", value: "1.8/m" },
];

export default function ContextPanel() {
  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Contextual Data</h3>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-xs text-muted-foreground">{it.label}</div>
            <div className="font-tech text-xl text-white">{it.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
