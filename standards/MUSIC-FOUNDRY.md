# Studio Snug Music Foundry & Creative Asset Reuse

Owner-approved development direction: preserve original game music and other creative assets so that the same creative work can support freely playable games and optional standalone products on Ko-fi. This standard is a design requirement, not a claim that an export engine or commercial album already exists.

## Music architecture
- Separate composition and arrangement data from the game loop, browser playback engine, graphics and input logic. Preserve deterministic seeds, generator versions, exact note events (pitch, duration, velocity, articulation and timing), tempo/meter maps, chord symbols, sections, instrument assignments, and automation. A seed alone is insufficient if the generator changes.
- Distinguish authored songs from indefinitely evolving procedural grooves. For standalone songs, support fixed, reproducible arrangements with an intentional beginning, development and ending (typically 2–3 minutes when appropriate). Preserve the game's adaptive playback independently.
- Reuse a lightweight shared browser audio engine. Develop an offline renderer for higher-quality recordings without imposing rendering or downloads on players. Capture arrangement data and instrument patches so the commercial and in-game versions remain traceable.
- Prefer original synthesis or instruments/samples with documented commercial recording rights. Check whether redistribution of isolated samples, stems, MIDI or sample packs is permitted separately. Do not incorporate unlicensed melodies, recordings, lyrics or imitations of specific protected works.
- Preserve editable melody, harmony, bass, percussion, voicing and instrumentation tracks; retain lyrics and lyric-to-note alignment when applicable. Export MIDI, MusicXML and lead sheets (PDF) with melody, chord symbols and lyrics where relevant. Human-check notation for playability and accuracy.
- Candidate audio outputs: lossless WAV master (44.1/48 kHz, 24-bit where practical), listening MP3, and optional instrumental mixes or stems where rights permit. Listen for clipping, awkward loops, timing, balance, mechanical phrasing and consistency before release. Record final mastering choices.
- Store versioned music metadata, provenance, human editorial contributions, instrument source/licenses, and export recipes alongside source data. Keep large masters and commercial product archives out of the public website build and free-game download path; use appropriately controlled storage. Never commit private customer information or credentials.

## First proposed product family
Touch Your Leg: The Vampire Rabbit Brass Band — Original Game Soundtrack. Candidate genres: swing, funk, pop, rock, New Orleans brass-band jazz and blues. Proposed 12 tracks / about 36 minutes / illustrative $8 album price; no recording, track count, runtime or price is confirmed. Candidate titles:
1. The Boggart's Brass
2. Shake Your Little Bones
3. Midnight on the Hearthrug
4. The Librarian's Funk
5. Velvet and Valve Oil
6. The Pumpkin Stomp
7. Fangs on Frenchmen Street
8. A Most Improper Trombone
9. The Moth-Eaten Charleston
10. Knucklebone Boogie
11. The Graveyard Second Line
12. One More Before Dawn

Potential products: albums, singles, extended movement mixes, instrumental backing tracks, MIDI practice files, printable piano arrangements and lead sheets, and appropriately licensed music packs. Audit the current game music source before promising faithful exports. Wendy's musical judgment (selection, editing, arranging, performance and production) is part of the envisioned workflow.

## Commercial release and rights gate
- Official storefront: https://ko-fi.com/studiosnug/shop. Games remain free; purchases and patronage remain optional. Ko-fi handles sales and delivery of eligible digital products; do not build a separate checkout.
- Verify current OpenAI terms, Ko-fi AI/content policies, and any third-party license at release. Permission to sell generated output is not a guarantee of exclusivity or copyright. In the US, purely AI-generated elements may lack copyright protection; protectable human contributions depend on actual creative authorship. Avoid asserting rights over elements we do not own. Disclose AI assistance accurately and don't claim entirely human authorship.
- For each release, document title, artist/publisher, source game/version, actual runtime, track list, credits, AI assistance, asset licenses, human edits, license granted to purchaser, artwork, final files and QA result. Never promise royalty-free usage or sublicensing rights unless verified. Default listening products are not automatically commercial-use music licenses.
- References for future verification: https://openai.com/policies/terms-of-use/ ; https://www.copyright.gov/ai/ ; https://help.ko-fi.com/ . Consult the current policies, not this summary alone.

## Reuse beyond music
Save original artwork, illustrations, character masters, story text, educational content, printable layouts and other reusable source assets separately from the game engine with stable IDs, provenance, versioning, rights information and export recipes. Preserve Studio Snug character identity and Puppet Gothic voice (BRAND.md and VOICE.md). Consider illustrated books, wallpapers, coloring pages, teacher packs, card decks, coaching workbooks and merchandise. Do not automatically publish or manufacture a product; first check quality, rights, accurate descriptions and fulfillment. Keep free game access independent of sales.

## Incremental implementation
1. Inventory actual music code and rights in Touch Your Leg.
2. Define a shared composition schema and deterministic playback adapter.
3. Export one existing original track to WAV/MP3 and MIDI; compare with in-game playback.
4. Add notation and human review, then repeat with a small soundtrack bundle.
5. Integrate a reusable asset manifest/export pipeline into future games.
6. Prepare verified product files and Ko-fi listings for owner review.

Follow standards/DISCOVERY.md for public landing pages, SEO, accessible copy, and publishing QA. Product downloads are not part of the free public deployment.
