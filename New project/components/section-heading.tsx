type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-brand-ink sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-lg leading-8 text-brand-ink/72">{description}</p>
    </div>
  );
}
