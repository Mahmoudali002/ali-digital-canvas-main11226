import Reveal from "./Reveal";

interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export const SectionHeader = ({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
}: Props) => {
  const alignClass = align === "center" ? "text-center items-center" : "text-start items-start";
  const Heading = as;
  return (
    <div className={`flex flex-col gap-4 max-w-3xl ${align === "center" ? "mx-auto" : ""} ${alignClass}`}>
      {eyebrow && (
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--accent))]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}
      <Reveal delay={80}>
        <Heading className="text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-foreground">
          {title}
        </Heading>
      </Reveal>
      {description && (
        <Reveal delay={140}>
          <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeader;