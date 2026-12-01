import React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, BookOpen } from "lucide-react";
import { siteData } from "@/lib/site";
import { InsightsBrowser } from "@/components/InsightsBrowser";

export const metadata = {
  title: "Insights & Updates",
  description:
    "Sample Ethiopian accounting, financial reporting, VAT, audit preparation, and payroll updates with regulatory reference links.",
};

export default function InsightsPage() {
  const { insights, referenceNotes, home } = siteData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="max-w-3xl space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
          Insights & Updates
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B132B]">
          Ethiopian Accounting, Tax & Reporting Notes
        </h1>
        <p className="text-slate-600 leading-relaxed">
          Illustrative articles and checklists highlighting applicable Ethiopian reporting frameworks (IFRS, IFRS for SMEs, IPSAS), VAT record readiness, audit document preparation, and monthly PAYE & private-sector pension records.
        </p>
      </div>

      <InsightsBrowser insights={insights} />

      {/* Regulatory & Reference Notes */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-lg bg-[#0F5247]/10 text-[#0F5247] flex items-center justify-center shrink-0">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0B132B]">
              Regulatory & Verification Reference Notes
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Verify current requirements, proclamations, and licensing status directly with the relevant Ethiopian authorities before relying on or publishing firm claims.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {referenceNotes.map((ref) => (
            <div key={ref.topic} className="rounded-xl bg-[#F8F7F4] border border-slate-200 p-5 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="font-bold text-sm text-[#0B132B]">{ref.topic}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{ref.note}</p>
              </div>
              <a
                href={ref.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5247] hover:underline"
              >
                {ref.sourceUrl}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Consultation CTA */}
      <div className="bg-[#0B132B] text-white rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl font-semibold">{home.closingCtaHeading}</h2>
          <p className="text-sm text-slate-300 mt-1">{home.closingCtaText}</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0F5247] hover:bg-emerald-700 text-white font-semibold transition shrink-0"
        >
          {home.hero.primaryCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
