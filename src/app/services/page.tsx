import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Check } from "lucide-react";
import { siteData } from "@/lib/site";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = {
  title: "Our Services",
  description: siteData.home.coreServicesHeading,
};

export default function ServicesPage() {
  const { services, faqs, home } = siteData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="space-y-6">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
            Our Services
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-2 text-[#0B132B]">
            {home.coreServicesHeading}
          </h1>
          <p className="text-slate-600 mt-3 leading-relaxed">
            Illustrative accounting, audit preparation, Ethiopian tax compliance, payroll, and advisory scopes structured for organisations operating in Ethiopia.
          </p>
        </div>

        {/* Quick service jump links */}
        <div className="flex flex-wrap gap-2">
          {services.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="text-xs sm:text-sm px-3.5 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#0F5247] text-slate-700 hover:text-[#0F5247] font-medium transition"
            >
              {service.code} • {service.title}
            </a>
          ))}
        </div>
      </div>

      {/* Services List */}
      <div className="space-y-8">
        {services.map((service) => (
          <article
            key={service.id}
            id={service.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm scroll-mt-28"
          >
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div>
                <span className="text-xs font-mono uppercase px-2.5 py-1 rounded bg-slate-100 text-[#0F5247] font-semibold">
                  {service.code} • {service.category}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold mt-3 text-[#0B132B]">
                  {service.title}
                </h2>
              </div>
              <div className="sm:text-right">
                <span className="text-xs text-slate-500 block">Engagement Model</span>
                <span className="text-sm font-semibold text-[#0B132B]">{service.engagementModel}</span>
              </div>
            </div>

            <p className="text-slate-600 mt-4 max-w-3xl leading-relaxed">{service.summary}</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
              {service.deliverables.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 bg-[#F8F7F4] px-4 py-3 rounded-lg border border-slate-200/70"
                >
                  <Check className="h-4 w-4 text-[#0F5247] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {service.complianceNote && (
              <div className="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{service.complianceNote}</span>
              </div>
            )}

            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap justify-between items-center gap-4 text-sm">
              <span className="text-slate-600">
                <strong className="text-slate-800">Ideal for:</strong> {service.idealFor}
              </span>
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B132B] hover:bg-[#0F5247] text-white font-semibold transition"
              >
                Request Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* FAQs */}
      <section className="space-y-6 pt-4">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
            Common Questions
          </span>
          <h2 className="font-serif text-3xl font-semibold mt-1 text-[#0B132B]">
            Ethiopian Accounting, Tax & Reporting FAQs
          </h2>
        </div>
        <FaqAccordion faqs={faqs} />
      </section>
    </div>
  );
}
