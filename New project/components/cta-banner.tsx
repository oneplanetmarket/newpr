import Link from "next/link";

type CtaBannerProps = {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export function CtaBanner({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref
}: CtaBannerProps) {
  return (
    <section className="page-shell py-16 sm:py-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-ink px-6 py-12 text-white shadow-[0_30px_100px_rgba(20,28,24,0.28)] md:px-10 md:py-16">
        <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top,_rgba(188,142,94,0.28),_transparent_55%)]" />
        <div className="relative max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-sand/78">Take the next step</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/74">{description}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={primaryHref} className="button-primary">
              {primaryLabel}
            </Link>
            <Link href={secondaryHref} className="button-secondary border-white/15 text-white hover:bg-white/10">
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
