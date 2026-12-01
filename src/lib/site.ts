import rawSiteData from "@/content/site";

export interface SiteAsset {
  path: string;
  previewUrl: string;
  alt: string;
}

export type AssetKey =
  | "managingPartner"
  | "advisorPortrait"
  | "financialReview"
  | "accountingTeam"
  | "officeInterior"
  | "clientConsultation";

export type NavPageKey =
  | "home"
  | "about"
  | "services"
  | "whoWeServe"
  | "insights"
  | "contact";

export interface NavigationItem {
  label: string;
  href: string;
  page: NavPageKey;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  engagementModel: string;
  startingFee: string | null;
  complianceNote?: string;
}

export interface WhoWeServeItem {
  id: string;
  title: string;
  description: string;
  examples: string;
}

export interface InsightItem {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  excerpt: string;
  sourceName: string;
  sourceUrl: string;
  isSample: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  bio: string;
  imageKey: AssetKey;
  specialties: string[];
  isSampleProfile: boolean;
}

export interface ContactField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required: boolean;
  options?: string[];
}

export interface SiteData {
  demoContentNotice: string;
  brand: {
    name: string;
    legalName: string;
    tagline: string;
    founded: number | null;
    country: string;
    city: string;
    currency: string;
    credentials: string[];
    contact: {
      phone: string;
      email: string;
      address: string;
      secondaryAddress: string | null;
      whatsapp: string;
      hours: string;
      locationLabel: string;
      mapQuery: string;
    };
  };
  navigation: NavigationItem[];
  home: {
    hero: {
      eyebrow: string;
      title: string;
      description: string;
      primaryCta: string;
      primaryHref: string;
      secondaryCta: string;
      secondaryHref: string;
    };
    coreServicesHeading: string;
    whoWeServeHeading: string;
    whyChooseUsHeading: string;
    whyChooseUs: string[];
    credentialsHeading: string;
    credentialsIntro: string;
    closingCtaHeading: string;
    closingCtaText: string;
  };
  metrics: {
    value: string;
    label: string;
    detail: string;
  }[];
  assets: Record<AssetKey, SiteAsset>;
  about: {
    eyebrow: string;
    heading: string;
    overview: string;
    mission: string;
    vision: string;
    values: {
      title: string;
      description: string;
    }[];
    managingPartnerImageKey: AssetKey;
    teamHeading: string;
    teamIntro: string;
    experienceHighlights: string[];
    professionalRegistrations: {
      title: string;
      description: string;
      verified: boolean;
    }[];
  };
  services: ServiceItem[];
  whoWeServe: WhoWeServeItem[];
  insights: InsightItem[];
  team: TeamMember[];
  caseStudies: unknown[];
  contact: {
    details: SiteData["brand"]["contact"];
    heading: string;
    intro: string;
    formFields: ContactField[];
    submitLabel: string;
    successMessage: string;
    formNote: string;
  };
  faqs: {
    q: string;
    a: string;
  }[];
  referenceNotes: {
    topic: string;
    note: string;
    sourceUrl: string;
  }[];
}

export const siteData = rawSiteData as SiteData;

export const PAGE_ROUTES: Record<NavPageKey, string> = {
  home: "/",
  about: "/about",
  services: "/services",
  whoWeServe: "/who-we-serve",
  insights: "/insights",
  contact: "/contact",
};

const HREF_TO_ROUTE: Record<string, string> = {
  "#home": "/",
  "#about": "/about",
  "#services": "/services",
  "#who-we-serve": "/who-we-serve",
  "#insights": "/insights",
  "#contact": "/contact",
};

export function resolveSiteHref(href: string, page?: NavPageKey): string {
  if (page && PAGE_ROUTES[page]) {
    return PAGE_ROUTES[page];
  }
  return HREF_TO_ROUTE[href] ?? href;
}

export function getAssetSrc(key: AssetKey): string {
  const asset = siteData.assets[key];
  return asset.previewUrl || asset.path;
}
