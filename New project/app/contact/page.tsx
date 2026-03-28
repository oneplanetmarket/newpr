import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about fair access, responsible sourcing, and mission-driven growth."
        description="Whether you are an artisan, a producer, a sustainability-focused brand, or a prospective partner, we would like to hear what you are building and where you need support."
      />

      <section className="page-shell py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-[0.85fr,1.15fr]">
          <div className="space-y-6">
            <article className="glass-card">
              <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-4 block text-3xl text-brand-ink transition hover:text-brand-clay"
              >
                {siteConfig.email}
              </a>
              <p className="mt-4 text-base leading-7 text-brand-ink/72">
                Use this address for partnerships, early access interest, sourcing conversations,
                and general inquiries.
              </p>
            </article>

            <article className="glass-card">
              <p className="text-sm uppercase tracking-[0.28em] text-brand-clay">Best fit for</p>
              <ul className="mt-4 space-y-3 text-base leading-7 text-brand-ink/72">
                <li>Artisans and small producers exploring marketplace access</li>
                <li>Sustainable manufacturers seeking aligned retail channels</li>
                <li>Organizations interested in partnership or ecosystem collaboration</li>
                <li>Buyers looking for intentional, story-rich sourcing</li>
              </ul>
            </article>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
