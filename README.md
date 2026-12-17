# Rajeev Neupane — Portfolio

Personal portfolio for Rajeev Neupane, SEO & Digital Growth Professional (Kathmandu, Nepal).

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Motion · Radix Dialog · MDX · Zod · Netlify (hosting + Forms)

## Quick start

```bash
# Node.js ≥ 20.9 (developed on 26.x)
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

| Script | Does |
|---|---|
| `npm run dev` | Dev server (drafts visible) |
| `npm run build` | Production build (drafts hidden) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check (run `npx next typegen` first on a fresh clone) |

## Project structure

```
src/
  app/                 Routes: / about work/[slug] blog/[slug] contact, not-found,
                       sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  components/
    layout/            SiteHeader (nav + mobile menu), SiteFooter, BackToTop
    sections/          Homepage sections (Hero, Clients, AboutIntro, Tools, Expertise,
                       FeaturedProjects, ExperienceTimeline, ContactCta)
    animations/        GSAP client islands: Reveal, Marquee, TimelineProgress,
                       ImageReveal, Parallax
    work/ blog/ contact/ analytics/ ui/
  content/blog/        Article registry (index.ts) + one .mdx file per article
  data/                site.ts, projects.ts, experience.ts, services.ts, tools.ts, clients.ts
  lib/                 content access, drafts, seo, schema (JSON-LD), analytics, contact, gsap
  types/content.ts     Content model (maps 1:1 to a future Sanity schema)
mdx-components.tsx     MDX element overrides (heading ids, links, tables)
```

## Editing content

All copy and data live in `src/data/*` and `src/content/blog/*`. Components never hard-code content.

### Verified-only rule (drafts)
- Unverified entries are marked `draft: true`; unverified strings start with `"[TBC]"`.
- **Development:** drafts show with a yellow "Draft · TBC" badge.
- **Production:** drafts and `[TBC]` strings are not rendered, draft routes 404, and they are excluded from the sitemap. Draft pages are `noindex` even when shown.
- To review drafts on a Netlify Deploy Preview, set `NEXT_PUBLIC_SHOW_DRAFTS=true` scoped to the **Deploy Previews** context only.

### Common edits
| Task | Where |
|---|---|
| Email, CV, availability, socials | `src/data/site.ts` (`email`, `resumePath`, `availability`, `socials`) |
| CV file | Put the PDF in `public/resume/` and set `resumePath: "/resume/<file>.pdf"` |
| Job dates and achievements | `src/data/experience.ts` (`start: "2024-03"`, `end: "present"`) |
| Publish a project | `src/data/projects.ts`: fill in the case study sections, add `thumbnail`/`gallery` (images in `public/images/projects/`), then remove `draft: true` |
| Show a metric | Add `outcome` / `results.metrics` **with `source`**. Only with client permission |
| Client logos | `src/data/clients.ts`: `permission: true` plus `logo: "/images/clients/x.svg"` |
| New article | Add an entry to `src/content/blog/index.ts` and create `src/content/blog/<slug>.mdx` |

## Contact form

The form is delivered by **Netlify Forms** (no API keys). `public/__forms.html` is a static copy of the form that Netlify detects at deploy time; the React form (`src/components/contact/ContactForm.tsx`) validates with the shared Zod schema (`src/lib/contact.ts`) and POSTs URL-encoded data to that path. Success is shown only after Netlify accepts the submission. Spam protection: honeypot (`company_site`, also Netlify's `netlify-honeypot`), a minimum fill time and Netlify's built-in spam filter.

1. Netlify → **Forms → Enable form detection**, then redeploy.
2. Netlify → **Forms → Form notifications → Add notification → Email notification**, form `contact`, your email address.
3. Submissions also appear under **Forms → contact** in the dashboard. Free plan: 100 submissions/month.

The form renders only in Netlify builds (`NETLIFY=true`) and in local dev. Locally, submissions show an error, since only Netlify processes the POST. If you change a field, update `public/__forms.html` to match.

## Analytics

| Tool | Loads when | Config |
|---|---|---|
| Vercel Analytics + Speed Insights | Only if hosted on Vercel (off on Netlify) | Vercel dashboard |
| Google Analytics 4 | `NEXT_PUBLIC_GA_ID` set **and** the visitor accepts the consent banner | `NEXT_PUBLIC_GA_ID` |
| Microsoft Clarity | `NEXT_PUBLIC_CLARITY_ID` set **and** the visitor accepts | `NEXT_PUBLIC_CLARITY_ID` |

The consent banner appears only if GA4 or Clarity is configured. Custom events (`src/lib/analytics.ts`) are `resume_download`, `contact_click`, `email_copy`, `outbound_click`, `project_view`, `form_submit` and `form_error`. They are emitted by one delegated click listener (`data-track` attributes) to avoid duplicates. GA4 page views are automatic.

**Search Console:** set `NEXT_PUBLIC_GSC_VERIFICATION` (or verify by DNS), then submit `https://<domain>/sitemap.xml`.

## SEO
- Per-page title, description, canonical, Open Graph and Twitter tags (`src/lib/seo.ts`). A generated OG image is at `/opengraph-image`.
- JSON-LD (`src/lib/schema.ts`): Person + WebSite (site-wide), BreadcrumbList (inner pages), BlogPosting (articles), CreativeWork (case studies). Properties with missing data are omitted.
- `robots.txt` disallows crawling on Netlify Deploy Previews and branch deploys (`CONTEXT` ≠ `production`).

## Theme (dark / light)
- Tokens live in `src/app/globals.css`: dark in `@theme`, light overrides in `[data-theme="light"]`. Use token utilities (`bg-bg`, `text-fg`, `text-accent`, …) and never raw hex, so both themes stay correct.
- The default is dark. The visitor's choice is stored as `localStorage["rn-theme"]` and applied before paint by the inline script in `src/app/layout.tsx`.

## Animation rules
- GSAP handles scroll-driven work (reveals, marquee, timeline progress, image wipes, parallax). Motion handles UI (mobile menu, filters, copy button, form). No element is animated by both.
- The hero reveal is **pure CSS** so the headline (the LCP element) paints immediately, with no wait for JS.
- Everything respects `prefers-reduced-motion`. All content is visible without JS. There is no scroll hijacking.

## Deployment (Netlify)

1. In Netlify, choose **Add new site → Import an existing project → GitHub**, and pick `SupitsRajeev/myportfolio`.
2. Netlify detects Next.js. Build settings come from `netlify.toml` (`npm run build`, Node 22). Leave them as they are.
3. Under **Site configuration → Environment variables**, add values from `.env.example`. Until a custom domain is set, the canonical URL falls back to Netlify's site URL.
4. Deploy. Each push to `main` redeploys automatically, and pull requests get Deploy Previews (not indexable).
5. **Domain management → Add a domain**, set the DNS records Netlify shows, then set `NEXT_PUBLIC_SITE_URL` to the domain and redeploy. HTTPS is issued automatically.
6. Verify the domain in Google Search Console and submit the sitemap.

## Maintenance
- `npm outdated` monthly. Next.js upgrades follow `node_modules/next/dist/docs/`.
- After content changes, run `npm run build` locally to catch errors before pushing.
- Re-check Lighthouse after adding images: use `next/image`, always set `alt`, and keep thumbnails ≤ 1920px.
