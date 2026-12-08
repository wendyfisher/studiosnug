# Urdu Picture Matching Game — Modular Photographic Puppet Theater
**Design handoff · 2026-12-07 (Pacific) · proposed implementation, not a release**

## Owner direction
Completely redo the game's graphics as convincing macro-photographic physical materials and objects, with independently replaceable layers. Preserve the learning engine, established Studio Snug identity, approved assets, character canon and functionality. The layer ordering, camera rig, asset contract and rollout below are collaborator proposals, not approvals of specific new artwork.

## Source audit
Read AGENTS.md, Puppet Gothic Visual Bible, Handmade World, Physical Scale, character guide, Brand/Voice, discovery/sharing guidance and Nazar-specific standards; visually inspected three actual photographic master assets (button-eye-cat, box-cat-tragedy, tea-tower). Repository head observed before design: ef5c2fe70d75c6ecf20365bc1fff4d9912774d8c. Canonical game: library/nazar/play/; public title Urdu Picture Matching Game; stable ID nazar; storage prefix nazar-practice-v1; legacy origin separate. Current index includes unified tablet WebP and rabbit apparatus. game.js draw() sends study rounds to studyPicture(), other rounds to ConceptVisualMapper/CardCompositor or existing fallbacks. semantic-visuals.js paints paths through craftObject/wwActor; art.js wraps craftStillLife; collection.js separately renders cards; craft.js draws level host. All these visual paths must be accounted for, not just CSS. No game code changed in this design pass.

## Look
Photographic realism of materials; the game world remains a handmade, culturally plausible miniature Pakistani world (Handmade World), not the meme library's ordinary human settings. Convincing fibers, frays, sculpted clay fingerprints, tangible construction, coherent practical lighting. Keep targets simple and unmistakable. Preserve previously approved master art and exact bytes; archive displaced assets. Proposed palette: existing Snorfle the Sherbert pastels against raspberry/chocolate materials. Functional text stays native, not baked into art.

## Independently swappable layers
1. Workshop backdrop: photographic surface, level theme.
2. Tablet housing: separate transparent casing, frame, bindings.
3. Stage scenery: rear wall/sky, windows and far field; photo plates without targets.
4. Ground and furniture: scale-compatible foreground/midground, contact plane.
5. Semantic subjects: isolated photographic props and whole puppet poses (or reviewed composite action plates).
6. Occlusion/shadows: front container rim, hands, foreground, individual contact shadows.
7. Glass and apparatus: optional reflection plate, F/J yarn skins, progress bead, listening apparatus. Decorative elements must not intercept input.
8. Native UI: live text, timer, progress, feedback, accessible controls. No rasterized answer text.

Separate chrome art from semantic cards, so the stage can change without touching the game logic. Retain precise drawn study diagrams as an educational exception, on an optional photographed paper substrate. Maintain no answer-specific scenery or framing cues.

## Asset and composition contract
Proposed path assets/materials/nazar-photo/ (masters/ and optimized/), catalog manifest versioned independently of code, review statuses draft/approved/rejected. Each prop entry: stable semantic ID, variant/pose/color, file, hash, natural pixel dimensions, rig ID, virtual dimensions, pivot/base anchor, grip/containment anchors, optional occlusion mask and contact shadow, approved status and source provenance. Scene entry: rig, backdrop, floor, fixed safe zones, ordered layers with normalized placement, depth and scale. True alpha WebP for runtime; retain original PNG masters. Never bake checkerboard, outer shadow, words, unrelated props or scene backdrop into a cutout. Front/back plates for vessels or a reviewed compound asset when necessary. Preserve cast anatomy and use whole authored poses for actions rather than stretching limbs. No arbitrary hue shift when color is tested; use reviewed color variants.

Two proposed capture rigs: overhead orthographic-like camera for tablet/chrome; fixed low three-quarter macro camera for semantic stage (same elevation, focal length, key direction upper-left and softness throughout each scene family). Keep stage targets sharp across the relevant depth range; background blur only where nonsemantic. Ground anchors and physical scale shared within rig. No mixing perspectives. Use contact shadows grounded at each object's base and occlusion where an object is inside/behind another. Initial stage coordinate space 1200x510, preserve full target at mobile size. All plates independently replaceable; no external runtime generation.

## First asset shoot and review
A. Base stage: neutral quiet cloth/paper surface, shelf-free background, tabletop; separate tablet housing and glass plate; retain approved apparatus and yarn F/J where compatible.
B. Early discovery vocabulary: bowl (empty and front rim), glass or vessel of milk, bowl of daliya, spoon, foam, cup, bottle, water, seed, plant. Shoot neutral and required color variants as dictated by actual round descriptors. Prioritize bowl/milk initial anchors; same optical setup for each.
C. Test composed bowl+milk, stirring, and one-to-four cups, with near-minimal visual contrasts; do not imply literal cereal recipe from curriculum relationship. Validate semantic targets, count, color, culturally appropriate forms.
D. Expand by actual coverage of discovery.js / progression.js / everyday.js, then action poses, container relations, host portraits, level themes and words-learned collection. Keep accurate statistical/number diagrams. Use a shot list derived from real code, not an imagined unlimited curriculum.

## Migration architecture
Build a photographic renderer adapter accepting the existing round descriptor/semantic blueprint. Preload and decode locally hosted approved assets, cache bounded entries and precompose next cards; no AI requests during play. Atomically render only if every needed layer is ready; do not score a blank card, race stale images against a timer, or silently map unsupported terms to unrelated photos. Keep legacy renderer as migration fallback with explicit internal coverage diagnostics; no change to learner state or progression order until a separately reviewed complete-coverage migration. Share the same visual resolver with collection.js; retain diagram route and stable APIs. Switch host renderer separately using canonical approved poses. Native DOM chrome stays keyboard/touch accessible; CSS reduced-motion, high contrast, narrow viewport, image failure and no-audio paths maintained. Do not remove working controls, change five-second timing, F/J, pause, untimed mode, progression, level-up chime, music, save keys or public routes. Keep player-controlled sharing and discoverability unchanged and audit applicable gaps.

## Approval and release gate
Create independently reviewable concept/asset candidates and a non-production compositing preview first. Only approved files enter release manifest. Check alpha edges, matched camera/lighting, scale, exact visual semantics, no incidental answer clues, contrast at actual card size, mobile crop, load/failed image behavior, cache budgets and rapid transitions. Run existing progression, browser and artwork preservation checks plus photographic coverage and compositor tests. Inspect visually on mobile and desktop; verify production bytes and actual game execution after any deployment. Record approvals and results separately; native Urdu review remains outstanding. Do not equate technical tests with learning efficacy.

## Status
Design and repository inspection only. No new photographic assets produced or approved, no runtime edits, no production deployment or tests claimed. Next: generate and review the matched first-shot stage and bowl/milk/porridge/spoon plates, then implement a reversible isolated preview and coverage audit before live migration.


## Subsequent owner-approved environment decision
The learner's outer environment is now a real-world photographic setting, not a handmade miniature room. The approved master is [Dad's kitchen, 1987](URDU-ENVIRONMENT-01-DADS-KITCHEN.md). This more recent, scoped decision supersedes the earlier outer-background and overhead interface camera proposal; the semantic stage and other game visuals remain governed by their existing standards until changed. See the new guide for the revised stack, placement and companion camera plan.
