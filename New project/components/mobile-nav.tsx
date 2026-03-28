"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Toggle navigation menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/6 text-white"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">Open menu</span>
        <div className="space-y-1.5">
          <span
            className={`block h-0.5 w-5 bg-current transition ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-current transition ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block h-0.5 w-5 bg-current transition ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </div>
      </button>

      {open ? (
        <div className="absolute inset-x-5 top-[calc(100%-0.25rem)] rounded-3xl border border-white/10 bg-brand-ink/95 p-4 shadow-2xl backdrop-blur-xl">
          <nav className="flex flex-col gap-2">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-2xl px-4 py-3 text-sm ${
                  pathname === item.href || pathname.startsWith(`${item.href}/`)
                    ? "bg-brand-sand/12 text-brand-sand"
                    : "text-white/80 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="button-primary mt-2 justify-center">
              Start a conversation
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
