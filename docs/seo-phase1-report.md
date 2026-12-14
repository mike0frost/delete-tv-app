# DELETE TV: Phase 1 SEO and AI discoverability report

14 December 2026. Branch `feature/seo-ai-discoverability`. Nothing is pushed or deployed, and no Sanity content or schema was changed in production.

## Executive summary

The site now tells search engines and AI systems what DELETE TV is, on every page: descriptions, sharing cards, structured data, a real homepage heading, an honest sitemap and an `llms.txt`. The nine news images drop from 22.2 MB to 0.81 MB. The countdown, submit links, newsletter backend, analytics and URLs are unchanged.

**Security update:** Next.js is upgraded from 16.2.3 to 16.5.1 and the unused Wix image host is removed, after approval.

## Audit findings and verification

| # | Finding | Verified | Status |
|---|---|---|---|
| 1 | No structured data | Yes | Implemented, needs external validation after deploy |
| 2 | No homepage H1 | Yes | Implemented and verified |
| 3 | No social metadata on homepage and season pages | Yes | Implemented; live card previews need checking after deploy |
| 4 | Inconsistent season naming | Yes | Implemented and verified ("Season 13 – Open Call 2027") |
| 5 | News items lack headlines, links, alt text | Yes | Code and fields ready; content awaits your approval |
| 6 | Thin season pages | Yes | Later phase |
| 7 | No archive index, no llms.txt | Yes | `llms.txt` implemented; index is a later phase |
| 8 | Newsletter field unlabelled | Yes | Implemented and verified |

Also found and fixed: every page without its own canonical (including 404s) claimed to be the homepage; the sitemap stamped all pages with the build time and only refreshed on deploy.

## Implemented and verified

- Titles, descriptions, canonicals, Open Graph and Twitter cards.
- New homepage sharing card (`app/opengraph-image.jpg`). Season pages use their cover; Season 12 uses the brand card because its cover is a local square file that cards would crop.
- Homepage `h1`, and `h2`/`h3` headings on season pages. No visual change.
- JSON-LD: Organization, WebSite (all pages); CollectionPage and ItemList (home); WebPage, BreadcrumbList, FAQPage (open call); CollectionPage, BreadcrumbList (seasons).
- `llms.txt`, generated from Sanity season data. Experimental: no search engine is obliged to read it.
- Sitemap refreshes hourly and uses Sanity edit dates.
- News images resized by Sanity's CDN, lazy loaded, with dimensions.
- Newsletter label and status announcements; names for the image viewer buttons.
- One new sentence in "About The Channel" (OKTO TV and the DELETE TV Award). This is the only visible layout change: that box is taller.
- Earlier lint errors in the edited files cleared.

## Not applicable

- **Event:** the deadlines are not event dates, and no public venue or stream URL exists for April to August 2027.
- **Movie, VideoObject, Person:** Sanity holds 0 film documents. Splitting the artist text into people would be guesswork.

## Sanity schema changes (code only, all optional)

- `season`: `seoTitle`, `seoDescription`, `coverAlt`.
- `newsItem`: `headline`, `description`, `altText`, `link` (http/https only).

Empty fields fall back to current behaviour. They appear in the Studio only after `npx sanity deploy`, which needs your approval and a new deploy token.

## Files modified

`app/layout.tsx`, `app/page.jsx`, `app/open-call-2027/page.jsx`, `app/broadcast/[slug]/page.jsx`, `app/components/ImageLightbox.jsx`, `app/components/NewsletterForm.jsx`, `app/sitemap.js`, `sanity/lib/queries.ts`, `sanity/schemas/season.ts`, `sanity/schemas/newsItem.ts`. New: `app/lib/site.js`, `app/components/JsonLd.jsx`, `app/llms.txt/route.js`, `app/opengraph-image.jpg` and its alt text, this report and the Phase 2 proposal.

## Upgrade notes

`experimental.agentUpgrade: false` stops Next.js writing upgrade reminders for AI tools into `AGENTS.md`; `next dev` rewords its standard note there. The dev server on Windows printed a libuv assertion line while still serving every page. Checked after the upgrade: clean build, lint, type check, images, news viewer, countdown, submit links, page status codes.

## Before and after

