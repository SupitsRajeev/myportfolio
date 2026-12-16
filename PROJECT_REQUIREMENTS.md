# PROJECT_REQUIREMENTS.md — Rajeev Neupane Portfolio

Status: **Approved** — "Indexed" dark direction approved 2026-12-15. Light theme added on request (2026-12-15).
Last updated: 2026-12-15

---

## 1. Reference analysis (aditya-gupta.com.np) — inspiration only

Pages examined: `/`, `/work`, `/web-design/1` (one case study). The pages were fetched as rendered text, not raw HTML. Fonts, hex colours, CSS values and animation libraries could not be detected, so they are marked *undetermined* below. A browser capture would be needed to confirm them.

| Area | Observation | What we take (pattern, not content) |
|---|---|---|
| Framework | Next.js confirmed (`/_next/image`, `/_next/static`) | Same stack family |
| Navigation | Six numbered anchor items ("Home 01" … "Experience 06"), theme toggle, "Connect" CTA, "Menu" button on mobile. Duplicated labels suggest a hover text-roll | Numbered nav and a hover text-roll in our own style |
| Hero | Role line, discipline tags, résumé button, short intro, "partnering with teams at" logo strip | Strong typographic hero with an immediate credibility strip |
| Clients | Logo set duplicated in markup, so most likely an infinite marquee | Marquee, only with logos we have permission to use |
| About | Portrait, a short paragraph, then a tool icon list | About and tools as separate homepage sections (per brief) |
| Expertise | 4 cards: title, one-liner, link | 6 services with richer descriptions |
| Projects | Cards with year, title, "CASE STUDY" label, uppercase tags, a 1920px thumbnail. `/work` is one flat grid with no filters | Add filtering, industry/services/outcome fields |
| Case study | Title, external link, summary, Challenges, Solutions, Impact, a 9-image gallery, back link. No meta fields, no next/prev | Much deeper 12-part template, meta sidebar, related projects |
| Experience | Grouped by company, "Current Employer" tag, type, period, description, skill tags | Grouped-by-organisation timeline that shows the promotions (Intern → Analyst → Officer) |
| Contact/Footer | Eyebrow + big statement, "Get in Touch", click-to-copy email, socials, copyright | Same functional set plus a real form on `/contact` |
| Theming | Light/dark logos and a toggle | Dark-first; light theme optional (see §4) |

**Where we differ deliberately** (original identity, not a re-skin):
- The concept comes from the owner's own field. We use **search and data language** as the visual system: ranked/indexed section numbering, mono "data labels" (URL paths, dates, metrics), and hairline-rule layouts that read like a well-structured report rather than a designer's gallery.
- We add a real blog, project filtering, deep case studies, structured data and analytics. None of these are present on the reference.
- No portrait-swap gimmick, no copied copy, assets, logos or code.

---

## 2. Sitemap

```
/                     Home (10 sections, see §3)
/about                Extended bio, career journey, philosophy, education, interests
/work                 All projects + filter (by category / industry)
/work/[slug]          Case study (12-part template)
/blog                 Articles + category filter
/blog/[slug]          Article (MDX, TOC, related, author)
/contact              Contact form + direct channels
/not-found            Custom 404
/sitemap.xml          Generated
/robots.txt           Generated
/opengraph-image      Generated OG images (per route where useful)
/resume/*.pdf         CV download (static file — PENDING)
```

## 3. Homepage section order

1. Navigation — sticky, numbered anchors, mobile menu
2. Hero — name, positioning, intro, location, CTAs (Explore Work / Download CV)
3. Clients — marquee (only permitted logos, otherwise a text-only list)
4. About intro — short bio + link to `/about`
5. Tools — categorised (SEO, Analytics, Research, Development, Security, Productivity)
6. Expertise — 6 services
7. Featured projects — 3 cards + link to `/work`
8. Experience — timeline (ThinkMove Solutions progression)
9. Contact CTA — statement, email copy, LinkedIn, link to `/contact`
10. Footer — wordmark, nav, socials, location, ©, back-to-top

