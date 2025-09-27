export default function InteractiveMap() {
  const markers = [
    { x: "20%", y: "30%" },
    { x: "55%", y: "50%" },
    { x: "75%", y: "65%" },
    { x: "35%", y: "70%" },
  ];
  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Interactive 3D Map</h3>
        <div className="text-xs text-muted-foreground">Slope area</div>
      </div>
      <div className="relative h-72 overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="absolute inset-0 gradient-grid opacity-40" />
        <div className="absolute inset-0" style={{ perspective: "600px" }}>
          <div className="absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rotate-6 bg-[radial-gradient(closest-side,rgba(34,211,238,0.08),transparent_70%)]" />
        </div>
        {markers.map((m, i) => (
          <div key={i} className="absolute" style={{ left: m.x, top: m.y }}>
            <span className="relative grid place-content-center">
              <span className="h-3 w-3 rounded-full bg-neon-cyan shadow-[0_0_16px_4px_hsla(var(--neon-cyan)/.6)]" />
              <span className="absolute -inset-3 rounded-full border border-neon-cyan/30" />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
