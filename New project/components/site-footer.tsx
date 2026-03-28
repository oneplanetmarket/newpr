import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-brand-ink/95">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.2fr,0.8fr,0.8fr] lg:px-8">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.26em] text-brand-sand/80">
            One Planet Market
          </p>
          <h2 className="max-w-md font-serif text-3xl text-white">
            Building a more inclusive marketplace for makers, buyers, and the planet.
          </h2>
          <p className="max-w-lg text-sm leading-7 text-white/68">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-[0.24em] text-brand-sand/80">
            Navigation
          </h3>
          <div className="mt-4 flex flex-col gap-3">
            {siteConfig.navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/72 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-[0.24em] text-brand-sand/80">
            Contact
          </h3>
          <div className="mt-4 space-y-3 text-sm text-white/72">
            <p>For partnerships, product inquiries, and early access conversations.</p>
            <a className="block transition hover:text-white" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <Link href="/contact" className="inline-flex items-center text-brand-sand transition hover:text-white">
              Reach out
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-5 text-center text-xs uppercase tracking-[0.22em] text-white/40 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} One Planet Market. Designed for responsible growth.
      </div>
    </footer>
  );
}
