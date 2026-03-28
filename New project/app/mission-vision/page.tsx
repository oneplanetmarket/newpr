import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Mission & Vision"
};

export default function MissionVisionPage() {
  return (
    <>
      <PageHero
        eyebrow="Mission & Vision"
        title="Building the infrastructure for a fair, sustainable, and inclusive marketplace."
        description="One Planet Market is driven by a simple conviction: talented makers and responsible producers should have a real path to global visibility, and consumers should have better tools to buy with intention."
      />

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass-card">
            <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">Mission</p>
            <h2 className="mt-4 text-4xl text-brand-ink">
              To create a global marketplace that connects underserved artisans, small
              producers, and sustainable manufacturers with conscious consumers.
            </h2>
            <p className="mt-5 text-lg leading-8 text-brand-ink/72">
              We use technology to promote fair access, ethical trade, and environmental
              responsibility. The mission is practical as much as aspirational: build
              a platform that helps people find each other, trust each other, and grow
              together through better commerce.
            </p>
          </article>

          <article className="glass-card">
            <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">Vision</p>
            <h2 className="mt-4 text-4xl text-brand-ink">
              To transform how products are sourced and sold by making global commerce
              more fair, transparent, and inclusive.
            </h2>
            <p className="mt-5 text-lg leading-8 text-brand-ink/72">
              The long-term vision is a marketplace ecosystem where every creator has
              the opportunity to reach the world, where responsible production is easier
              to understand, and where economic growth can reinforce communities rather
              than extract from them.
            </p>
          </article>
        </div>
      </section>

      <section className="page-shell py-8 sm:py-12">
        <div className="glass-card">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">Core message</p>
          <h2 className="mt-4 text-4xl text-brand-ink">
            Giving a voice to the voiceless through technology, sustainability, and fair access to global markets.
          </h2>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-brand-ink/72">
            This message shapes the entire platform. It influences how stories are
            presented, how products are contextualized, and how market access is framed:
            not as charity, but as infrastructure for dignity, participation, and real opportunity.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Turn mission into a marketplace experience people can believe in."
        description="If your work intersects with responsible sourcing, ethical trade, or producer empowerment, One Planet Market is built to support that momentum."
        primaryLabel="Talk to the team"
        primaryHref="/contact"
        secondaryLabel="Meet the platform"
        secondaryHref="/about"
      />
    </>
  );
}
