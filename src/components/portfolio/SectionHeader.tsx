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
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}
      <Reveal delay={60}>
        <Heading className="text-3xl font-bold leading-[1.12] tracking-tight text-foreground md:text-5xl">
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