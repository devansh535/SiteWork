import { Bell, Settings, Moon, SunDim, MountainSnow } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export default function NavBar({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 mx-auto flex h-20 items-center justify-center gap-3 rounded-b-xl border border-white/10 bg-background/30 px-4 backdrop-blur-xl shadow-glow",
        className,
      )}
    >
      <div className="flex items-center justify-center gap-3">
        <img
  src="https://i.ibb.co/0pGGHWV5/logo-removebg-preview.png"
  alt="Logo"
  className="h-60 w-auto object-contain"
/>

        {/* <div className="relative grid h-10 w-10 place-content-center rounded-lg bg-gradient-to-br from-neon-blue/20 to-neon-cyan/20 border border-white/20">
          <MountainSnow className="h-5 w-5 text-neon-cyan drop-shadow-[0_0_8px_hsla(var(--neon-cyan)/0.7)]" />
          <div className="pointer-events-none absolute inset-0 animate-orbit rounded-lg border border-white/10" />
        </div>
        <div>
          <div className="font-tech text-lg text-white neon-text leading-5">
            Rockfall Prediction Engine
          </div>
          <div className="text-xs text-muted-foreground/80">
            AI + Drone Geotechnical Control
          </div>
        </div> */}
      </div>
      
    </header>
  );
}
