# Studio Snug discovery standard

Follow BRAND.md and VOICE.md. Preserve stable game IDs, game builds, existing URLs and saved progress keys. Use the four approved shelf names. Each games.json entry requires name, subtitle, description, details, language, categories, tags, status, price (0), art, and url (null during development). Publish only after checking the playable game works. Do not fabricate educational evidence, reviews, dates or accessibility claims.

Run `node scripts/discovery.mjs` from the repository root and commit generated output alongside catalog updates. Use `node scripts/discovery.mjs --check` for deterministic QA. The generator creates static /library/<id>/ pages, canonical URLs, social metadata, JSON-LD, sitemap, robots and a machine-readable catalog. Development pages are noindex and excluded from sitemap; don't block their crawling. Remove or redirect stale pages explicitly when retiring a game.

Production origin currently uses the existing Workers address. Update site.config.json and regenerate on migration. The shared emblem is a temporary sharing image, not individual 1200x630 covers. Actual Cloudflare crawler access needs verification. Legitimate search crawlers are permitted by robots.txt; no special training-crawler restriction has been selected. Robots directives are not access control.

Release gate: verify HTTP success for homepage, library, sitemap, robots, images and game pages; test play links, buttons, mobile and keyboard controls, audio, JS errors, and crawler access. Target LCP <=2.5s, INP <=200ms, CLS <=0.1 at the 75th percentile; measure rather than claim compliance. Protect or noindex preview deployments. No private user input or secrets in analytics or public files.

Remaining: CI browser tests, performance and accessibility testing, live deploy verification, Google/Bing property ownership and sitemap submission, IndexNow, analytics, domain migration, individual share images, collection pages. No thin keyword pages or paid services required.

## Mandatory companion
Read the [complete owner-supplied engineering manual](AUTONOMOUS-DISCOVERABILITY-AND-SHAREABILITY.txt) and [Studio Snug sharing standard](SHARING.md) for every website and game release. Apply the latter's baseline and verification checklist alongside the existing generator workflow. Platform claims in the source manual require verification before implementation.
