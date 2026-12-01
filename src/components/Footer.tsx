import React from "react";
import Link from "next/link";
import { resolveSiteHref, siteData } from "@/lib/site";

export function Footer() {
  const { brand, navigation, services } = siteData;
  const { contact } = brand;

  return (
    <footer className="bg-[#0B132B] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <img
            src="/assets/brand/aster-wordmark-dark.svg"
            alt={brand.name}
            className="h-10 w-auto"
          />
          <p className="text-slate-300 text-sm font-medium">{brand.tagline}</p>
          <p className="text-slate-400 text-xs leading-relaxed">
            Illustrative firm profile • {brand.city}, {brand.country} ({brand.currency})
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {brand.credentials.map((cred) => (
              <span
                key={cred}
                className="text-xs px-2.5 py-1 rounded bg-slate-800/90 text-amber-200/90 border border-slate-700"
              >
                {cred}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="text-white font-semibold uppercase tracking-wider text-xs">Navigation</h3>
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.page}>
                <Link href={resolveSiteHref(item.href, item.page)} className="hover:text-white transition">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="text-white font-semibold uppercase tracking-wider text-xs">Our Services</h3>
          <ul className="space-y-2">
            {services.map((service) => (
              <li key={service.id}>
                <Link href={`/services#${service.id}`} className="hover:text-white transition">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="text-white font-semibold uppercase tracking-wider text-xs">Sample Contact</h3>
          <p className="text-slate-300">{contact.address}</p>
          {contact.secondaryAddress && <p className="text-slate-400">{contact.secondaryAddress}</p>}
          <p className="pt-1 text-white font-medium">{contact.phone}</p>
          <p className="text-slate-300">WhatsApp: {contact.whatsapp}</p>
          <p className="text-emerald-400">{contact.email}</p>
          <p className="text-xs text-slate-400 pt-1">{contact.hours}</p>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {brand.name} • {brand.city}, {brand.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
