# PROJECT_PROGRESS.md

Project root: `~/Documents/Portfolio` · Next.js 16.5.1 · Node 26.15.0 (`~/.local/node`)

| Phase | Status |
|---|---|
| 01 Discovery & reference analysis | ✅ Complete |
| 02 Branding & content strategy | 🟡 Copy written; verified facts used; personal details pending (see checklist) |
| 03 Design system | ✅ Complete ("Indexed" dark, approved 2026-12-15) |
| 04 Project initialisation | ✅ Complete |
| 05 Navigation & hero | ✅ Complete |
| 06 Homepage | ✅ Complete (content-dependent parts render as drafts) |
| 07 Projects & case studies | ✅ Built; all 3 projects are drafts pending permission and details |
| 08 Blog & additional pages | ✅ Complete; 1 draft article for review |
| 09 Animation & interactions | ✅ Complete |
| 10 SEO & analytics | 🟡 Implemented; GA4 / Clarity / Resend / GSC pending credentials |
| 11 Testing & optimisation | 🟡 Local QA done (below); re-test on Vercel after deploy |
| 12 Deployment & docs | 🟡 README + .env.example done; GitHub/Vercel/domain need your accounts |

---

## Phases 03–11 — 2026-12-15

**Completed**
- Design tokens (`src/app/globals.css` `@theme`), fluid type scale, 12-col grid, mono label system, hairline layouts.
- Content model (`src/types/content.ts`) and data files. Draft system: drafts are visible in dev, hidden plus 404 plus excluded from the sitemap in prod.
- Layout: sticky header with numbered nav, active-section tracking and hover text-roll. Mobile menu (Radix Dialog + Motion: focus trap, Esc, focus return). Footer with wordmark and back-to-top. Skip link.
- Homepage: Hero (search-result-snippet signature), client marquee (permission-gated), About, Tools, Expertise (sticky column), Featured work, Experience timeline (scroll progress), Contact CTA.
- `/work` with a URL-synced accessible filter, and `/work/[slug]` with the 12-part case-study template. `/blog` with a category filter, `/blog/[slug]` (MDX, TOC, reading time, author, related). `/about`, `/contact` (Server Action + Zod + honeypot + timing + rate limit + Resend), custom 404.
- SEO: per-page metadata, canonical, OG/Twitter, generated OG image, sitemap, robots (previews disallowed), JSON-LD (Person, WebSite, BreadcrumbList, BlogPosting, CreativeWork).
- Analytics: Vercel Analytics + Speed Insights (Vercel only), GA4 + Clarity consent-gated, one delegated event listener.

**Tests performed**
- `tsc --noEmit` ✅ · `eslint` ✅ (0 problems) · `next build` ✅ (all routes static/SSG).
- Route status: all pages 200. Unknown `/work/*`, `/blog/*` and other paths 404. In the prod build, draft routes 404 and the sitemap lists 5 URLs.
- axe-core (WCAG 2.2 AA + best practice) on 8 pages: **0 violations** (fixed: missing home `<title>`, invalid `<dl>`).
- Reduced motion: 0 hidden elements on every page.
- Mobile 390px: no horizontal overflow. Menu focus trap, Esc close and focus return verified.
- Lighthouse (mobile, simulated throttling, local prod build) for `/ /work /about /blog /contact`: **Performance 100, Accessibility 100, Best Practices 100, SEO 100**. LCP 0.8–0.9 s, TBT 0–10 ms, CLS 0.
- Contact form (dummy credentials): server validation messages, graceful delivery failure (Resend 401), input kept, no console errors.
- Bugs found and fixed: hero headline stuck off-screen (GSAP px/percent conflict); LCP 3.6 s → 0.9 s (CSS hero reveal); submit click swallowed by error-message layout shift; select value lost after failed submit; React key warning; OG image missing on inner pages.

