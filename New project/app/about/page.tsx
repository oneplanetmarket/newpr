import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A marketplace shaped by the belief that commerce can be both premium and principled."
        description="One Planet Market exists to connect underserved artisans, small producers, and sustainable manufacturers with people who want to buy more intentionally. The company is rooted in the idea that technology should widen opportunity, not narrow it."
      />

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass-card">
            <h2 className="text-4xl text-brand-ink">Our story</h2>
            <p className="mt-5 text-lg leading-8 text-brand-ink/72">
              Too many talented makers remain invisible in the global economy because
              they lack access to distribution, visibility, or digital infrastructure.
              One Planet Market is being built to change that by creating a platform
              where values, quality, and context can travel with every product.
            </p>
            <p className="mt-4 text-lg leading-8 text-brand-ink/72">
              The goal is not to imitate high-volume marketplaces. It is to create a
              more thoughtful model of trade, one that centers trust, story, fairness,
              and long-term sustainability.
            </p>
          </article>

          <article className="glass-card">
            <h2 className="text-4xl text-brand-ink">What makes it different</h2>
            <ul className="mt-5 space-y-4 text-lg leading-8 text-brand-ink/72">
              <li>Products are supported by context, not stripped of it.</li>
              <li>Smaller producers are treated as strategic participants, not edge cases.</li>
              <li>Technology is used to increase visibility, transparency, and trust.</li>
              <li>Sustainability is embedded into decision-making, not used as surface branding.</li>
            </ul>
          </article>
        </div>
      </section>

      <CtaBanner
        title="Build with a marketplace that puts values into the product experience."
        description="One Planet Market is for organizations, producers, and buyers who want a better way to connect through commerce."
        primaryLabel="Get in touch"
        primaryHref="/contact"
        secondaryLabel="See how it works"
        secondaryHref="/how-it-works"
      />
    </>
  );
}
