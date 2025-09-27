import Gauge from "@/components/charts/Gauge";

function classify(p: number) {
  if (p < 20) return "None";
  if (p < 40) return "Small";
  if (p < 70) return "Medium";
  return "Large";
}

export default function PredictionPanel() {
  const probability = Math.floor(15 + Math.random() * 70);
  const anomaly = Math.floor(5 + Math.random() * 90);
  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Prediction Output</h3>
        <div className="text-xs text-muted-foreground">Next 2 hours</div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="flex items-center gap-4">
          <Gauge value={probability} label="Rockfall Probability" />
          <div className="space-y-2">
            <div>
              <div className="text-xs text-muted-foreground">Classification</div>
              <div className="font-tech text-2xl text-white">{classify(probability)}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Anomaly Score</div>
              <div className="font-tech text-xl text-white">{anomaly}</div>
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="text-sm text-muted-foreground">Contributing Features</div>
          <ul className="mt-2 list-disc pl-5 text-xs text-white/90">
            <li>Tilt derivative ↑</li>
            <li>Vibration RMS spikes</li>
            <li>Rainfall intensity</li>
            <li>Geophone spectral band (12–16 Hz)</li>
          </ul>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 p-3">
          <div className="text-sm text-muted-foreground">Severity Meter</div>
          <div className="mt-3 h-3 w-full rounded-full bg-white/10">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-neon-green via-neon-cyan to-neon-magenta"
              style={{ width: `${probability}%` }}
            />
          </div>
          <div className="mt-2 text-right text-xs text-muted-foreground">{probability}%</div>
        </div>
      </div>
    </section>
  );
}
