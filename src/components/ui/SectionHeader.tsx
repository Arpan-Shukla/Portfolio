interface SectionHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
}

export function SectionHeader({
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix = "",
  description,
  align = "left",
  headingId,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`max-w-2xl ${isCentered ? "mx-auto text-center" : "text-left"}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-strong ${
          isCentered ? "justify-center" : ""
        }`}
      >
        <span
          aria-hidden="true"
          className="inline-block h-0.5 w-5 rounded-full bg-accent"
        />
        <span>{eyebrow}</span>
      </div>

      <h2
        id={headingId}
        className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.625rem] lg:leading-[1.15]"
      >
        {titlePrefix}{" "}
        <span className="font-serif italic font-normal text-accent-strong">
          {titleAccent}
        </span>
        {titleSuffix ? ` ${titleSuffix}` : ""}
      </h2>

      {description ? (
        <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
