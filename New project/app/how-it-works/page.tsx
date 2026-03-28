import type { Metadata } from "next";
import { CtaBanner } from "@/components/cta-banner";
import { PageHero } from "@/components/page-hero";
import { impactSteps } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works"
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A marketplace flow designed for trust, discovery, and responsible growth."
        description="One Planet Market uses a clear, human-centered structure to connect producers with conscious buyers while preserving the story, values, and sourcing context behind each product."
      />

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-5 lg:grid-cols-4">
          {impactSteps.map((step, index) => (
            <article key={step.title} className="glass-card">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-ink text-sm font-semibold text-white">
                0{index + 1}
              </span>
              <h2 className="mt-5 text-3xl text-brand-ink">{step.title}</h2>
              <p className="mt-4 text-base leading-7 text-brand-ink/70">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-shell py-8 sm:py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          <article className="glass-card">
            <h2 className="text-3xl text-brand-ink">For buyers</h2>
            <p className="mt-4 text-base leading-7 text-brand-ink/72">
              Buyers can explore products with clearer information about origin, materials,
              and values, helping them make purchases that reflect both taste and principle.
            </p>
          </article>
          <article className="glass-card">
            <h2 className="text-3xl text-brand-ink">For producers</h2>
            <p className="mt-4 text-base leading-7 text-brand-ink/72">
              Producers gain a structured place to present what they make, how they work,
              and what makes their products distinct without being reduced to a commodity listing.
            </p>
          </article>
          <article className="glass-card">
            <h2 className="text-3xl text-brand-ink">For the ecosystem</h2>
            <p className="mt-4 text-base leading-7 text-brand-ink/72">
              Better information and fairer visibility create healthier demand signals,
              supporting a marketplace culture that values quality, accountability, and inclusion.
            </p>
          </article>
        </div>
      </section>

      <CtaBanner
        title="See whether One Planet Market fits your products, partnership, or sourcing goals."
        description="The platform is being shaped for organizations and buyers who want a more transparent and values-aligned path to market."
        primaryLabel="Start the conversation"
        primaryHref="/contact"
        secondaryLabel="Read for artisans"
        secondaryHref="/for-artisans"
      />
    </>
  );
}
