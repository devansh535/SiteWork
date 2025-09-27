import LiveSparkline from "@/components/charts/LiveSparkline";

export default function DerivedPanel() {
  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Derived Features</h3>
        <div className="text-xs text-muted-foreground">MA, d/dt, FFT, Anomaly</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="text-sm text-muted-foreground">Moving Average</div>
          <div className="mt-2 h-24">
            <LiveSparkline color="#60a5fa" />
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="text-sm text-muted-foreground">Derivative</div>
          <div className="mt-2 h-24">
            <LiveSparkline color="#34d399" />
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="text-sm text-muted-foreground">FFT Spectrum</div>
          <div className="mt-2 h-24 gradient-grid rounded-md"></div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="text-sm text-muted-foreground">Anomaly Score</div>
          <div className="mt-2 h-24">
            <LiveSparkline color="#f472b6" />
          </div>
        </div>
      </div>
    </section>
  );
}
