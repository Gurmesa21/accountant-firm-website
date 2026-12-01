# Northline Accounting & Advisory — Production Next.js 14 Website

Built according to the `Accounting_Advisory_Gemini_Build_Kit` specification:
- `01_PROJECT_BRIEF.md` & `02_SRS_PAGE_SPEC.md` — Multi-page App Router architecture (`/`, `/services`, `/about`, `/case-studies`, `/insights`, `/contact`, plus `/api/consultation`).
- `03_REFERENCE_LOCK.md` & `04_CONTENT_GUIDE.md` — Driven by `src/content/sample-site-data.json` and official brand wordmarks (`northline-wordmark-light.svg`, `northline-wordmark-dark.svg`).
- `05_INTERACTIONS.md` — Interactive Corporate Tax & Working Capital Diagnostic Calculator, Filterable Case Studies, and Partner Intake Portal with API validation.
- `06_TECHNICAL_REQUIREMENTS.md` & `07_RESPONSIVE_SEO_DEPLOYMENT.md` — Next.js 14+ TypeScript, Tailwind CSS, JSON-LD `AccountingService` structured data, security headers, and OpenGraph metadata.

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm start
```

## Replacing Local Photo Assets
Place the 6 WebP photos from `Accounting_Advisory_Gemini_Build_Kit/assets/photos/` into `public/assets/photos/`:
- `public/assets/photos/advisor-portrait.webp`
- `public/assets/photos/financial-review.webp`
- `public/assets/photos/accounting-team.webp`
- `public/assets/photos/office-interior.webp`
- `public/assets/photos/client-consultation.webp`
- `public/assets/photos/managing-partner-portrait.webp`
