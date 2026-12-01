import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { getAssetSrc, siteData } from "@/lib/site";

export const metadata = {
  title: "Who We Serve",
  description: siteData.home.whoWeServeHeading,
};

export default function WhoWeServePage() {
  const { whoWeServe, home, assets } = siteData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
            Who We Serve
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B132B] leading-tight">
            {home.whoWeServeHeading}
          </h1>
          <p className="text-slate-600 leading-relaxed">
            Whether preparing monthly ETB accounting records, organising VAT and PAYE schedules, or aligning statements with IFRS, IFRS for SMEs, or IPSAS frameworks, support is structured around the organisation&apos;s category and reporting needs.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B132B] hover:bg-[#0F5247] text-white text-sm font-semibold transition"
            >
              {home.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="px-5 py-3 rounded-lg bg-white border border-slate-300 hover:border-[#0F5247] text-slate-800 text-sm font-semibold transition"
            >
              {home.hero.secondaryCta}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-5">
          <img
            src={getAssetSrc("accountingTeam")}
            alt={assets.accountingTeam.alt}
            className="rounded-2xl border border-slate-200 shadow-md w-full object-cover aspect-[4/3]"
          />
        </div>
      </div>

      {/* Client Segments */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {whoWeServe.map((segment) => (
          <div
            key={segment.id}
            id={segment.id}
            className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-lg bg-[#0F5247]/10 text-[#0F5247] flex items-center justify-center mb-5">
                <Building2 className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0B132B]">{segment.title}</h2>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{segment.description}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
              <strong className="text-slate-800 block mb-1">Illustrative organisations:</strong>
              {segment.examples}
            </div>
          </div>
        ))}
      </div>

      {/* Approach summary */}
      <section className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 space-y-6">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
            Local Context
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold mt-1 text-[#0B132B]">
            {home.whyChooseUsHeading}
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {home.whyChooseUs.map((item) => (
            <div key={item} className="flex items-start gap-3 bg-[#F8F7F4] rounded-xl p-4 border border-slate-200/80">
              <CheckCircle2 className="h-5 w-5 text-[#0F5247] shrink-0 mt-0.5" />
              <span className="text-sm text-slate-700 leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
