import { useEffect, useState } from "react";
import NavBar from "@/components/Layout/NavBar";
import Sidebar from "@/components/Layout/Sidebar";
import SensorPanel from "@/components/dashboard/SensorPanel";
import DerivedPanel from "@/components/dashboard/DerivedPanel";
import DroneVisionPanel from "@/components/dashboard/DroneVisionPanel";
import ContextPanel from "@/components/dashboard/ContextPanel";
import OperationalPanel from "@/components/dashboard/OperationalPanel";
import HealthPanel from "@/components/dashboard/HealthPanel";
import PredictionPanel from "@/components/dashboard/PredictionPanel";
import AlertsPanel from "@/components/dashboard/AlertsPanel";
import InteractiveMap from "@/components/dashboard/InteractiveMap";
import { cn } from "@/lib/utils";
import { Lock } from "lucide-react";

export default function Index() {
  const [phase, setPhase] = useState<"splash" | "auth" | "dashboard">("splash");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setPhase("auth"), 1800);
    return () => clearTimeout(id);
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!password) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setPhase("dashboard");
    }, 800);
  }

  return (
    <div className={cn("min-h-screen")}>      
      {phase !== "dashboard" && <Splash showLogin={phase === "auth"} onSubmit={onSubmit} password={password} setPassword={setPassword} submitting={submitting} />}
      {phase === "dashboard" && (
        <>
          <NavBar />
      
          <main className="container mx-auto px-4 pt-24 pb-10">
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              <div className="space-y-4 xl:col-span-2">
                <PredictionPanel />
                <SensorPanel />
                <DerivedPanel />
                <DroneVisionPanel />
              </div>
              <div className="space-y-4">
                <ContextPanel />
                <OperationalPanel />
                <HealthPanel />
                <AlertsPanel />
                <InteractiveMap />
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  );
}

function Splash({
  showLogin,
  onSubmit,
  password,
  setPassword,
  submitting,
}: {
  showLogin: boolean;
  onSubmit: (e: React.FormEvent) => void;
  password: string;
  setPassword: (v: string) => void;
  submitting: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-content-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(1000px_600px_at_20%_-10%,hsla(var(--neon-cyan)/.25),transparent),radial-gradient(1000px_600px_at_120%_10%,hsla(var(--neon-blue)/.25),transparent)]" />
      <div className="absolute inset-0 -z-10">
        {Array.from({ length: 60 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/60 animate-twinkle"
            style={{
              left: `${(i * 73) % 100}%`,
              top: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 10) * 0.2}s`,
            }}
          />
        ))}
      </div>
      <div className="mx-auto grid max-w-xl place-items-center text-center">
        <Logo />
        <p className="mt-4 text-sm text-white/80">Initializing Rockfall Prediction Engine…</p>
      </div>

      {showLogin && (
        <div className="fixed inset-0 grid place-content-center bg-black/40 backdrop-blur-sm">
          <form onSubmit={onSubmit} className="glass-strong w-[92vw] max-w-md rounded-2xl p-6">
            <div className="mb-4 flex items-center gap-2">
              <Lock className="h-5 w-5 text-neon-cyan" />
              <div className="font-tech text-white">Secure Access</div>
            </div>
            <label className="text-xs text-muted-foreground">Password</label>
            <div className="mt-1 rounded-lg border border-neon-cyan/30 bg-black/40 p-2 shadow-glow focus-within:ring-2 focus-within:ring-neon-cyan/40">
              <input
                type="password"
                className="w-full bg-transparent outline-none placeholder:text-white/40"
                placeholder="Enter access key"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={!password || submitting}
              className="btn-neon mt-4 w-full animate-pulseGlow disabled:opacity-60"
            >
              {submitting ? "Authorizing…" : "Login"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function Logo() {
  return (
    <div className="relative grid place-items-center">
      <div className="relative grid h-28 w-28 place-content-center rounded-2xl border border-white/10 bg-white/5 shadow-glow">
        <div className="absolute -inset-2 rounded-3xl border border-white/10 animate-orbit" />
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-blue/10 to-neon-cyan/10" />
        <div className="relative">
          <svg width="72" height="72" viewBox="0 0 72 72">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="hsl(var(--neon-blue))" />
                <stop offset="100%" stopColor="hsl(var(--neon-cyan))" />
              </linearGradient>
            </defs>
            <g fill="url(#g)" stroke="none">
              <path d="M10 52 L36 16 L62 52 Z" opacity="0.85" />
              <circle cx="36" cy="22" r="4" />
              <rect x="28" y="44" width="16" height="6" rx="3" />
            </g>
          </svg>
        </div>
      </div>
      <h1 className="mt-4 font-tech text-2xl text-white neon-text">AI + Drone Rockfall System</h1>
    </div>
  );
}
