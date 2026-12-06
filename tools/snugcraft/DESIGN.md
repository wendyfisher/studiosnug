# Snugcraft: engineering contracts and expansion manual

## Why this design
A scene is data, not a photograph request. Meaning belongs to a concept registry, geometry to the prop/actor catalog, materials to the rendering layer, curriculum to each game. These layers can evolve independently. The approved nine craft media are a shared artistic vocabulary; the engine is not permitted to substitute generic stock scenery or redefine the meaning of a learning target.

### Reliability rules
1. Never turn an unknown concept into an unrelated picture. Return explicit unsupported/error result; use a validated alternative or skip in the game.
2. Novelty is an incidental visual variable. Meaning-bearing color, identity, count, pose, relation, time and state are fixed by the learning target. Seeded randomness keeps a recipe replayable. Scene fingerprints omit metadata labels, track authored scene data, and support bounded recent-history avoidance; they do not guarantee unique visible pixels indefinitely. When the finite pool is exhausted report it and repeat a useful scene rather than corrupt the lesson.
3. Separate schema validity, semantic intent, visual readability, language accuracy, and human comprehension. These are five different gates. Registered v0.1 recipes are authored prototypes; custom JSON is explicitly unreviewed. Test novel concepts with native Urdu speakers and target learners before curriculum admission. No claim that a single picture uniquely expresses regret, hope, tense, or other abstract meanings.
4. Use deterministic bounded input, a maximum 36 entities/panel, 1–4 panels, bounded transforms and 2–24 keyframes, 12-second duration limit. Unknown object IDs and malformed scene requests fail. Never evaluate code from imported JSON; only trusted local source may register drawing functions or recipe builders. Reject or defer over-budget scenes. Structural bounds are conservative author-declared estimates, not a full collision or occlusion solver.
5. Separate rendering from puzzle selection. `Renderer.prepare` clones/freezes validated data once; render snapshots without revalidating every animation frame. Texture decoding is asynchronous; shape paths are cached (512 limit). Rendering uses Canvas2D, no 3D, model calls, server calls or fiber simulation. Reduced motion and pause/scrub remain available. Cache/benchmark on actual target devices before claiming frame-rate guarantees.
6. Keep live instructional text and focusable controls separate from artwork. Workshop scene alt text describes intended meaning for development; a production quiz must not leak the answer through accessibility metadata. Build an appropriate equivalent practice mode.

## Scene schema v1
Coordinate system is 720×460; origin upper left. A prop's `(x,y)` is its local origin, normally at its base. `scale` defaults to 1, rotation in degrees, `flip` boolean, opacity 0–1, `z` controls layering with stable insertion order for ties. Each panel has a named setting and list of entities; sequence panels preserve actors, objects and backgrounds. The `facts` field is meaningful author metadata, not trusted proof. Unknown optional metadata does not create new drawing behaviors. `caption` is an optional authoring note displayed by Workshop, not baked into the illustration.

```json
{
  "version": 1,
  "concept": "custom",
  "seed": "lesson-12",
  "presentation": "still",
  "duration": 0,
  "facts": {"subject": "apple", "relation": "inside", "object": "bowl"},
  "panels": [{"background": "table", "backgroundSeed": 123,
    "entities": [
      {"id": "container", "type": "bowl", "x": 350, "y": 365, "scale": 2},
      {"id": "subject", "type": "apple", "x": 350, "y": 312, "scale": 0.75, "z": 1, "shadow": false},
      {"id": "container_front", "type": "bowl", "x": 350, "y": 365, "scale": 2, "state": "front", "z": 2, "shadow": false}
    ]}]
}
```

`presentation`: still (one panel), animated (one panel, duration 250–12000 ms), sequence (2–4 panels). Keyframes require animated mode, sorted strictly by `at` from 0 to 1. Coordinates/scale/opacity/rotation/phase interpolate linearly, poses and expressions switch at keyframes. Geometry checks endpoints and sampled intermediate frames; they are not a mathematical proof for all continuous transforms. Author action contacts/anchors and check visually. Explicit layer masks (e.g., bowl front) produce occlusion; the engine does not infer arbitrary spatial constraints.

## Compositional requests
A small data language expands known capabilities without one bespoke image per sentence. `SnugcraftComposer.capabilities()` is the live machine-readable list. `compose(request, seed)` returns `{ok:true,scene,validation,fingerprint,review}` or `{ok:false,code,message,...}`. `kind` is one of:

| Kind | Required fields | Example / boundaries |
|---|---|---|
| noun | object | `apple`; any registered object geometry |
| attribute | object, attribute, value | color, size small/large, declared state (bowl, door, book, box, cup); some props only color their principal surface |
| quantity | object, count | integer 1–12, deterministic grid |
| relation | object, other, relation | left/right/beside/above/below; inside/outside currently food in a bowl only, with a front layer |
| action | action, optional object | hold/give/lift for portable props; eat for food; drink cup; read book; walk/run/wave; speed for animated actions only |
| sequence | panels, meaning | authored 2–4 panel story; no automatic inference of abstract meaning |

Optional `setting`, `material`, `color`, `manner` are checked where relevant. Not all materials are interchangeable; some shapes have fixed structural materials. Only a small set of objects currently supports alternate dominant materials. Color lessons require manual confirmation that the targeted part, rather than a small detail, actually changes. Noun, relation and quantity requests are structural recipes; visual clarity and appropriateness still need review.

