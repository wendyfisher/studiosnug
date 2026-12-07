# Snorfle the Sherbert — picture-practice mosaic material

Owner-approved seamless patchwork monster mosaic derived from the second pastel concept. Native WebP dimensions: 1492 × 811; bytes: 664908; SHA-256: c80c5d0d92eebff579817fbb21bcfc82abe807baaf48d91cb98017a8676f6f42. Git blob: f63964dff0c702025eb73a1c534ba093bf4f3977. This is the exact processed texture, not a new lossy conversion.

The Urdu Picture Matching Game uses the asset as a repeating surface on the main picture-practice panel, not on the room background. Desktop repeat size is 746 × 405.5 CSS pixels; narrow screens use 597 × 324.5 CSS pixels. Three static gradient layers create a deep plum-brown vignette at all four edges and corners, with a clearer center. The gradients are separate from the art and adjustable in craft.css. Existing panels, controls, learning content, saved progress and music are unmodified. The mosaic is a static CSS background, with opaque dark fabric behind exposed text for contrast; it is disabled in forced-color mode. No additional script or animation is used.

The practice-panel mosaic is constant across levels; the outer room returns to its preceding felt and level-driven tint treatment. The collection remains unchanged. The original texture remains available for future palette and lighting revisions.

## Bespoke panel revision
The active practice background is now `snorfle-sherbert-unique-panel.webp` (1536 × 1024, 743042 bytes, WebP quality 90; Git blob e30efcaf695bef404be1ff2e63638a7364a01131; SHA-256 33f772f7e71f077bdb5831312482c1be6db2821ae2d63b717203adc54d7827a8). This is one authored composition, not a repeat or recolour of the original tile. CSS uses cover and no-repeat at every viewport size, preserving proportions; tall mobile layouts can crop peripheral artwork. Three existing vignette layers remain independently adjustable. No game, text, layout or audio logic changes. Earlier seamless material remains archived for future use and is no longer the practice background.

## Full-bleed revision
Remove all three vignette gradients from the active practice artwork. Render the unchanged WebP once on a clipped, noninteractive background layer with 16% overscan on every side and aspect-ratio-preserving cover sizing. This crops the image's original decorative perimeter even when the panel and image share the same aspect ratio. The room, card layout, existing text contrast patches, learning logic and music remain unchanged. Forced-colour mode hides the decorative layer.