**Not yet verifiable:** real email delivery, GA4/Clarity events, Vercel Analytics, the production domain, field Core Web Vitals.

**Build status:** ✅ passing

### Missing-information checklist
| Item | Needed for | Status |
|---|---|---|
| Dates for each ThinkMove role; confirm SEO Officer is current | Timeline, schema | ❌ |
| Responsibilities and achievements per role | Timeline | ❌ |
| Education: institution, programme (MSc IT – AI?), years | About | ❌ |
| Public email | Contact, footer, schema | ❌ |
| LinkedIn + other social URLs | Contact, footer, `sameAs` | ❌ |
| CV PDF | Download CV buttons | ❌ |
| Professional photo (optional) | About/OG | ❌ |
| Availability status | Hero indicator | ❌ |
| Per project: permission, role, period, case-study content, screenshots | Work | ❌ |
| Bankrate 488%: timeframe, source, baseline, permission | Results | ❌ |
| Client permissions | Marquee | ✅ Bankrate, Uniglobe, ThinkMove (text). Logos + NDIS names ❌ |
| Confirm tool list (drafts: Ahrefs, Semrush, Screaming Frog, Kali, Nmap, Burp…) | Tools | ❌ |
| Certifications (name, issuer, date, credential link) | Certifications, schema | ❌ (to be pasted) |
| Labs/CTF platform, username/rank, profile link | Security → practice | ❌ |
| Security tasks done at ThinkMove | Timeline | ❌ |
| Review/approve the draft article | Blog | ❌ |
| Domain name | Canonicals, Vercel | ❌ |
| GA4 ID, Clarity ID, Resend key + verified domain, GSC token | Phase 10 | ⏳ |
| GitHub + Vercel accounts | Phase 12 | ⏳ |

## Change request — 2026-12-15: sliders + dark/light mode

**Done**
- Dark/light theme switch in the header and mobile menu (`src/components/ui/ThemeToggle.tsx`), light tokens in `globals.css`, a no-flash inline script in `layout.tsx`, and a theme-aware timeline (GSAP now scales only; colour comes from CSS).
- Homepage featured work is now a slider (`src/components/work/WorkSlider.tsx`).
- Client strip published (permission confirmed). The marquee loops seamlessly with short lists.
- Header background made opaque (text showed through in light mode).

