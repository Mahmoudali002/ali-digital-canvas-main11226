export const AmbientGlow = ({ className = "" }: { className?: string }) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
    <div className="absolute -top-1/4 -left-1/4 h-[50vh] w-[50vh] rounded-full bg-primary/10 blur-[120px]" />
    <div className="absolute -bottom-1/4 -right-1/4 h-[50vh] w-[50vh] rounded-full bg-accent/10 blur-[120px]" />
  </div>
);

export default AmbientGlow;