## Add a reusable object, not a standalone lesson bitmap
Use reference boards to establish silhouette, material scale, seam type and lighting. New IDs must be stable lowercase slugs. In `catalog.js` register object with material, local conservative bounds `[minX,minY,maxX,maxY]`, label, and draw callback. Use `surface`, `ell`, `rect`, `line`, and `button` helpers or layered sprites in future. Each shape should render in a fixed physical orientation; meaningful variations in size/color should not erase its identity. Add object to portable or edible list only after checking the corresponding action pose; document where hands or other parts must contact the object. Add examples and tests. New complex props should use actual approved isolated alpha sprites rather than increasing procedural geometry complexity indefinitely.

```js
Snugcraft.registerObject('felt_leaf', {
  label:'Leaf', material:'felt', bounds:[-40,-100,40,2],
  draw(r,e) {
    r.surface('M0 0Q-55 -55 0 -98Q55 -55 0 0Z', e.color || '#688052', 'felt');
    r.line('M0 -2V-90', '#b6c093', 2);
  }
});
Snugcraft.registerConcept('leaf', {
  label:'Leaf', category:'Nouns', requirements:['felt_leaf'],
  build: ({pick}) => Snugcraft.scene([
    Snugcraft.panel([Snugcraft.entity('felt_leaf',360,375,{scale:2})], pick(['table','plain']))
  ],{facts:{type:'leaf'}})
});
```

Then rerun tests and add screenshot fixtures. The composer refreshes its object registry before use; affordances remain explicitly curated in `composer.js`.

## Add a new action or abstract sense
First define what the learner must observe, competing interpretations, suitable prerequisite vocabulary, and how many events are needed. Then define reusable poses/contacts, keyframe timing, before/after state, visible consequences, a paired contrast if useful, and several independent contexts. Author scene recipe(s), validate structural constraints, review in Workshop, test with naive viewers. Actions such as giving must show agent, recipient, transfer and object; adverbs such as carefully need an actual contrast in manner, not a decorative symbol. Do not depict negation simply with a crossed-out picture unless learner already knows that convention. Abstract meanings may need known Urdu context, several panels, motion or a longer narrative; admit them only after comprehension testing. There is no universal text-to-scene parser in 0.1.

## Urdu Picture Matching Game integration plan (not yet implemented)
- Keep stable existing game save keys and UI, external hosting, two answer options, hotkeys, pause, level chime and vocabulary ledger.
- Use a sense-level curriculum graph, not literal word concatenation. Each entry records canonical Roman Urdu form(s), inflections, semantic sense, prerequisites, scene requests, distractor rules, vetted contexts and review state. Do not treat a noun plus noun combination as automatically linguistically correct.
- Select a ready sense with validated scene support. Compose from stable seed. On unsupported/invalid result, choose another eligible sense and record only non-sensitive development diagnostics. Never block a lesson or teach from a fabricated image.
- During initial acquisition, near-minimal contrast, same camera and setting, equal salience, no unintended cues. Later vary non-target details, re-test in multiple contexts and use spaced retrieval. Do not advance mastery merely because the renderer can construct many scenes.
- For action animation choose timing compatible with round timer; do not start countdown before meaningful events can be seen. Provide a pause/replay or untimed accessibility option.
- Keep curriculum/linguistic and asset manifests separate. Introduce persistent story characters only once they have approved designs; record continuity facts, agent roles, possession, intentions and timelines as data. No user or personal data is necessary.

## Growth milestones
1. Approve prototype visual direction; create actual photographic cutouts, normalized masks, richer stitch/edge libraries and verified anchor metadata. Integrate sprite support and material atlases with consistent camera/scale. Make improved props interchangeable with v0.1 object IDs.
2. Expand initial 42-object vocabulary using high-unlock capabilities (container, liquid, articulated hands, clothing, food, transport, tools); add explicit affordance and contact metadata instead of adding many one-off action recipes.
3. Move physical verbs to reusable contact/pose constraints and before/after world state; add systematic collision, occlusion and visibility checks. Add time-aware and comparison scenes (carefully, repeatedly, almost, earlier/later). Use cached backgrounds and pre-render sprites when measured performance warrants.
4. Build reviewed visual-semantic templates and controlled counterexamples for emotion, social interactions, abstract concepts and grammatical structures; test with learners. Add an authoring work queue for missing capabilities ranked by curriculum unlocks, plus reusable story templates and characters.
5. Integrate the validated library into Urdu Picture Matching Game, starting with a small bounded trial. Only after successful review use the engine for other games; preserve musical accuracy in Chordle. Add CI and phone/browser benchmarks, visual regression snapshots, versioned schema migrations and accessible quiz mode.

## Known limitations
The initial engine uses Canvas vector geometry with photograph-derived texture crops, not true photorealistic cutouts or exact yarn topology. No arbitrary object synthesis, automated natural-language parsing, true world physics, full semantic reasoning, comprehensive collision/occlusion validation, calibrated visual quality metric, persistent character simulator, or native-speaker/learner validation yet. Some poses and abstract narratives are approximate. Procedural variants are finite; exact novelty is not guaranteed forever. Timing reported by the workshop measures JavaScript draw submission, not end-to-end screen repaint. These are intentional, clearly disclosed boundaries of an expandable first release, not promises of already-complete capabilities.

## Material geometry v0.2
Separate the semantic silhouette from its construction recipe. The mask and distance-to-edge field are reusable across materials; marching squares produces inset loops for stitch alignment; disk packing enforces visible non-overlapping pieces with approximate edge clearance; sprite generation is cached separately by shape/material/color/seed. Construction depth is decorative and must not alter the object's semantic anchors. Use mixed materials for independently modeled components. Apply this opt-in only to bounded closed paths; keep legacy surface rendering for small trim, background panels, and specialized occlusion masks. See README for interface and limits. A physical scale, art review and curriculum review remain separate requirements.
