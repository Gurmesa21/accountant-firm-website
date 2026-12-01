import React, { Suspense } from "react";
import { Clock, Mail, MapPin, MessageSquare, Phone, ExternalLink } from "lucide-react";
import { siteData } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata = {
  title: "Contact & Request Consultation",
  description: siteData.contact.intro,
};

export default function ContactPage() {
  const { contact, faqs } = siteData;
  const { details } = contact;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(details.mapQuery)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Card */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
            Enquiry Form
          </span>
          <h1 className="font-serif text-3xl font-semibold text-[#0B132B] mt-2">
            {contact.heading}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">{contact.intro}</p>

          <Suspense fallback={<div className="mt-6 text-sm text-slate-500">Loading consultation form...</div>}>
            <ContactForm />
          </Suspense>
        </div>

        {/* Sample Contact Details */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#0B132B] text-white rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-semibold">Contact Details</h2>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/30">
                Sample Placeholders
              </span>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium text-white">{details.address}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{details.locationLabel}</div>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline mt-1.5"
                  >
                    View area on map <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Telephone (sample)</div>
                  <div className="font-medium text-white">{details.phone}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">WhatsApp (sample)</div>
                  <div className="font-medium text-white">{details.whatsapp}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Email (sample)</div>
                  <div className="font-medium text-emerald-300">{details.email}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-400">Office Hours</div>
                  <div className="text-slate-200">{details.hours}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-xs text-amber-950 leading-relaxed">
            Replace the sample phone, WhatsApp, email, address, and office hours above with verified firm details before publishing.
          </div>
        </aside>
      </div>

      {/* FAQs */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F5247]">
            Before You Enquire
          </span>
          <h2 className="font-serif text-3xl font-semibold mt-1 text-[#0B132B]">
            Frequently Asked Questions
          </h2>
        </div>
        <FaqAccordion faqs={faqs} />
      </section>
    </div>
  );
}
