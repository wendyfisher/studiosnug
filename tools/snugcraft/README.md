# Snugcraft Engine & Workshop 0.2

**Status:** internal engineering prototype, December 6, 2026. Working offline illustration engine and development workshop. Not a released learning game or an approved photorealistic replacement for existing art. No Urdu Picture Matching Game or Chordle runtime changes. The art consists of textured 2D vector shapes and authored poses; graduate to photographed-looking layered cutouts as art is approved.

Follow [Snugcraft learning-card art direction](../../standards/SNUGCRAFT-LEARNING-CARDS.md), [Handmade World](../../standards/HANDMADE-WORLD.md), [Urdu Picture Matching Game](../../standards/NAZAR-SNUGCRAFT.md), and [Chordle](../../standards/CHORDLE-SNUGCRAFT.md). Reference source: [nine craft families](../../assets/materials/snugcraft/README.md). All textures are derived from AI-generated photorealistic reference boards, not actual photographs. The approved monster portraits are untouched. Prototype actors are anonymous fabric dolls, not new canonical character designs.

## Run and rebuild

Open `index.html` in a modern browser; it is self-contained. No external scripts, requests, credentials, frameworks or build dependencies at runtime. The workshop deliberately stays outside the public game catalog. To rebuild the HTML after editing sources:

```sh
python3 build.py
node test.js
# Optional: regenerate the texture atlas (Pillow installed; from repository root's reference boards)
python3 make_textures.py
python3 build.py
# Optional browser smoke test (Python Playwright + Chromium)
CHROMIUM_PATH=/usr/bin/chromium python3 browser_smoke.py
```

`index.html` is generated output. Never edit it directly. Commit both source and generated output. The texture generation script accepts an alternate source folder containing the original `02-material-swatch-board.webp` and `03-craft-object-sampler.webp`. It extracts nine 64px interiors, high-pass normalizes their luminance, mirrors to 128px tiles and encodes tintable WebP images in `textures.js`. No need to load the multi-megabyte source sheets during gameplay. Keep crop provenance and later record approval, physical scale and preferred sampling of production textures.

## Source responsibilities

| File | Responsibility |
|---|---|
| `engine.js` | Dependency-free scene registry, scene schema, seeded RNG, structural validation, fingerprint/history, keyframe interpolation, Canvas2D rendering and material primitives. Exposes `Snugcraft` browser global or CommonJS module. |
| `catalog.js` | 42 authored object/actor types, material and geometry choices, 21 named doll poses, expressions, 79 named concept recipes, 7 settings. Object-local coordinates and stable IDs; dependencies only on engine. |
| `composer.js` | Compositional request API: noun, attribute, quantity, relation, action and sequence; checks known object affordances. Browser global `SnugcraftComposer`, CommonJS export in Node. |
| `textures.js` | Nine small embedded photo-derived texture tiles. No network dependencies. |
| `workshop.js` | UI state and events, library/search, interactive material previews, animation, paired contrast, seed, export, editor, test bench. No learning curriculum logic. |
| `workshop.template.html`, `workshop.css`, `build.py` | Source and packaging of standalone workshop. |
| `test.js`, `browser_smoke.py` | Node regression and browser UI/renderer smoke testing. |
| `DESIGN.md` | Contracts, safe expansion workflow, limitations and next milestones. |

## Integration quick start

Load `textures.js`, `construction.js`, `engine.js`, `catalog.js`, `composer.js` in order in the game (or bundle their contents). The engine can run its registry, composer and validator in Node without a DOM; rendering needs a Canvas2D context, `Path2D` and modern browser features. `Renderer.ready` loads textures; a texture decode error falls back to vector fill. `prepare` returns a cloned, recursively frozen and structurally validated snapshot for repeated animation rendering.

```js
const renderer = new Snugcraft.Renderer(canvas, SnugcraftTextures);
await renderer.ready;
const result = Snugcraft.compose('inside', 'learner-42:round-14');
if (!result.ok) { /* choose another validated concept; report missing capability */ }
else {
  const immutable = renderer.prepare(result.scene);
  renderer.render(immutable, 0); // time in milliseconds, use rAF for animated scenes
}
const pair = Snugcraft.contrast('small', 'lesson-1');
const composed = SnugcraftComposer.compose({
  kind: 'relation', object: 'pear', other: 'bowl', relation: 'inside', setting: 'kitchen'
}, 'lesson-2');
```

`compose` never asks an AI service. The compositional API can generate new combinations from known assets, not automatically infer an arbitrary natural-language concept. The curriculum must map validated sense IDs to requests and supply accurate Urdu. A successful structural check is not proof of pedagogical correctness or photorealism.

## Verified checks in this release

- `node test.js`: **5,834 checks passed**, including 64 seeds for each registered concept, deterministic scenes, contrast consistency, quantities 1–12 for all object families, sample relation combinations, portable/edible action combinations, malformed input, registry extension, sequence immutability, and variation fingerprints.
- Chromium/Playwright: all 79 registered concept recipes rendered with all nine textures loaded; no page errors. Search and selection, animation scrub, contrast view, composer success and explicit failure, PNG download, built-in 995-check structural stress test, 390 px viewport without horizontal overflow.
- Observed JavaScript Canvas draw submission times at 720×460 in headless Chromium: median ~0.2 ms, p95 ~1.8 ms, max ~2.7 ms across 79 recipes in one warm-cache run. These are illustrative local measurements, **not end-to-end paint timings or guaranteed performance on consumer hardware**. Browser harness used `set_content` because sandbox browser policies block file:// navigation. Standalone HTML has no network dependencies.
- Manual screenshot review found and corrected several pose, texture, prop continuity, and occlusion problems. Artwork remains prototype-quality; native speakers and beginner learners have not reviewed it. Do not mark recipes approved for a published language curriculum solely on the basis of these tests.

## Material drawer
Click a swatch to render the same flexible noun with that surface treatment in the main preview. For a complex or fixed-material scene, use the apple comparison sampler. Material previews are custom noun requests, can be regenerated and exported, and are not reviewed learning concepts. Return to selected pattern restores the last library selection. The browser smoke test checks all nine material choices for distinct canvas output and stable framing.

## Material construction (0.2)

The nine craft recipes in `construction.js` build actual visible parts: sewn edges and fibers, contour-following yarn loops, padded rag, quilt patches, hooked loops, painted wood thickness and grain, layered card, packed whole buttons, and cork rounds with stick connectors. The same closed silhouette and semantic coordinates are retained; independently authored leaves, stems, handles, faces and trim can use other materials. The new builder is applied to the nine flexible noun bodies and selected fixed-material props. Other surfaces retain the legacy renderer. No game runtime has been changed.

`construction.js` is loaded before `engine.js`. Authors opt in per closed shape using `surface(path, color, material, {construction:{key,bounds,seed}})`. `key` must identify the path geometry uniquely; bounds are local conservative coordinates no larger than 256 units per axis. The builder rasterizes once, computes a distance field, traces inset contours, and caches a 2x sprite. Each renderer owns at most 64 cached masks and a six-million-pixel sprite budget (about 24 MB of raw RGBA pixels, excluding browser overhead). Unsupported geometry falls back to the existing surface renderer. Keep shape keys stable and avoid changing seeds per animation frame. The algorithm is deterministic, local, 2D, approximate; it does not model true crochet topology, fabric physics, or full photorealism.