## 4. Design direction (PROPOSED — needs approval)

**Concept: "Indexed."** An editorial dark layout organised the way a well-structured site is organised for a crawler: numbered sections, clear hierarchy, nothing decorative without a job.

- **Palette (dark):** bg `#101010`, surface `#161616`, text `#F5F5F5`, muted `#A0A0A0`, border `#292929`, accent `#B7FF5A` (used sparingly: focus rings, active states, key metrics, availability dot).
  - Contrast check: `#A0A0A0` on `#101010` ≈ 7.6:1 ✓; `#B7FF5A` on `#101010` ≈ 16:1 ✓; never accent text on light backgrounds.
- **Light theme:** recommended as a *phase-2 nicety*. Tokens are built so it costs little (bg `#F4F3EF`, text `#111`, accent darkened to `#3F7A00` for AA contrast). It ships only if approved.
- **Type:** *Space Grotesk* (display/headlines, tight tracking), *Inter* (body/UI). Optional third face *JetBrains Mono* for small data labels (dates, paths, metrics). It is the main carrier of the "search/data" identity, ~1 weight subset. All three load via `next/font` (self-hosted, `display: swap`).
- **Scale:** fluid `clamp()` scale. Display ≈ 56–168px, H2 40–88px, body 16–18px, labels 12–13px uppercase +0.08em.
- **Grid:** 12-col desktop / 6-col tablet / 4-col mobile, max-width 1440, 24/32/48px gutters, 8px spacing base.
- **Surfaces:** hairline 1px borders, near-square corners (0–4px radius), no glassmorphism, no gradients except one subtle noise/grain option.

## 5. Functional requirements

| # | Feature | Notes |
|---|---|---|
| F1 | Desktop + mobile nav, anchor links, active-section state | Mobile menu: focus trap, Esc closes, scroll lock |
| F2 | Theme switch | Only if light theme approved; no-flash inline script, no extra dependency |
| F3 | Project filtering | Client component, URL-synced (`?category=`), accessible (`aria-pressed`) |
| F4 | Dynamic case studies | `generateStaticParams`, SSG |
| F5 | Blog list + detail | MDX, TOC from headings, reading time, related posts |
| F6 | CV download | Static PDF in `/public/resume/` — **hidden until file supplied** |
| F7 | Copy email | Clipboard API + fallback, live-region confirmation |
| F8 | Contact form | Server Action + Zod validation, honeypot + rate limit (+ Cloudflare Turnstile optional), Resend delivery. **Pending credentials**: until configured, the form is not rendered and only direct email/LinkedIn show. No fake success. |
| F9 | 404 page | Branded, with links back |
| F10 | Outbound/social links | `rel="noopener noreferrer"`, analytics event |

## 6. Technical specification

- **Framework:** Next.js (latest stable at install time, App Router), React, TypeScript strict
- **Styling:** Tailwind CSS v4 + CSS custom properties (tokens in `globals.css` `@theme`)
- **Animation:** GSAP + ScrollTrigger + `@gsap/react` (`useGSAP` for automatic cleanup) for scroll/timeline work; `motion` (Motion for React) for menu, buttons, hover, card transitions. Rule: one element = one library. `gsap.matchMedia()` + `prefers-reduced-motion` gate; no scroll hijacking, no smooth-scroll library.
- **UI:** Radix primitives only where needed (Dialog for mobile menu, maybe ToggleGroup for filters); Lucide icons
- **Content:** TypeScript data in `src/data/*` (projects, experience, services, tools); MDX articles in `src/content/blog/*.mdx` via `@next/mdx` or a minimal loader. Typed interfaces shaped to map 1:1 onto a future Sanity schema.
- **Rendering:** Server Components by default; client islands only for nav, animation wrappers, filter, copy button, form.
- **Images:** `next/image`, AVIF/WebP, explicit `sizes`, priority only on the LCP element.
- **SEO:** Metadata API per route, canonical, OG/Twitter, `sitemap.ts`, `robots.ts`, JSON-LD (Person, WebSite, BreadcrumbList, Article, CreativeWork/case study). Schema only reflects visible content.
- **Analytics:** GA4 via `@next/third-parties` (consent-gated, Consent Mode v2), Microsoft Clarity (consent-gated), `@vercel/analytics`, `@vercel/speed-insights`. Single `track()` helper to avoid duplicate events. Events: `project_view`, `resume_download`, `contact_click`, `email_copy`, `outbound_click`, `form_submit`.
- **Performance budget:** LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; home route JS ≤ ~150 KB gz; GSAP loaded only in client islands that use it.
- **Accessibility:** WCAG 2.2 AA. Skip link, visible focus (accent ring), semantic landmarks, one H1 per page, labelled form fields with inline errors, `aria-live` for status, keyboard-operable everything.
- **Deploy:** GitHub → Vercel, custom domain, HTTPS (Vercel-managed).