| | Before | After |
|---|---|---|
| Pages with structured data | 0 | all |
| Homepage H1 | none | DELETE TV |
| Pages with sharing cards | open call only | all |
| Unlabelled form fields | 1 | 0 |
| `/llms.txt` | 404 | 200 |
| News grid images | 22.2 MB | 0.81 MB |

## Test results

- Lint clean on `app` and `sanity`; type check and production build pass. The repository has no automated tests.
- JSON-LD parses on all checked pages. Not yet run through Google's Rich Results Test or validator.schema.org.
- 16 internal pages return 200, no broken anchors; a missing season returns 404.
- Desktop 1280px: section sizes match the live site except the About box. Mobile 375px: no sideways scrolling.
- Countdown, both submit links and the analytics script present. Newsletter: label and field validation checked; nothing was submitted.
- FilmFreeway rechecked today: deadlines, fees, runtime and rights wording still match.
- Obscura was used for the live-site audit; layout checks and screenshots used a Chromium browser.

## Crawlers

`robots.txt` is unchanged and allows everything. Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, GPTBot, ClaudeBot, Claude-SearchBot and PerplexityBot user agents all receive 200 (tested by user agent only, not from their real networks).

- **Search and retrieval:** Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot.
- **Model training:** GPTBot, ClaudeBot, CCBot, and the Google-Extended control token.

Both groups are currently allowed. Blocking training while keeping search is your policy decision.

## Security and privacy

No new tokens, environment variables, cookies or trackers. New queries read only public season and news fields. CMS text in JSON-LD is escaped. Anything typed into the new Sanity fields is public.

Existing issues, not changed here:

1. Fixed: Next.js 16.5.1 has no open advisories in `npm audit`, which now reports no critical issues. 15 high and 25 moderate entries remain in other packages; review them separately.
2. The Sanity dataset is public. Do not import private FilmFreeway data into it.
3. The newsletter endpoint has no rate limit and reveals whether an address is subscribed.
4. Sanity CORS origins remain unchecked.

## Risks

- After 31 December the homepage banner, open call text and poster still name that date. The countdown switches by itself. `llms.txt` lists both deadlines.
- "OKTO TV" and "DELETE TV Award" are not on the FilmFreeway listing. They come from you and the existing site.
- Ranking and AI citation cannot be guaranteed by any of this.

## Manual actions

1. Review, then approve pushing this branch.
2. After deploy: run the Rich Results Test, check a link preview, and submit the sitemap in Google Search Console and Bing Webmaster Tools.
3. In Vercel, redirect `www.delete-tv.com` to `delete-tv.com`, and remove or redirect `app.delete-tv.com` and the duplicate projects. They serve full copies of the site (canonicals point to the main domain).
4. Approve the news texts below, and the Studio deploy.

## Proposed news texts (not written to Sanity)

Check the name spellings; they were read from the artwork.

| Order | Headline | Alt text |
|---|---|---|
| 10 | Open Call 2027: Experimental Filmmakers Wanted | Open call poster: a figure with a television head showing a blue eye. Films up to 10 minutes. |
| 9 | DELETE TV Winner 2026: John T. Williams, "Nova" | Winner announcement with a blue-lit android portrait. |
| 8 | Submissions open | Neon "DELETE TV Submissions Open" graphic on a collage of screens. |
| 7 | Thank you from the 2026 season | 2026 season collage thanking artists; winner to be announced by the end of August. |
| 6 | Broadcast on OKTO TV: 29 July 2026 | Poster listing Emiliano Ruggiero, Oliver Chadwick and Mike Frost, 9.35 pm CET. |
| 5 | Broadcast on OKTO TV: 1 July 2026 | Poster listing Vasco Diogo, Scottish Ballet, Luis Carlos Rodríguez and Ari Van Exem, 9.35 pm CET. |
| 4 | Broadcast on OKTO TV: 3 June 2026 | Poster with a glowing blue figure and dancers, listing the evening's artists, 9.35 pm CET. |
| 3 | Broadcast on OKTO TV: 6 May 2026 | Collage poster with a face, rail tracks and performers, listing the evening's artists, 9.35 pm CET. |
| 2 | DELETE TV Winner 2025: Andreas Monopolis, "Alhaadarah" | Winner card: a shrouded figure holding a book among ruins. Greece. |
