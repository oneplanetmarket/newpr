import Link from "next/link";
import { CtaBanner } from "@/components/cta-banner";
import { SectionHeading } from "@/components/section-heading";
import {
  artisanHighlights,
  impactSteps,
  principles,
  sustainabilityPillars
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="page-shell relative pt-16 pb-16 sm:pt-24 sm:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-brand-clay">
              Technology for fairer trade
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-6xl leading-[0.95] text-brand-ink sm:text-7xl lg:text-[5.6rem]">
              Giving a voice to the voiceless through global, responsible commerce.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-brand-ink/72 sm:text-xl">
              One Planet Market connects underserved artisans, small producers, and
              sustainable manufacturers with conscious consumers through a marketplace
              built for dignity, transparency, and long-term value.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="button-primary">
                Start a conversation
              </Link>
              <Link href="/how-it-works" className="button-secondary">
                Explore how it works
              </Link>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                "Mission-led marketplace design",
                "Transparent, story-rich product journeys",
                "Built for inclusive and sustainable growth"
              ].map((item) => (
                <div key={item} className="glass-card p-4">
                  <p className="text-sm leading-6 text-brand-ink/72">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-8 h-44 w-44 rounded-full bg-brand-sand/25 blur-3xl" />
            <div className="absolute bottom-6 right-0 h-52 w-52 rounded-full bg-brand-moss/18 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/55 bg-[linear-gradient(150deg,rgba(22,36,30,0.96),rgba(45,62,54,0.92))] p-7 text-white shadow-[0_30px_120px_rgba(22,36,30,0.25)]">
              <div className="rounded-[1.6rem] border border-white/10 bg-white/5 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-brand-sand/80">
                  Featured impact view
                </p>
                <h2 className="mt-4 font-serif text-4xl">
                  A marketplace where the product story matters as much as the product itself.
                </h2>
                <p className="mt-5 text-base leading-7 text-white/74">
                  From craft traditions to responsible manufacturing methods, every
                  detail is designed to help buyers understand who made the product,
                  how it was made, and why that matters.
                </p>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-sand/80">
                    Producer visibility
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Rich profiles create space for makers to share process, place, and
                    values without being flattened into anonymous listings.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-brand-sand/80">
                    Conscious demand
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Better context helps buyers choose quality, ethics, and durability
                    over convenience-driven consumption.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-24">
        <SectionHeading
          eyebrow="Why One Planet Market"
          title="A premium marketplace experience rooted in equity and responsibility."
          description="One Planet Market is designed for a new generation of commerce: one that values people, origin, craft, and environmental responsibility as part of the buying decision, not as an afterthought."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {principles.map((principle) => (
            <article key={principle.title} className="glass-card">
              <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">Principle</p>
              <h3 className="mt-4 text-3xl text-brand-ink">{principle.title}</h3>
              <p className="mt-4 text-base leading-7 text-brand-ink/70">
                {principle.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell py-16 sm:py-24">
        <SectionHeading
          eyebrow="How it works"
          title="A clear path from maker to market."
          description="The platform is built to create trust, visibility, and momentum for producers who deserve a broader audience."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-4">
          {impactSteps.map((step, index) => (
            <article key={step.title} className="glass-card relative">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-ink text-sm font-semibold text-white">
                0{index + 1}
              </span>
              <h3 className="mt-5 text-3xl text-brand-ink">{step.title}</h3>
              <p className="mt-4 text-base leading-7 text-brand-ink/70">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="glass-card bg-brand-ink text-white">
            <p className="text-sm uppercase tracking-[0.28em] text-brand-sand/80">Why it matters</p>
            <h2 className="mt-4 font-serif text-4xl">
              When smaller producers are visible, commerce becomes more diverse, more resilient, and more humane.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/72">
              The global marketplace often rewards scale over substance. One Planet
              Market is an alternative: a place where values, craftsmanship, and
              sustainable production can be seen clearly and chosen intentionally.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {artisanHighlights.map((highlight) => (
              <article key={highlight.title} className="glass-card">
                <h3 className="text-2xl text-brand-ink">{highlight.title}</h3>
                <p className="mt-4 text-base leading-7 text-brand-ink/70">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-24">
        <SectionHeading
          eyebrow="Sustainability"
          title="Environmental responsibility is part of the platform logic."
          description="We approach sustainability as a practical commitment: encourage better sourcing, communicate product context clearly, and support longer-lasting purchasing decisions."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {sustainabilityPillars.map((pillar) => (
            <article key={pillar.title} className="glass-card">
              <h3 className="text-3xl text-brand-ink">{pillar.title}</h3>
              <p className="mt-4 text-base leading-7 text-brand-ink/70">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Join the movement toward a fairer marketplace."
        description="Whether you are building a mission-driven brand, supporting artisan communities, or looking for a more intentional way to source products, One Planet Market is built for meaningful partnership."
        primaryLabel="Contact One Planet Market"
        primaryHref="/contact"
        secondaryLabel="Learn about our mission"
        secondaryHref="/mission-vision"
      />
    </>
  );
}
