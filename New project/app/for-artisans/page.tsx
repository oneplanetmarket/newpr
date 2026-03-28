import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "For Artisans"
};

export default function ForArtisansPage() {
  return (
    <>
      <PageHero
        eyebrow="For artisans"
        title="A platform designed to help makers be seen for the quality, story, and values behind their work."
        description="One Planet Market is intended to support artisans, small producers, and responsible manufacturers who need broader visibility without losing the identity and integrity of what they make."
      />

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="glass-card">
            <h2 className="text-4xl text-brand-ink">What the platform aims to provide</h2>
            <ul className="mt-5 space-y-4 text-lg leading-8 text-brand-ink/72">
              <li>Space to communicate your product story, process, and materials clearly.</li>
              <li>More visibility with buyers looking for ethical and thoughtfully made goods.</li>
              <li>A marketplace experience that values context, not just price competition.</li>
              <li>Technology that helps your work travel farther without becoming generic.</li>
            </ul>
          </article>

          <article className="glass-card">
            <h2 className="text-4xl text-brand-ink">What we believe</h2>
            <p className="mt-5 text-lg leading-8 text-brand-ink/72">
              Artisans and smaller producers should not have to choose between growth
              and identity. The best marketplace infrastructure preserves what makes
              each maker distinct while opening a path to broader opportunity.
            </p>
            <p className="mt-4 text-lg leading-8 text-brand-ink/72">
              One Planet Market is being built to respect craft, support fairer access,
              and create better conditions for long-term relationships with aligned buyers.
            </p>
          </article>
        </div>
      </section>

      <section className="page-shell py-8 sm:py-12">
        <div className="glass-card bg-brand-ink text-white">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-sand/80">Early partnership focus</p>
          <h2 className="mt-4 font-serif text-4xl">
            We are especially interested in working with producers who care about quality, transparency, and responsible growth.
          </h2>
          <p className="mt-5 max-w-4xl text-lg leading-8 text-white/72">
            That can include artisan cooperatives, independent workshops, community-rooted
            brands, and sustainable manufacturers looking for a marketplace environment
            that better reflects their values.
          </p>
        </div>
      </section>

      <CtaBanner
        title="If you make with care, we want to hear your story."
        description="Share what you create, how you produce, and what kind of market access would make the biggest difference for your growth."
        primaryLabel="Contact One Planet Market"
        primaryHref="/contact"
        secondaryLabel="Read our sustainability approach"
        secondaryHref="/sustainability"
      />
    </>
  );
}
