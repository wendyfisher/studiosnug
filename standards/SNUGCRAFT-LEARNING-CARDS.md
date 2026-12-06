# Snugcraft — learning-card art direction
**Studio Snug · approved nine-craft vocabulary · 2026-12-06**
Companion to [The Handmade World](HANDMADE-WORLD.md) and [Puppet Gothic Visual Bible](PUPPET-GOTHIC-VISUAL-BIBLE.md). Snugcraft is the lightweight learning-illustration subsystem, not a replacement for approved characters, interfaces or existing website art. See [reference boards](../assets/materials/snugcraft/README.md), [Chordle](CHORDLE-SNUGCRAFT.md) and [Urdu Picture Matching Game](NAZAR-SNUGCRAFT.md).

## Governing illusion
Everything in the illustrated world is handmade by its inhabitants. Physical texture is convincing, construction is imperfect, objects are legible and instructional meaning is exact. No generic polished cartoon UI, stock-photo scenery, real-world manufactured backdrop or simulated plastic sheen. Preserve coherent camera perspective and warm upper-left illumination, while keeping learning targets sufficiently bright and contrasty. A little glue, exposed thread, thumbtack, worn paint, tape or jam belongs at a plausible joint or contact point, never obscuring an answer.

## Nine approved craft families
| Material | Primary role | Construction cues |
|---|---|---|
| Hand-cut felt | Fruit, vegetables, leaves, animals, simple icons | Fuzzy fibers, uneven cut edge, blanket stitching |
| Flat crochet appliqué | Clothes, flowers, blankets, soft props, weather | Flat stitch rows, yarn ply, loose ends; no need to simulate each loop |
| Primitive rag toys | Humans, larger animals, articulated actors | Homespun, stuffing, uneven seams, cloth joints, patch repairs |
| Pictorial quilting | Sky, rivers, hills, landscapes, walls | Fabric patches, batting, stitched boundaries |
| Punch needle / rug hooking | Moss, grass, fur, carpets, bushes | Loop and tuft textures, varied pile |
| Painted wooden toys | Furniture, tools, vehicles, instruments | Grain, chipped matte paint, hand-cut edges |
| Corrugated cardboard models | Buildings, bridges, doors, furniture | Corrugation, folded flaps, glue, tape |
| Button mosaics | Countable objects, berries, eyes, wheels, stars | Mismatched buttons, holes, thread, tactile edges |
| Cork and toothpick creatures | Insects, small critters, jointed little mechanisms | Porous cork, crude sticks, glued joints, charming wobble |

These are material defaults, not ontological constraints; mix crafts when it improves recognition. Ordinary identifying colors, proportions, silhouettes and semantic details take precedence over palette and eccentricity. For a color lesson, the color is a factual target, not decoration.

## Renderer contract (proposed implementation)
- Use authored, recognizable reusable silhouettes and layered transparent sprites, SVG paths, texture atlases and pre-rendered object parts. Material masks clip cached swatches to geometry; sparse seam, edge, scuff and shadow layers convey thickness.
- Use seeded randomness only for harmless surface variations, not object identity, count, orientation required by the prompt, or target color. Seed scenes for reproducibility and tests.
- Represent scenes as semantic data (object ID, material, hue, pose, anchor, scale, depth, relation, camera, lighting, seed). Keep semantic correctness independent from rendering.
- Provide jointed character parts, attachment points, explicit occlusion and consistent scale. Change poses or positions rather than regenerate entire scenes. Reuse the same object geometry across multiple contexts.
- Cache materials locally; lazy-load upcoming assets, predecode the next round, and reuse canvases or lightweight SVG components. Do not invoke an image model or a server for every card. No runtime 3D fiber simulation or per-frame expensive filters.
- Proposed starting budgets, to be benchmarked on modest phones: ≤200 KB compressed initial game art excluding audio; ≤100 KB per optional asset pack where practical; ≤50 ms card composition after cache warmup; no perceptible input delay. Reference boards are source art, not runtime textures: crop, normalize and compress separate tiles; do not load the full boards into every round.
- New nouns/actions need validated authored geometry or poses before curriculum admission. Do not claim arbitrary unbounded semantic imagery can be generated accurately without this work.
- Maintain a versioned asset manifest with attribution, dimensions, material, semantic IDs, anchors, camera, palette variants, and test status. Reference sheets are not automatically production-ready cutouts.

## Learning and accessibility acceptance
The target should be obvious without text. Keep answer choices equivalent in framing, contrast, texture complexity, scale and lighting; avoid background, ornament, color, or position cues accidentally revealing correct answers. Ensure clear visual separation of objects, readable live text, keyboard focus and touch targets, non-color-only feedback, reduced motion, and mute controls. Test unfamiliar viewers on object identity, action and relation, including small displays. Treat ambiguity as an art defect. Deliberately preserve established gameplay, language accuracy and music-theory correctness. No game or deployment changes are authorized merely by adding this guide.

## Reference workflow
The four generated photographic boards are visual references, not exact tile maps. Extract clean samples for repeated textures separately; preserve source boards for art direction. Use controlled shadow direction, tactile material color and moderate texture density. Build a starter vocabulary and expand incrementally across games. 