### Folder structure
```
src/
  app/ (about, work/[slug], blog/[slug], contact, layout, page, not-found, sitemap.ts, robots.ts, globals.css)
  components/ layout/ sections/ animations/ ui/
  content/blog/*.mdx
  data/ projects.ts experience.ts services.ts tools.ts site.ts
  hooks/ lib/ (analytics, seo, schema, mdx) types/
public/ images/{profile,projects,clients} icons/ resume/
```

### Dependencies (planned, minimal)
`next react react-dom typescript tailwindcss gsap @gsap/react motion lucide-react zod resend @vercel/analytics @vercel/speed-insights @next/third-parties @next/mdx` (+ 1–2 Radix packages as needed). No smooth-scroll, no UI kit, no CSS-in-JS.

## 7. Content integrity rules

- Only verified facts. Every unverified field is a typed placeholder: `{ verified: false, value: "[TBC: …]" }`. Unverified fields are **not rendered** in production builds, and they show as visible yellow "TBC" chips in development.
- The Bankrate Nepal "+488% organic traffic in 2 months" claim stays hidden until the timeframe, measurement source (GA4/GSC), baseline and client permission are confirmed.
- Client logos only with written permission; otherwise text names, or the section is omitted.

## 8. Implementation decisions (recorded during build)

| Decision | Reason |
|---|---|
| Next.js 16.5 with **Cache Components off** | The site is fully static content. Classic SSG allows `dynamicParams = false` (clean 404s) and avoids request-time rules. |
| Hero entrance in **CSS**, not GSAP | A JS-driven reveal held LCP at 3.6 s (mobile, throttled). The CSS version starts at first paint and brings LCP to 0.9 s. GSAP is still used for every scroll-driven animation. |
| Three fonts (Space Grotesk, Inter, JetBrains Mono 400) | The mono face carries the "data/index" identity. It is a single weight, self-hosted via `next/font`. |
| Resend via REST `fetch` (no SDK) | One fewer dependency. |
| `remark-gfm` added | Needed for tables in MDX articles. |
| No smooth-scroll library | Avoids scroll hijacking; the CSS `scroll-behavior` respects reduced motion. |
| Typographic project covers | There are no real screenshots yet. We use no stock or fake imagery. Real thumbnails replace covers automatically. |
| Dark/light theme switch (added 2026-12-15) | Requested by Rajeev. Dark is the default. The choice is saved in `localStorage` (`rn-theme`) and applied by an inline script before paint, so there is no flash. Light tokens are in `globals.css` under `[data-theme="light"]`: accent `#3d7400` with white ink for AA contrast. Circular View-Transition reveal, a cross-fade fallback, and instant under reduced motion. |
| Homepage work slider (added 2026-12-15) | Requested. Native scroll-snap (touch/trackpad), mouse drag, prev/next buttons, ←/→ keys, counter and progress bar. No carousel library. ~2.4 cards per view on desktop. |
| Client strip live (2026-12-15) | Rajeev confirmed permission. Bankrate Nepal, Uniglobe College and ThinkMove Solutions are shown as text. "NDIS service providers" stays draft until real names are given. The marquee repeats short lists so the loop has no gap. |
