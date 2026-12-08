import { Sparkles } from "lucide-react";

export const AICore = () => (
  <div className="relative aspect-square w-full max-w-sm mx-auto">
    <div className="absolute inset-0 rounded-full border border-primary/20 animate-spin-slow" />
    <div className="absolute inset-6 rounded-full border border-accent/20 animate-spin-slower" />
    <div className="absolute inset-12 rounded-full border border-primary/20 animate-spin-slow" />
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="absolute h-32 w-32 rounded-full bg-gradient-primary opacity-40 blur-3xl animate-glow-pulse" />
      <div className="relative flex h-20 w-20 rotate-45 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.05] backdrop-blur-2xl shadow-2xl">
        <Sparkles className="h-7 w-7 -rotate-45 text-accent" />
      </div>
    </div>
    {[0, 120, 240].map((deg, i) => (
      <div
        key={i}
        className="absolute inset-0 animate-spin-slow"
        style={{ animationDuration: `${18 + i * 6}s` }}
      >
        <div
          className="absolute h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_hsl(var(--accent))]"
          style={{ top: "50%", left: "50%", transform: `rotate(${deg}deg) translateX(140px) translateY(-50%)` }}
        />
      </div>
    ))}
  </div>
);

export default AICore;