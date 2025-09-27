const items = [
  { label: "Battery Voltage", value: "11.8 V", state: "warn" },
  { label: "SNR", value: "22 dB", state: "ok" },
  { label: "Error Codes", value: "0x00", state: "ok" },
  { label: "Missing Data", value: "1.2%", state: "warn" },
];

export default function HealthPanel() {
  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Health / QA</h3>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((it) => (
          <div
            key={it.label}
            className={
              "rounded-lg border p-3 transition " +
              (it.state === "warn"
                ? "border-yellow-400/30 bg-yellow-400/10 shadow-[0_0_18px_rgba(250,204,21,0.2)]"
                : "border-white/10 bg-white/5")
            }
          >
            <div className="text-xs text-muted-foreground">{it.label}</div>
            <div className="font-tech text-xl text-white">{it.value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
