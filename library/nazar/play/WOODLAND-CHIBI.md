# Woodland Witch Gothic Chibi — picture-card art bible
Approved direction: smooth, rich, vivid cartoon vector art. The handmade photorealistic tablet, F/J siblings, listening apparatus and outer suede are unchanged. Inside the learning picture: **clean shapes, no fabric/photo overlays, no fake paper grain, no distressed hatching**. The illustrations are drawn by the browser from authored geometry.

## Visual system
- Ink: #30201c; cream: #fff1d7; moss: #607a39; leaf: #9bc34e; ruby: #d94734; plum: #74405f; gold: #edab39; bark: #79472e; amber: #ffcd65; charcoal: #27232e. Preserve the exact instructional hue family for explicit color questions; never use the background as an answer cue.
- Rounded dark contours ~3.4–4 local px per 220-unit character; clean curves, one smooth tonal gradient, minimal opaque highlights, no tiny speckle. No text, translated captions, decorative props or ambiguous faces on ordinary nouns.
- Chibi heads dominate the silhouette. Wide independently positioned pupils, expressive brows/mouths, short limbs with explicit hand and foot endpoints. Distinct character anatomy: black long-eared Vampire Rabbit, glasses and auburn witch hair for Librarian, mushroom caps for Jam and Preserves, cat ears for Jelly, pumpkin ribs/stem for Pumpkin, single eye for Iggy, wings for Zephyr.
- Stage: cream radial field, sparse botanical ornaments strictly in far corners. Tone shifts for context are secondary to the learning subject. Maintain clean negative space. Action and number contrast must remain visible at the small actual tablet size.

## Card grammar
1. Concrete: one object category, central focal silhouette. Quantity repetitions are exact; requested color affects target prop. No actor on a bare noun card.
2. Action/relationship: pose + gaze + focal object; use arrows only where necessary to disambiguate motion. Review semantic contrasts rather than simply reusing static props.
3. Compound context: actor and one primary activity plus environmental cue; reserve edge positions for secondary information.
4. Abstract: explicitly authored metaphor blueprints; no literal word salad, no guesswork from unsupported grammar. Do not score metaphors before separate learner validation with plausible foils. Literal eggshells alone cannot establish the idiom's figurative meaning.

## Asset and renderer architecture
- woodland-chibi.js: cached vector paths, palette, gradient fills, botanical accents, authored core props, animal silhouettes, eight character archetypes, nine limb poses and expression/gaze parameters.
- craft.js: existing 70+ authored prop/action templates, shared smooth-vector adapter while woodland mode is enabled. Legacy geometry is retained for rollback and diagnostic tests. All existing teaching IDs preserved.
- semantic-visuals.js: controlled mapping, four tiers and bounded 12-card bitmap LRU; no per-card image request, heavy filters or animation loops. Synchronous timing target <15 ms, not a device-independent guarantee. Diagnostic grayscale readback is excluded from timed play.
- game.js / collection.js: new vector style for ordinary live cards and collected vocabulary. Specialist statistical/numeric diagrams retain their semantic rendering. Existing scoring, save keys, adaptive sequencing, timer, music and case unchanged.
- woodland-gallery.html: 37 sample cards spanning all four tiers; semantic-demo.html: timed four-tier laboratory and benchmark. Sample English/Roman Urdu labels are developer-facing, not new scored lesson content.

## Acceptance gates
All current curriculum IDs render without throwing. Exact quantities and requested colors retain their meaning; same blueprint deterministic; cache bounded; no extra per-card requests. Browser tests assert that practice actually uses the renderer, gallery draws 37 cards, representative pixels differ across contrast cards, grayscale preserves opaque silhouettes, and live sources match GitHub. Manual recognition with real learners at 1–2 seconds is separate from engineering QA. Do not claim perceptual accuracy, arbitrary grammar support, or photo-identical reproduction from automated smoke tests.

## V2 correction
V1's biggest weakness was that the opening bowl/cup/milk designs were too close to the old silhouettes. V2 explicitly redraws them with larger porcelain silhouettes, smooth enamel highlights, a botanical crest, stronger outlines, a saturated milk carton and a clear illustrated vine frame; upgrades eye highlights and version-pins all rendering assets in the HTML. Explicit instructional colors remain authoritative. The frame is consistent across cards and contains no text. Actual visual recognition and art fidelity still require human review.
