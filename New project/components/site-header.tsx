"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { MobileNav } from "@/components/mobile-nav";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(18,23,20,0.78)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-sand/30 bg-brand-sand/15 text-sm font-semibold tracking-[0.24em] text-brand-sand">
            OPM
          </span>
          <span className="flex flex-col">
            <span className="font-serif text-lg text-white">One Planet Market</span>
            <span className="text-xs uppercase tracking-[0.26em] text-brand-sand/80">
              Ethical marketplace
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {siteConfig.navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === item.href
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors ${
                  isActive ? "text-brand-sand" : "text-white/78 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link href="/contact" className="button-secondary">
            Partner with us
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