**Tests:** tsc ✅ · eslint ✅ · build ✅ · axe 0 violations in **both themes** (7 pages light, 2 dark) · theme persists across reload · toggle works from the mobile menu · slider: next/prev, arrow keys, mouse drag (drag doesn't open the card), counter reaches 03/03 · mobile 390px no overflow · prod HTML shows 3 permitted clients and no NDIS · Lighthouse mobile `/` and `/work`: 100/100/100/100, LCP 0.8–0.9 s, CLS 0.

## Change request — 2026-12-15: cybersecurity focus + certifications

Positioning stays **SEO-first plus cybersecurity** (Rajeev's choice). Cyber is presented as his main **study** focus. Labs/CTFs and security work at ThinkMove are confirmed to exist; the details are TBC.

**Done**
- New homepage section **§04 Security** (`src/components/sections/Security.tsx`, data in `src/data/security.ts`): 4 study focus areas, a live "response headers" readout and a hands-on practice list (draft).
- Security headers moved to one shared constant (`src/lib/security-headers.ts`). The server sends exactly what the page shows. Added HSTS and COOP.
- **Certifications** section on home (§07) and About (`src/data/certifications.ts`). It is hidden until real entries exist. Published certs feed Person `hasCredential` JSON-LD.
- Nav gains "Security". Section numbering updated. The About and home copy mentions the cyber focus. Draft tools added: Kali, Nmap, Wireshark, Burp, Metasploit, plus an IT & Support group. TBC security and support responsibilities added to the roles.
- Draft article: "When a hacked website stops ranking" (now `src/content/blog/hacked-website-seo.mdx`).
- LinkedIn not scraped (login wall and terms). Rajeev will paste the certifications.

**Tests:** tsc ✅ · eslint ✅ · build ✅ · axe 0 violations (home dark + light, about, new article) · headers verified with `curl -I`.

**Next:** fill in the checklist → publish drafts → deploy to Vercel → post-deploy QA (Phase 11 re-run on the live URL).

## Update — 2026-12-16: LinkedIn profile PDF imported

**Added (source: ~/Downloads/Profile.pdf):** ThinkMove role dates (Tech Support Sep–Dec 2024, SEO & Research Analyst Dec 2024–Sep 2025, SEO Officer Sep 2025–present), location, LinkedIn URL (footer, contact, `sameAs`), 2 AWS certifications published (shown on site + `hasCredential`), 2 certs as drafts (issuer unknown), education wording corrected (networking & IT security, not AI; still a draft).
**Open questions:** education structure and years, issuers for Foundations of Cybersecurity / Introduction to Network Analysis, whether to publish neupanerajeev203@gmail.com, "Technical Support" vs "Technical Support Intern".
**Tests:** tsc ✅ · eslint ✅ · `/` and `/about` 200 on dev server.

## Update — 2026-12-16 (b)
**Confirmed by Rajeev:** availability "Open to remote SEO, cybersecurity & AI work"; education (BSc (Hons) CS, London Met via Islington, 2022–2025; MSc IT Networking & IT Security, Islington, 2025–present); public email neupanerajeev203@gmail.com; Foundations of Cybersecurity issued by Google (Coursera); tools Ahrefs, Semrush, Screaming Frog, Kali, Nmap, Wireshark, Burp, Metasploit.
**Hero photo:** `public/images/rajeev-mountains.jpg` (from IMG_1080, GPS/EXIF stripped). Oval frame applied in `Hero.tsx`; not yet visually QA'd (paused by Rajeev).
**Still open:** Introduction to Network Analysis issuer; role bullets; labs/CTF; CV; project details; accounts/domain.
**Tests:** tsc ✅ · eslint ✅ (0 problems) · `/`, `/about`, `/contact` 200.
- 2026-12-16: Title confirmed as "Technical Support" (not Intern).
- 2026-12-16: Introduction to Network Analysis → issuer Security Blue Team (published; all 4 certs live).

## Update — 2026-12-16 (c): client logos
- 8 brands in the client strip (permission confirmed by Rajeev): Bankrate Nepal, Uniglobe College, ThinkMove Solutions, Enabling Communities (replaces the "NDIS service providers" draft), Explore Nepal Trails, Blue Lake Adventure (travelagencyinnepal.com), Plan A Trek, TM Studio.
- 7 logos taken from each brand's own site, trimmed, transparent, WebP, metadata-free, in `public/images/clients/`. Plan A Trek uses the site's dark-text variant (its header logo has white text). Uniglobe cropped to the logo (tagline and programme bar removed).
- Shown in full colour on uniform white tiles (`Clients.tsx`); type gains `logoSize` + `url`.
- Bankrate Nepal: logo still needed (site is behind a Vercel bot check), shown as a text tile for now.
- Tests: tsc ✅ · eslint ✅ · `/` 200 · all 7 logos in the HTML · tile preview checked visually.

## Update — 2026-12-16 (d): left ThinkMove
- Rajeev has left ThinkMove Solutions. SEO Officer end date → Dec 2026 (per LinkedIn). `site.currentRole` removed: the hero now shows "Previously: SEO Officer, ThinkMove Solutions"; JSON-LD no longer has `jobTitle`/`worksFor`. Home and About copy moved to the past tense. ThinkMove stays in the client strip.
- 2026-12-16 (e): client logos are greyscale by default and show full colour on hover, or on tap for touch screens (`src/components/ui/LogoTile.tsx`). tsc ✅ eslint ✅.
- 2026-12-16 (f): the client strip (`Marquee.tsx`) can be dragged or swiped, with momentum that eases back to the 40 px/s leftward cruise; a sideways trackpad swipe over it scrubs it. Default speed unchanged; vertical page scroll doesn't affect it. Drags never toggle a logo; taps still do. Reduced motion: static list. tsc ✅ eslint ✅. Not yet tested by hand in a browser.
- 2026-12-16 (g): Tools section shows a small icon badge per tool (`src/components/ui/ToolIcon.tsx`). Brand marks come from `simple-icons` (CC0, new dependency); Ahrefs, Screaming Frog, Nmap and the IT skills use Lucide icons. Monochrome, theme-aware, brighten on hover. tsc ✅ eslint ✅, checked visually on /about.
- 2026-12-16 (h): real Ahrefs and Nmap marks (from their own sites, converted to single-colour masks in `public/images/tools/`) replace the stand-in icons. Screaming Frog still uses a stand-in (its site returned 403). **Production build ✅**, tsc ✅, eslint ✅.

**Build status:** ✅ passing (2026-12-16)
- 2026-12-16 (i): tool icons light up in their brand colour on hover (icon, faint tint, border). Brands too dark for the dark theme (Notion) fall back to the foreground colour. tsc ✅ eslint ✅, CSS and colour values checked in the served page.

## Update — 2026-12-17: journal published, SEO, internal links, FAQs
- Rajeev reviewed and approved both articles; both are now **published** (dated 2026-12-17). Draft banners removed. Removed the unverified "adapted from his MSc IT (Artificial Intelligence) paper" note; education is Networking & IT Security.
- Keyword slugs: `/blog/hacked-website-seo`, `/blog/ai-hallucination-seo-content` (never live under the old slugs, so no redirects needed).
- On-page SEO: separate `seoTitle` (`<title>`, keyword first, ≤ 62 chars with the suffix) and `shortTitle` (breadcrumb) per article. Descriptions ≤ 155 chars. Keyword-led H2s. Inline links to verified primary sources (Google spam policies, web.dev hacked-site guides, Search Console help, arXiv/Nature papers).
- FAQ section per article (5 Q&As each, `src/components/blog/ArticleFaq.tsx`, native `<details>`) plus FAQPage JSON-LD built from the same registry text. Added "FAQs" to the TOC. Note: Google only shows FAQ rich results for well-known government/health sites, so this is about the content and semantics, not a rich-result guarantee.
- Per-article share image (`src/app/blog/[slug]/opengraph-image.tsx`). BlogPosting now has `@id`, `url`, `inLanguage`, `timeRequired`, `image`.
- Internal links: articles link to each other and to `/#security`; new homepage **§08 Journal** section (`LatestArticles.tsx`, Contact becomes §09); the Security section intro links the hacked-site article; the About bio links the journal and both articles. Journal page retitled "SEO, Cybersecurity & AI Articles".
- Breadcrumbs (already on every inner page, visible + BreadcrumbList) now show the short article name.
- **Tests:** tsc ✅ · eslint ✅ · production build ✅ · sitemap lists 7 URLs · titles/descriptions/OG tags/robots checked in served HTML · JSON-LD parses (BreadcrumbList, BlogPosting, FAQPage, Person, WebSite) · OG images 200 · axe 0 violations on both articles, home (dark + light), about, blog · FAQ and Journal sections checked visually in both themes.

## Update — 2026-12-17 (b): article images
- 6 original diagrams/illustrations (no stock, no fake screenshots; examples use example.com and a fictional "Example Treks"), drawn in the site's style and fonts, 1600×900 WebP, metadata-free, 38–58 KB each, in `public/images/blog/<slug>/` with descriptive file names. Generator script kept outside the repo.
- Each article: a featured image under the hero (`next/image`, `priority` → preload, explicit width/height, responsive `sizes`, caption) plus 2 in-body `<Figure>` images (MDX component in `src/mdx-components.tsx`: `<figure>`/`<figcaption>`, lazy-loaded, descriptive alt). Served as AVIF/WebP by next/image.
- BlogPosting `image` is now an ImageObject (url, width, height, caption). Journal list rows show the featured image as a thumbnail (decorative, `alt=""`, since the title is the link). The social share card is still the generated title card.
- Reading time ignores `<Figure>` markup.
- **Tests:** tsc ✅ · eslint ✅ · build ✅ · img attributes checked in served HTML · featured image preloaded · axe 0 violations (both articles, blog list; dark + light) · no overflow at 390 px · visual check desktop + mobile.

## Update — 2026-12-17 (c): contact form → Netlify Forms
- Rajeev chose Netlify Forms over Resend (no API key). Resend Server Action removed; no env vars needed for the form.
- `public/__forms.html` (static, noindex) registers the `contact` form with Netlify (`data-netlify`, `netlify-honeypot="company_site"`). `ContactForm.tsx` validates with the shared Zod schema, then POSTs URL-encoded data there; success only after Netlify returns 2xx. Honeypot + 3 s minimum fill time (checked after validation) + Netlify spam filter. The per-IP rate limit is gone (it needed a server action).
- The form renders only in Netlify builds (`NETLIFY=true`) and in local dev; elsewhere the page shows email/LinkedIn only.
- **Rajeev to do after deploy:** Netlify → Forms → Enable form detection → redeploy → Form notifications → Email notification → neupanerajeev203@gmail.com. Then send a live test.
- **Tests:** tsc ✅ · eslint ✅ · build ✅ (with and without NETLIFY) · browser: validation errors, honest error on failed POST with values kept, success with Netlify mocked (payload checked), bot path posts nothing · axe 0 violations on /contact.

## Update — 2026-12-17 (d): section spacing
- Rajeev found the gaps between sections too large. Cause: `.section` padded top and bottom with clamp(5rem, 12vw, 10rem), so sections were up to 320 px apart on desktop (160 px mobile), and other pages mixed `pb-24`/`pb-32`.
- One rhythm now: `.section` = clamp(3rem, 5.5vw, 5rem) each side; new `.section-end` (last block before footer or a `.section`) and `.section-stack` (two-step gap) in `globals.css`. Applied on About, Work, Blog, Contact; Tools no longer drops its top padding.
- Measured (visible ink to ink): homepage and About sections 158 px apart at 1440 px, 96 px at 390 px; 79/48 px before the footer on every page (was 320/160 and 80–320 mixed).
- tsc ✅ · eslint ✅ · build ✅ · checked visually desktop + mobile.

## Update — 2026-12-17 (e): light theme colours
- Rajeev likes dark mode; light mode looked off. Problems found: muddy beige page (#f4f3ef) with cards darker than the page, a dull olive accent (#3d7400) that lost the lime identity, pastel nav icons that vanished on light, and dark article diagrams sitting as black slabs.
- New light "paper" palette in `globals.css`: bg #f7f7f4, white surfaces, cleaner lines, accent text #2f7a00 (≥ 4.5:1 on every light surface; contrast figures in the CSS comment).
- New tokens `--color-accent-fill` / `--color-accent-fill-ink`: lime #b7ff5a with dark ink for solid accents (primary buttons, contact submit, active filters, skip link, consent button) in **both** themes. Buttons now invert to fg/bg on hover.
- Nav glyphs get a deeper light-theme colour each (`NavGlyph.tsx`, `in-data-[theme=light]` variant).
- Article diagrams: `-light.webp` variants of all 6 (same layouts, light palette) and `ThemedImage.tsx`, which renders both and lets CSS (`.theme-dark-only` / `.theme-light-only`) show the matching one; both lazy, so the hidden one never downloads.
- theme-color meta updated to #f7f7f4. Dark theme values unchanged.
- **Tests:** tsc ✅ · eslint ✅ · build ✅ · axe 0 violations on 7 pages × 2 themes · each theme shows and downloads only its own images · visual check of home, security, contact, article in light.

## Update — 2026-12-17 (f): hero photo → lime duotone
- Rajeev asked for a new style for the homepage photo; picked **A · lime duotone** from 4 mockups (duotone, halftone, ASCII, 1-bit dither). The photo (and the original IMG_1080) is black-and-white, so a natural-colour option needs a colour photo from him.
- Pre-rendered per theme (not a CSS/SVG filter, which is heavy on the tilting/zooming element and uneven in Safari): `public/images/profile/rajeev-mountains-duotone-{dark,light}.webp`, gradient-mapped from `rajeev-mountains.jpg` (dark: #101010→#b7ff5a; light: #17330a→#c4ff7a), metadata-free. Kept the B&W original as the source.
- `HeroPortrait` takes `src` + `lightSrc`, renders both with `.theme-dark-only/.theme-light-only`, both lazy + `fetchPriority="high"` so only the active theme's file downloads. Spider now dark ink (`text-accent-fill-ink`) and the thread grey, so they read on the lime sky. Alt text updated.
- **Tests:** tsc ✅ · eslint ✅ · build ✅ · each theme downloads only its own photo (desktop + mobile) · axe 0 on `/` both themes · throttled LCP: desktop = hero photo at 1.28 s, mobile = headline at 0.25 s (both < 2.5 s).
- 2026-12-17 (g): **spider walk.** Clicking/tapping the hero photo (a real `<button>`, keyboard works) sends the hanging spider off its thread and four smaller ones after it (Rajeev asked for multiple), running laps of the photo's edge in both directions at different sizes/speeds (SMIL `animateMotion`, started with `beginElementAt`); the small ones vanish into the keystone, the main one returns to its thread (~8.6 s total, button disabled meanwhile). Thin lime halo filter keeps the dark spiders visible on dark rocks. Reduced motion: no button, no walk. Tested in Chrome: 5 walkers during, reset after, Enter key works, axe 0 both themes (motion on).
- 2026-12-17 (h): **spider swarm** (Rajeev wanted many more, all over the photo). Each click releases a wave of 24 spiders that crawl in from random edge points, wander across the photo on smooth random paths (Catmull-Rom → Bézier) and leave; the hanging spider joins the first wave and returns to its thread. Clicks stack up to 3 waves (~73 spiders). Constant speed, each trip clamped to 4–8 s, entries spread over 2.5 s. One shared halo filter for the whole swarm. Tested: 73 walkers at ~61 fps even with 4× CPU throttling, 4th click ignored, everything cleared and the hanging spider back after the waves, axe 0 both themes.
- 2026-12-17 (i): **footer sunflower** (Rajeev's request). `src/components/ui/Sunflower.tsx`, in the footer's bottom bar on every page. Drawn in SVG from code: two rings of 16 petals, 89 seeds placed by the golden angle (Vogel's model). Click → "Do you want a sunflower?" Yes → message · No → "Good." (message text since updated, see (j)) Non-modal dialog: focus moves in, Esc / outside click / Close return focus to the flower, `aria-expanded`. Reduced motion: no rotation/burst. Tested both answers, keyboard, focus return, no overflow at 390 px, axe 0 (dark + light).
- 2026-12-17 (j): **sunflower made special** (Rajeev: "make it cooler… something special"; name changed to **Ms Khadka**). Three layers of shaped gradient petals with deterministic jitter, 144-seed golden-angle head with domed disc and glow; footer flower sways, opens and turns on hover. "Yes" grows a full sunflower (stem draws, leaves unfold, petals bloom one by one, seeds spiral in), then "A note from Rajeev · I am committed to *Ms Khadka.*" in a gold shimmering script (Dancing Script, `preload: false`, deeper gold in light mode for contrast) with a hand-drawn underline, petals drifting down, gold-to-lime gradient border. "No": the flower droops + "Good." All motion is CSS inside a no-preference block (reduced motion shows the finished state). Tested: both answers, both themes, 390 px, reduced motion, axe 0, no overflow.
- 2026-12-17 (k): **hero photo simplified** (Rajeev didn't like the frame or anything around it). Removed the arch shape, outline, feet, keystone, scan line, "Himalaya, Nepal · RN" caption and the Trekking/Anime/Gaming chips. The photo is now a plain rectangle (3:4, small radius); the spider hangs from its top edge, and the click swarm, tilt and glare still work (swarm now uses the rectangle's edges). Unused `portrait-scan` keyframes removed. axe 0 in both themes and at 390 px, no overflow.

## Update — 2026-12-18: more interactive homepage
- Rajeev found the site too minimal and asked for it to be a bit more interactive. Four additions, no new dependencies:
  - **Hero search** (`HeroSearch.tsx`, index in `src/lib/search.ts`): the search-result card is now a working search over the site's own published content. Suggestion chips, Enter opens the top result, Esc clears. Empty state is still Rajeev's own result, server-rendered.
  - **Security terminal** (`Terminal.tsx`): type `help`, `whoami`, `headers`, `focus`, `tools`, `certs`, `articles`, `contact`, `clear`; arrow-key history and tap buttons. Output comes from the site's data; nothing is executed or sent.
  - **Expertise accordion** (`ExpertiseList.tsx`): rows open and close independently, first one open. Closed text stays in the HTML.
  - **Cursor glow** on the search card, terminal, tools, security and expertise items (`Spotlight.tsx` + `.spot`). Mouse devices only.
- **Tests:** tsc ✅ · eslint ✅ · build ✅ · headless Chrome, desktop + 390 px, both themes: search, accordion and terminal work, no overflow, no console errors, axe 0 violations on `/` · reduced motion checked. Lighthouse not re-run.
- Removed the leftover Netlify bot branch from GitHub (its fix was already in `main`).
- 2026-12-18 (b): Tools: Development (HTML & CSS, WordPress, Python) and IT & Support (Windows & macOS troubleshooting, networking basics, ticketing / helpdesk tools) published at Rajeev's request. New group "This site is built with" (Next.js, React, TypeScript, Tailwind CSS, GSAP, Git & GitHub, Netlify) with brand icons. They also appear in the terminal's `tools` command and the hero search. Still drafts: PageSpeed Insights, Google Workspace, Notion.

## Update — 2026-12-18 (c): animations
- Rajeev asked for some cool animations. All GSAP (already installed; SplitText and ScrambleText plugins) or CSS, all off under reduced motion:
  - **Hero name** (`NameWave.tsx`): letters near the cursor lift and turn accent-coloured. Text is split only on the first mouse move, so load and touch devices are unaffected. Also fixed the clipped descenders of "j" and "p".
  - **Section titles** (`TitleReveal.tsx`): words rise out of a mask. **Section labels** (`Decode.tsx`): decode from random characters.
  - **About text** (`ReadingLight.tsx`): words light up from muted to foreground with scroll.
  - **Terminal**: types its first command when scrolled into view; stops as soon as the visitor runs something.
  - **Header**: scroll progress line (CSS scroll timeline; browsers without support skip it).
- **Tests:** tsc ✅ · eslint ✅ · build ✅ · headless Chrome: home at desktop (both themes) and 390 px (dark), plus About, Journal, Work, Contact: axe 0, no overflow, no console errors, CLS 0 on home.
- **Performance:** throttled mobile LCP (1.6 Mbps, 150 ms, 4× CPU; hero photo) ≈ 2.8 s, vs ≈ 2.6 s for the version before 2026-12-18. JS 275 KB vs 263 KB. Both slightly over the 2.5 s budget; loading the photo eagerly did not help. Re-check on the live URL.
