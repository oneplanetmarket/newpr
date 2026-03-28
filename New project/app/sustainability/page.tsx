import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { sustainabilityPillars } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sustainability"
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="Responsible commerce should be understandable, practical, and built into the product journey."
        description="One Planet Market approaches sustainability as an operating principle rather than a marketing layer. The platform is designed to support more informed sourcing, more transparent storytelling, and more durable consumption habits."
      />

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {sustainabilityPillars.map((pillar) => (
            <article key={pillar.title} className="glass-card">
              <h2 className="text-3xl text-brand-ink">{pillar.title}</h2>
              <p className="mt-4 text-base leading-7 text-brand-ink/72">{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell py-8 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass-card">
            <h2 className="text-4xl text-brand-ink">Our perspective</h2>
            <p className="mt-5 text-lg leading-8 text-brand-ink/72">
              Sustainability is strongest when it is paired with transparency and good
              design. Buyers need credible context. Producers need ways to communicate
              their choices clearly. Platforms need to reward substance, not just surface messaging.
            </p>
          </article>
          <article className="glass-card">
            <h2 className="text-4xl text-brand-ink">What that means in practice</h2>
            <ul className="mt-5 space-y-4 text-lg leading-8 text-brand-ink/72">
              <li>Highlighting product origin and material information where relevant.</li>
              <li>Encouraging stories that explain process, care, and production decisions.</li>
              <li>Supporting a buying culture that values quality and longevity.</li>
              <li>Creating visibility for businesses trying to grow responsibly.</li>
            </ul>
          </article>
        </div>
      </section>

      <CtaBanner
        title="Responsible growth needs better marketplace infrastructure."
        description="One Planet Market is being designed for buyers and producers who want sustainability to be visible, credible, and actionable."
        primaryLabel="Connect with us"
        primaryHref="/contact"
        secondaryLabel="Explore the mission"
        secondaryHref="/mission-vision"
      />
    </>
  );
}
