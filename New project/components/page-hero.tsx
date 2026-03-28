type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="page-shell pt-18 sm:pt-24">
      <div className="rounded-[2rem] border border-white/55 bg-white/72 px-6 py-12 shadow-[0_20px_80px_rgba(22,36,30,0.08)] backdrop-blur md:px-10 md:py-16">
        <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl leading-[1.02] text-brand-ink sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-brand-ink/74">{description}</p>
      </div>
    </section>
  );
}
