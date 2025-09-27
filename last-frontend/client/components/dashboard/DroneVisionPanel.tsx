export default function DroneVisionPanel() {
  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Drone / Camera Vision</h3>
        <div className="text-xs text-muted-foreground">Live feed & analytics</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-black/40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,hsla(var(--neon-cyan)/.15),transparent_40%),radial-gradient(circle_at_80%_70%,hsla(var(--neon-blue)/.15),transparent_40%)] animate-twinkle" />
          <div className="absolute right-3 top-3 rounded-md bg-black/50 px-2 py-1 text-xs text-white">Live Feed</div>
          <div className="absolute inset-0 grid place-content-center text-sm text-muted-foreground">Drone video stream</div>
        </div>
        <div className="grid gap-3">
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-sm text-muted-foreground">Crack Width</div>
            <div className="mt-2 flex items-end gap-2">
              <div className="font-tech text-2xl text-white">1.8</div>
              <div className="text-xs text-muted-foreground">mm</div>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-sm text-muted-foreground">Slope Geometry Change</div>
            <div className="mt-2 text-xs text-white">Δ Angle: 0.7° · Δ Volume: 12.4 m³</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-sm text-muted-foreground">Vegetation Wetness Index</div>
            <div className="mt-2 h-3 w-full rounded-full bg-white/10">
              <div className="h-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-green" style={{ width: "64%" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
