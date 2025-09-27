import { useEffect, useState } from "react";
import LiveSparkline from "@/components/charts/LiveSparkline";
import { io } from "socket.io-client";

export default function SensorPanel() {
  const [esp32Data, setEsp32Data] = useState({
    temperature: 0,
    humidity: 0,
    soil: 0,
    lat: 0,
    lng: 0,
  });

  const [seismicData, setSeismicData] = useState({
    x: 0,
    y: 0,
    z: 0,
    magnitude: 0,
    frequency: 0,
    tilt: 0,
  });

  useEffect(() => {
    // ESP32 backend
    const espSocket = io("https://minesafeai-backend.onrender.com");
    espSocket.on("updateData", (data) => {
      setEsp32Data(data);
    });

    // Mobile sensor backend
    const mobileSocket = io("https://minesafeai-sensor.onrender.com");
    mobileSocket.on("seismicData", (data) => {
      setSeismicData({
        x: data.accelerometer.x,
        y: data.accelerometer.y,
        z: data.accelerometer.z,
        magnitude: data.magnitude,
        frequency: data.frequency,
        tilt: data.tilt,
      });
    });

    return () => {
      espSocket.disconnect();
      mobileSocket.disconnect();
    };
  }, []);

  // Combine all sensors
  const sensors = [
    // New Seismic / Mobile tiles
    { key: "x", name: "Accel X", unit: "m/s²", value: seismicData.x, color: "#22c55e" },
    { key: "y", name: "Accel Y", unit: "m/s²", value: seismicData.y, color: "#34d399" },
    { key: "z", name: "Accel Z", unit: "m/s²", value: seismicData.z, color: "#60a5fa" },
    { key: "magnitude", name: "Accel Magnitude", unit: "m/s²", value: seismicData.magnitude, color: "#06b6d4" },
    { key: "frequency", name: "Seismic Freq", unit: "Hz", value: seismicData.frequency, color: "#a78bfa" },
    { key: "tilt", name: "Tilt Angle", unit: "°", value: seismicData.tilt, color: "#f472b6" },

    // Previous ESP32 tiles
    { key: "temp", name: "Temp", unit: "°C", value: esp32Data.temperature, color: "#f472b6" },
    { key: "humidity", name: "Humidity", unit: "%", value: esp32Data.humidity, color: "#67e8f9" },
    { key: "soil", name: "Soil", unit: "", value: esp32Data.soil, color: "#38bdf8" },
    { key: "lat", name: "Latitude", unit: "", value: esp32Data.lat, color: "#4ade80" },
    { key: "lng", name: "Longitude", unit: "", value: esp32Data.lng, color: "#22d3ee" },
  ];

  return (
    <section className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-tech text-lg text-white">Sensor Data</h3>
        <div className="text-xs text-muted-foreground">Real-time feed</div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {sensors.map((s) => (
          <article
            key={s.key}
            className="group rounded-lg border border-white/10 bg-white/5 p-3 transition hover:shadow-glow"
          >
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">{s.name}</div>
              <span className="h-2 w-2 rounded-full bg-neon-green shadow-[0_0_6px_2px_hsla(var(--neon-green)/.7)]" />
            </div>
            <div className="mt-1 flex items-end gap-1">
              <div className="font-tech text-xl text-white drop-shadow">{s.value?.toFixed(2)}</div>
              <div className="text-xs text-muted-foreground">{s.unit}</div>
            </div>
            <div className="mt-2">
              <LiveSparkline color={s.color} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
