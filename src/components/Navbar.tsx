"use client";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { resolveSiteHref, siteData } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const regularLinks = siteData.navigation.filter((item) => item.page !== "contact");
  const contactItem = siteData.navigation.find((item) => item.page === "contact");
  const contactHref = contactItem ? resolveSiteHref(contactItem.href, contactItem.page) : "/contact";

  return (
    <header className="sticky top-0 z-50 bg-[#F8F7F4]/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0" onClick={() => setOpen(false)}>
          <img
            src="/assets/brand/aster-wordmark-light.svg"
            alt={siteData.brand.name}
            className="h-10 w-auto"
          />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
          {regularLinks.map((item) => {
            const href = resolveSiteHref(item.href, item.page);
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={item.page}
                href={href}
                className={`transition whitespace-nowrap ${
                  active
                    ? "text-[#0F5247] font-semibold underline decoration-[#C59B27] decoration-2 underline-offset-8"
                    : "hover:text-[#0F5247]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={contactHref}
            className={`px-5 py-2.5 rounded-lg font-semibold transition whitespace-nowrap ${
              pathname.startsWith(contactHref)
                ? "bg-[#0F5247] text-white"
                : "bg-[#0B132B] text-white hover:bg-[#0F5247]"
            }`}
          >
            {siteData.home.hero.primaryCta}
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex items-center gap-2 p-2.5 rounded-lg border border-slate-300 bg-white text-[#0B132B]"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="text-sm font-medium">{open ? "Close" : "Menu"}</span>
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile Navigation" className="lg:hidden bg-white border-b border-slate-200 px-6 py-4 space-y-2">
          {regularLinks.map((item) => {
            const href = resolveSiteHref(item.href, item.page);
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={item.page}
                href={href}
                onClick={() => setOpen(false)}
                className={`block py-2 text-sm font-medium rounded-md px-2 ${
                  active ? "text-[#0F5247] bg-emerald-50 font-semibold" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={contactHref}
            onClick={() => setOpen(false)}
            className="block mt-2 py-2.5 px-4 text-center rounded-lg bg-[#0B132B] hover:bg-[#0F5247] text-white text-sm font-semibold transition"
          >
            {siteData.home.hero.primaryCta}
          </Link>
        </nav>
      )}
    </header>
  );
}
