# Pumpkin Workshop meme display frame
Owner approved December 6, 2026, after reviewing generated frame-and-paper concepts.

## Material and palette
- Four-sided salvaged craft-wood construction, not a digital outline. Slats may overlap, vary slightly in width and alignment, and show hand-cut ends.
- Burnt pumpkin #C97535; weathered terracotta #A65B30; muted mustard #D9AE60; exposed warm wood #9C7953. Preserve natural photographic color variation and visible grain.
- Roughly 80% painted / 20% worn wood as a visual target, not a rigid measurement. Include chipped paint, scratches, old dark fasteners, small nail holes, and sparing dried glue at joints. No ornate trim, new characters, or decorative clutter.
- Recycled monster paper remains a continuous oatmeal-gray surface (#CFC5B3), with embedded pulp, thread, and tiny workshop scraps, evenly lit and non-repeating. The meme itself stays a separate live layer with its existing caption, image, canvas, and export behavior.

## Runtime assets and integration
- [Pumpkin Workshop frame](../assets/materials/functional-controls/pumpkin-workshop-frame.svg): 320 x 213 transparent-center WebP embedded in a lightweight SVG, cropped from the owner-approved generated photographic-style concept. The source WebP Git blob hash is 65d9d4564a5aaceda35309225a92e011de91d4d7. The full concept is not used as a site image; its placeholder caption and puppets are removed from the center.
- [Recycled monster paper](../assets/materials/functional-controls/recycled-monster-paper.svg): previous independent material.
- [Structural materials reference](../assets/materials/handmade-world/07-structural-materials.webp); [Handmade World standard](HANDMADE-WORLD.md).
- Homepage `index.html`, selector `.meme-machine-frame`: CSS nine-slice border-image, slices top 26, right 26, bottom 24, left 26 source pixels; responsive border width 16–30 CSS px; no center fill. A solid terracotta fallback remains if image fails.
- Preserve all engine IDs, DOM controls, navigation, responsive grid, actual meme preview, existing artwork, and downloadable/shareable PNG composition. The decorative outer frame belongs to the website only, not to exported memes.
- Keep border outside the interactive content, preserve existing mobile rotation override, and disable the decorative border image in forced-colors mode. No third-party service or runtime generation.
- Use restrained contact shadows, not a vignette. Do not redesign the controls without separate approval.

## Verification
GitHub source and asset hash can be checked independently. Browser rendering and Cloudflare deployment must be verified separately; do not infer a successful public deployment solely from a GitHub commit.
