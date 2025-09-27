import { useState } from "react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";

const iconOrFallback = (name: string) => {
  // @ts-ignore dynamic lookup
  return (Icons as any)[name] || (Icons as any)[
    name === "AlarmTriangle" ? "AlertTriangle" : "Square"
  ] || (() => null);
};

const items = [
  { key: "overview", label: "Overview", icon: iconOrFallback("LayoutDashboard") },
  { key: "sensors", label: "Sensors", icon: iconOrFallback("RadioReceiver") },
  { key: "predictions", label: "Predictions", icon: iconOrFallback("LineChart") },
  { key: "drones", label: "Drones", icon: iconOrFallback("Drone") },
  { key: "alerts", label: "Alerts", icon: iconOrFallback("AlarmTriangle") },
  { key: "reports", label: "Reports", icon: iconOrFallback("FileBarChart") },
  { key: "map", label: "Map", icon: iconOrFallback("SatelliteDish") },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("overview");

  return (
    <aside
      className={cn(
        "glass fixed left-3 top-20 z-30 flex h-[calc(100vh-6rem)] w-64 flex-col rounded-xl p-3 transition-[width] duration-300",
        collapsed && "w-16",
      )}
    >
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="mb-2 inline-flex w-full items-center justify-center rounded-lg border border-white/10 bg-white/5 py-2 text-xs text-muted-foreground hover:text-white"
      >
        {collapsed ? "Expand" : "Collapse"}
      </button>
      <nav className="mt-1 grid gap-1">
        {items.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActive(key)}
            className={cn(
              "group inline-flex items-center gap-3 rounded-lg border border-transparent px-3 py-2 text-sm text-muted-foreground hover:text-white",
              active === key &&
                "bg-gradient-to-r from-neon-blue/10 to-neon-cyan/10 border-white/10 shadow-glow text-white",
            )}
          >
            {/* @ts-ignore */}
            <Icon className={cn("h-5 w-5", active === key ? "text-neon-cyan" : "text-muted-foreground")} />
            {!collapsed && <span>{label}</span>}
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-lg border border-white/10 bg-gradient-to-br from-neon-blue/10 to-neon-green/10 p-3 text-xs text-muted-foreground">
        <div className="font-tech text-white">System Status</div>
        <div className="mt-1 flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-neon-green shadow-[0_0_10px_2px_hsla(var(--neon-green)/.6)]" />
          Online · 36 sensors
        </div>
      </div>
    </aside>
  );
}
