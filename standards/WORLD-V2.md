# Studio Snug II — an inhabited craft world
Status: proposed creative direction and isolated first prototype, 2026-12-06. Not approved or deployed to production. Existing visual bible, handmade-world rules, physical scale and voice remain authoritative.

## Premise
Design places, not decorated web pages. A visitor is a guest at a miniature workshop inhabited by mischievous creatures. The pages are rooms in the same world. Real HTML carries meaning, routes and interactions; art carries the physical illusion. Preserve all canonical names, approved art, stable URLs, storage keys, free-play and Ko-fi policies. Preserve main until a new scene is explicitly approved.

## World map
- Home: workshop threshold, a welcoming note, an unmistakable route to games, signs of living and mischief.
- /games.html: the forbidden game cabinet, with physical game boxes and the four canonical shelf names. Use the existing games.json as the source of truth; preserve game detail and play routes, status and accessibility.
- /about.html: maker's evidence board, actual bio on readable paper scraps, approved maker art and monster annotations.
- /films/: tiny handmade cinema, native video controls and stable film URLs.
- /coaching.html: quiet journal and tea station; readable service information.
- /speaking.html: handmade lectern, programme and useful booking information.
- /shop.html: miniature market stall, official Ko-fi shop link; no embedded payments.
- /support.html: shadow-puppet theatre, voluntary support, contact and practical help as appropriate.
- Menagerie: proposed future habitat cutaway; preserve canonical character anatomy and references.
- /boo.html: optional existing secret; never needed to find required navigation.

## Scene contract
Before composing: identify place, camera and horizon, scale, primary object, physical materials, light source, contact shadows, meaning-bearing objects, navigation props, resident, evidence of living, foreground occlusion, phone reblocking, reduced-motion fallback. Keep reading order and visual order compatible. Do not block clickable targets with decoration. Maintain predictable navigation, minimum 44px preferred targets and visible keyboard focus.

## Art and engineering
Keep original master images intact. Index derivatives by role (scene, material, prop, character), source path, dimensions, alpha, angle, scale, lighting, approval, bytes and content hash. Generate WebP/AVIF variants at actual rendered sizes when advantageous; preserve alpha, fur and thread edge quality. Batch static decorative details into single scene layers if they never move; separate only independently interactive/animated objects. Avoid huge image masters in the initial request, CSS filter stacks and eager loading off-screen art. Use existing static HTML/CSS/JS and Workers static assets until a proven build-time need warrants a framework. No client app runtime for informational pages.

## Prototype scope
world-v2/index.html is deliberately isolated from the real homepage, noindex, dependency-free and uses only existing artwork. It tests stage blocking, ordinary links, live tagline, texture reuse and mobile reflow; it is not a final room illustration or a fully optimized production build. All other routes remain the existing site. The new art direction requires visual review; new coherent miniature room scenery is not yet commissioned.

## Release gates
- Browser screenshots at 320, 390, 768, 1280 and 1600px; inspect typography, actual proportions and alpha shadows, overflow, zoom and touch.
- Test keyboard, reduced motion, forced colors, contrast, broken-image fallbacks, links, console and exact game IDs/storage compatibility.
- Optimize artwork against measured visual quality; target initial images <=600 KB, one LCP asset <=300 KB, initial transfer roughly 0.8–1.2 MB and compressed JS <=70 KB (prefer zero).
- Lighthouse or comparable throttled tests; field targets LCP <=2.5s, INP <=200ms, CLS <=0.1 at p75 when data exists. Do not report estimates as measured results.
- Generate and verify discovery metadata for canonical pages; keep prototype noindex.
- Check Cloudflare preview build, inspect actual deployed URL and keep rollback available. Do not merge or claim production deployment before review. One coherent scene per change.
