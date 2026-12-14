# Combo Editor: architecture and plan

## Architecture
GitHub (main) -> Cloudflare Workers Builds -> Workers + static assets -> Supabase
- Public pages are prerendered. Tools are React islands, loaded only on their own page.
- Files are processed in the browser (Web Workers for heavy work) and never uploaded.
- Phase 6 adds @astrojs/cloudflare for admin and API routes (on-demand rendering).
  Cloudflare Pages is not used: the adapter no longer supports it.
- Published posts and banner changes: render blog routes on demand with edge caching,
  so no rebuild is needed. Banners load client-side into fixed-size slots (no layout shift).

## Folders
    src/components/   ui, layout, banners, tools/{photo,cv,pdf}
    src/layouts/      page shells
    src/pages/        public routes, admin/, api/
    src/lib/          supabase clients, processing helpers
    src/workers/      Web Workers
    src/data/         tool registry (drives menus, search, sitemap)
    supabase/migrations/   SQL, RLS policies
    docs/

## Database
| Table | Key columns |
|---|---|
| admin_profiles | user_id PK -> auth.users, display_name |
| blog_categories, blog_tags | id, name, slug unique |
| blog_posts | id, slug unique, title, body, status draft/scheduled/published, publish_at, category_id FK, author_id FK, seo_title, meta_description, image_path |
| post_tags | post_id FK, tag_id FK, PK both |
| banner_placements | key PK, label, adsense_enabled, adsense_slot |
| promotional_banners | id, placement_key FK, desktop_path, mobile_path, width, height, target_url, alt, priority, active, starts_at, ends_at (check ends_at > starts_at) |
| website_settings | key PK, value jsonb, is_public |
| tool_settings | slug PK, visible |
| visitor_events | id, session_hash, path, tool_slug, created_at |
| visitor_statistics | day PK, visits, page_views, tool_uses |

Indexes: posts(status, publish_at), banners(placement_key, active, priority), events(created_at), events(session_hash).

## Row Level Security
- RLS on every table. `is_admin()` checks admin_profiles; only admins write.
- Public read: posts where status <> 'draft' and publish_at <= now(); categories, tags;
  banners that are active and inside their dates; settings where is_public.
- No public access to events. Counting goes through a rate-limited server route;
  only the total is exposed. Raw events are pruned after 30 days.
- Storage buckets `banners`, `blog`: public read, admin write.

## Phases
1 setup, theme, navigation · 2 home, categories, search · 3 photo · 4 CV · 5 PDF ·
6 Supabase + auth · 7 admin · 8 banners/AdSense · 9 blog CMS + 18 articles ·
10 analytics · 11 SEO, security, testing, launch

## Limits to plan around
- Supabase Free: small database and storage quotas; inactive projects are paused.
- Workers Free: daily request and CPU limits; 25 MiB per static file, so AI models load from a model host.
- Background removal: check licences. Some popular options are AGPL or non-commercial.
- PDF password protect/unlock needs a qpdf WebAssembly build (pdf-lib cannot encrypt).
- Word <-> PDF in the browser will not preserve complex layouts.
