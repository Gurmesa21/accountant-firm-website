import React from "react";
import Link from "next/link";
import { CheckCircle2, ShieldAlert, ArrowRight } from "lucide-react";
import { getAssetSrc, siteData } from "@/lib/site";

export const metadata = {
  title: "About the Firm",
  description: siteData.about.heading,
};

export default function AboutPage() {
  const { about, assets, team } = siteData;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {/* Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
            {about.eyebrow}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0B132B] leading-tight">
            {about.heading}
          </h1>
          <p className="text-slate-600 leading-relaxed">{about.overview}</p>
        </div>
        <img
          src={getAssetSrc("officeInterior")}
          alt={assets.officeInterior.alt}
          className="rounded-2xl border border-slate-200 shadow-md w-full object-cover aspect-[16/10]"
        />
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">Our Mission</span>
          <p className="text-lg font-medium text-[#0B132B] mt-3 leading-relaxed">{about.mission}</p>
        </div>
        <div className="bg-[#0B132B] text-white rounded-2xl p-8 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">Our Vision</span>
          <p className="text-lg font-medium text-slate-100 mt-3 leading-relaxed">{about.vision}</p>
        </div>
      </div>

      {/* Core Values */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">Principles</span>
          <h2 className="font-serif text-3xl font-semibold mt-1 text-[#0B132B]">Firm Values</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {about.values.map((val) => (
            <div key={val.title} className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-bold text-[#0B132B]">{val.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Registrations */}
      <section id="registrations" className="grid grid-cols-1 lg:grid-cols-2 gap-8 scroll-mt-28">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-[#0B132B]">Experience Highlights</h2>
          <ul className="space-y-3">
            {about.experienceHighlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                <CheckCircle2 className="h-5 w-5 text-[#0F5247] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-semibold text-[#0B132B]">
              Professional Registrations
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
              <ShieldAlert className="h-3.5 w-3.5" /> Verification required
            </span>
          </div>
          <div className="space-y-3">
            {about.professionalRegistrations.map((reg) => (
              <div key={reg.title} className="rounded-xl bg-[#F8F7F4] border border-slate-200 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-sm text-[#0B132B]">{reg.title}</h3>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                    {reg.verified ? "Verified" : "Pending verification"}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{reg.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">Leadership</span>
          <h2 className="font-serif text-3xl font-semibold mt-1 text-[#0B132B]">{about.teamHeading}</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">{about.teamIntro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col"
            >
              <img
                src={getAssetSrc(member.imageKey)}
                alt={assets[member.imageKey].alt}
                className="w-full aspect-[4/3] object-cover object-top border-b border-slate-200"
              />
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-[#0B132B]">{member.name}</h3>
                    {member.isSampleProfile && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                        Sample Profile
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#0F5247] mt-1">{member.role}</p>
                  <p className="text-xs text-slate-500 mt-1.5">{member.credentials}</p>
                  <p className="text-sm text-slate-600 mt-4 leading-relaxed">{member.bio}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                  {member.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#0B132B]">
            {siteData.home.closingCtaHeading}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{siteData.home.closingCtaText}</p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B132B] hover:bg-[#0F5247] text-white font-semibold transition shrink-0"
        >
          {siteData.home.hero.primaryCta}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
