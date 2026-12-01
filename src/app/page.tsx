import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert, Building2 } from "lucide-react";
import { getAssetSrc, resolveSiteHref, siteData } from "@/lib/site";

export default function HomePage() {
  const { home, metrics, services, whoWeServe, about, assets } = siteData;
  const primaryHref = resolveSiteHref(home.hero.primaryHref);
  const secondaryHref = resolveSiteHref(home.hero.secondaryHref);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#0B132B] text-white py-16 lg:py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs font-medium tracking-wide">
              {home.hero.eyebrow}
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight leading-[1.12]">
              {home.hero.title}
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl leading-relaxed">
              {home.hero.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={primaryHref}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F5247] hover:bg-emerald-700 text-white font-semibold transition"
              >
                {home.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={secondaryHref}
                className="px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 transition"
              >
                {home.hero.secondaryCta}
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={getAssetSrc("financialReview")}
              alt={assets.financialReview.alt}
              className="rounded-2xl border border-slate-700 shadow-2xl w-full object-cover aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Metrics / Context Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {metrics.map((m) => (
            <div key={m.label} className="p-6">
              <div className="text-2xl sm:text-3xl font-bold text-[#0B132B]">{m.value}</div>
              <div className="text-sm font-semibold text-[#0F5247] mt-1">{m.label}</div>
              <div className="text-xs text-slate-500 mt-1 leading-relaxed">{m.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">Our Services</span>
            <h2 className="font-serif text-3xl font-semibold mt-2 text-[#0B132B]">
              {home.coreServicesHeading}
            </h2>
          </div>
          <Link href="/services" className="text-sm font-semibold text-[#0F5247] hover:underline inline-flex items-center gap-1">
            View all service scopes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl p-6 border border-slate-200 hover:border-[#0F5247] transition flex flex-col justify-between shadow-sm"
            >
              <div>
                <span className="text-xs font-mono text-slate-500">
                  {service.code} / {service.category}
                </span>
                <h3 className="text-lg font-bold mt-2 text-[#0B132B]">{service.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{service.summary}</p>
              </div>
              <Link
                href={`/services#${service.id}`}
                className="inline-flex items-center gap-1 mt-6 text-sm font-semibold text-[#0F5247] hover:underline"
              >
                View Scope & Deliverables <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Serve */}
      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">Who We Serve</span>
              <h2 className="font-serif text-3xl font-semibold mt-2 text-[#0B132B]">
                {home.whoWeServeHeading}
              </h2>
            </div>
            <Link href="/who-we-serve" className="text-sm font-semibold text-[#0F5247] hover:underline inline-flex items-center gap-1">
              Explore client sectors <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
            {whoWeServe.map((segment) => (
              <div key={segment.id} className="rounded-xl bg-[#F8F7F4] border border-slate-200 p-6 flex flex-col justify-between">
                <div>
                  <div className="h-9 w-9 rounded-lg bg-[#0F5247]/10 text-[#0F5247] flex items-center justify-center mb-4">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B132B]">{segment.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{segment.description}</p>
                </div>
                <p className="text-xs text-slate-500 mt-4 pt-3 border-t border-slate-200/80">
                  <strong className="text-slate-700">Examples:</strong> {segment.examples}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img
              src={getAssetSrc("clientConsultation")}
              alt={assets.clientConsultation.alt}
              className="rounded-2xl border border-slate-200 shadow-md w-full object-cover aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">Why Choose Us</span>
              <h2 className="font-serif text-3xl font-semibold mt-2 text-[#0B132B]">
                {home.whyChooseUsHeading}
              </h2>
            </div>
            <ul className="space-y-4">
              {home.whyChooseUs.map((point) => (
                <li key={point} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200">
                  <CheckCircle2 className="h-5 w-5 text-[#0F5247] shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Credentials & Experience */}
      <section className="bg-white border-t border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
              Credentials & Experience
            </span>
            <h2 className="font-serif text-3xl font-semibold mt-2 text-[#0B132B]">
              {home.credentialsHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
              {home.credentialsIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-[#F8F7F4] border border-slate-200 p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-bold text-[#0B132B]">Practice Focus Areas</h3>
              <ul className="space-y-3">
                {about.experienceHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-[#0F5247] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F8F7F4] border border-slate-200 p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-[#0B132B]">Registrations & Licensing</h3>
                <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                  <ShieldAlert className="h-3.5 w-3.5" /> Verification required
                </span>
              </div>
              <div className="space-y-3">
                {about.professionalRegistrations.map((reg) => (
                  <div key={reg.title} className="bg-white rounded-xl p-4 border border-slate-200">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-[#0B132B]">{reg.title}</span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        {reg.verified ? "Verified" : "Placeholder — not yet verified"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1.5">{reg.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Consultation CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-[#0B132B] text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-serif text-3xl font-semibold">{home.closingCtaHeading}</h2>
            <p className="text-slate-300 leading-relaxed">{home.closingCtaText}</p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F5247] hover:bg-emerald-700 text-white font-semibold transition"
            >
              {home.hero.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="px-6 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold border border-slate-700 transition"
            >
              About the Firm
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
