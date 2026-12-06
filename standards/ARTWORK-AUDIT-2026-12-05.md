# Studio Snug image preservation audit — 2026-12-05

Audited commit: `d6664e3e2873082cf28a808097fffe8a25f38f23`.

- 243 tracked image paths (232 distinct Git blobs; 46,657,896 bytes summed across paths).
- All 226 entries in the prior inventory retain their exact Git blob SHA and byte size; 17 newer files added to the index.
- Reviewed all eight main HTML pages, six local library/game HTML files, shared stylesheet, menu enhancement JavaScript, and game catalog HTML/JSON/JavaScript. Checked literal asset paths and the dynamically assembled menu plaque and pumpkin-nest paths against the complete Git tree. No missing referenced image paths, external image URLs, or inline data-image payloads detected in those reviewed sources.
- Scope excludes images inside separately hosted games or old conversation attachments not accessible in this repository. The legacy master gaps in ARTWORK-PRESERVATION.md remain open. This is a repository audit, not a rendered-browser or independent-backup audit.

## Reusable page puppet photographs

| Current or former use | Preserved source |
| --- | --- |
| Coaching | [box-cat-tragedy.webp](../assets/materials/memes/reaction-library/monster-puppets/box-cat-tragedy.webp) |
| Speaking | [tiny-hat-tragedy.webp](../assets/materials/memes/reaction-library/monster-puppets/tiny-hat-tragedy.webp) |
| Shop | [horned-cat-gremlin.webp](../assets/materials/memes/reaction-library/monster-puppets/horned-cat-gremlin.webp) |
| Support | [tea-tower.webp](../assets/materials/memes/reaction-library/monster-puppets/tea-tower.webp) |
| Former Games page intro | [button-eye-cat.webp](../assets/materials/memes/reaction-library/monster-puppets/button-eye-cat.webp) |
| No Island Alone | [two-cat-disaster.webp](../assets/materials/memes/reaction-library/monster-puppets/two-cat-disaster.webp) |
| Nazar | [bookish-owl.webp](../assets/materials/memes/reaction-library/batch-01/bookish-owl.webp) |
| Touch Your Leg | [craft-chaos-vampire-rabbit.webp](../assets/materials/memes/reaction-library/batch-01/craft-chaos-vampire-rabbit.webp) |
| Yeh Rabbits Vampires Hain | [vampire-rabbit-display.webp](../assets/characters/vampire-rabbit-display.webp) |
| Homepage family portrait | [studio-snug-family-portrait-v2.webp](../assets/characters/studio-snug-family-portrait-v2.webp) |

The complete [ARTWORK-INVENTORY.json](ARTWORK-INVENTORY.json) includes all tracked images, not just art visible on current pages. Keep these source files unchanged when removing or replacing an image in a layout. Use a new path for edited versions. Menu artwork, reference sheets, unused studies, and archived variants are retained.

## Recheck

Run `node scripts/check-artwork.mjs` in a checked-out repository. This validates each indexed asset against its saved Git blob hash and byte length and reports any new image paths not yet indexed.
