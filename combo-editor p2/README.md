# Combo Editor

**Everything You Need, All in One Place.**

Combo Editor is a fast, privacy-first online tools platform offering browser-side **Photo Tools**, **CV & Career Tools**, and **PDF & Document Tools**, along with a **Dynamic Promotional Banner System**, **Blog Guides**, and **Visitor Counter**.

## Architecture & Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons
- **Client-Side Processing**: HTML5 Canvas API, `pdf-lib`, Web Workers / Browser Storage (`localStorage` for theme, CV drafts, banner config, and deduplicated session counters)
- **Database Schema (Supabase Ready)**: PostgreSQL migration in `supabase/migrations/001_initial_schema.sql` with Row Level Security (RLS)

## Implemented Phases

- **Phase 1 — Foundation & Branding**: Brand palette (`#171A3A`, `#7C5CFC`, `#55D6E8`, `#F5F6FC`), Bricolage Grotesque + Plus Jakarta Sans typography, light/dark mode, responsive 3-zone header, client router, SEO metadata.
- **Phase 2 — Homepage & Category Landing Pages**: Hero with live tool search, 3 main category cards, Popular & Recently Added tools, Dynamic Promotional Banner placements, Featured Blog articles, Privacy & Security overview, FAQs, and Footer with Global Visitor Counter.
- **Interactive Tool Workbenches**: Working browser-side Photo Tools (Image Resizer, Cropper, Compressor, Format Converter, Background Changer/Remover, Passport Photo Maker, Rotator, Flipper, B&W, Pixelate, Metadata Viewer), CV & Career Tools (Live Resume Builder with 12 templates + Print/PDF/JSON export, ATS Resume Checker, Cover Letter & Summary Generator), and PDF Tools (Merger, Splitter, Page Extractor/Remover, Rotator, JPG/PNG to PDF, Watermark, Page Numbering, Metadata Viewer via `pdf-lib`).

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub & Deployment Workflow

1. Push changes to the `main` branch on GitHub.
2. Connect the repository to Cloudflare Pages or your Node/Vite hosting platform (`npm run build`, output `dist/`).
3. Configure environment variables from `.env.example` in the hosting dashboard (never commit `.env`).
4. Run `supabase/migrations/001_initial_schema.sql` in your Supabase SQL Editor when connecting production persistence.
