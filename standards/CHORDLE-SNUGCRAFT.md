# Chordle — Snugcraft game style guide
**2026-12-06 · companion to [Snugcraft](SNUGCRAFT-LEARNING-CARDS.md)**
Chordle is the Wordle-inspired chord discovery game. The player guesses the target chord, sees accurate feedback, and hears the correctly solved chord for a few seconds in a pleasant sound font. Reveal the correct chord name on success. The visual redesign must not limit the eventual supported chord types or assume all chords have three notes; design for four-note chords and extensions as the curriculum expands.

## The fiction and interface
A puppet-made chord laboratory: a worn wooden music workbench, quilted or felt mat, cardboard card holders and a set of tactile pitch tokens. Chord names and actual note names remain live, large and readable. Use painted wooden or felt pitch tiles with stamped-looking live text; a sewn or pegged row holds each guess. Use a cardboard ledger for history, button mosaics for counts, a crochet patch for the listen control, and a small cork-and-toothpick creature or rag puppet as optional celebratory companion. Decorations are secondary to the chord puzzle. Keep ordinary play fast, not an illustrated cutscene.

## Musical semantics and feedback
- Pitch identities and chord names must come from the validated chord model, not visual geometry or generated art. Preserve pitch spelling, accidentals, inversion and voicing semantics where the current rules require them; do not infer these from color or texture.
- Keep the existing guess algorithm and allowable note-selection behavior; expose distinct correct/partial/incorrect states as the actual game defines them. Use redundant marks (e.g., stitched check, partial stitch, crossed mark) plus color and accessible labels. Do not imply feedback rules that are not implemented.
- Correct solution presents its chord name in live text and plays the exact target chord for a few seconds with pleasant, balanced audio. Provide replay, volume/mute, keyboard access and reduced-motion alternatives. No audio is necessary for recognizing visual feedback.
- Rows adapt to the actual chord cardinality. Maintain equal slot dimensions and clear accidentals; do not hard-code a fixed three-tile design.
- Aesthetic palette may include red felt, amber wood, indigo quilting and cream labels, but semantic states must have sufficient contrast and never depend on hue alone.

## Low-cost asset plan
A few shared tiled materials (felt, wood, quilt, crochet, cardboard), one tile silhouette, one row frame, reusable button and seam decorations, and vector feedback marks. Pre-render fixed shadows, avoid animated fiber, cache assets once. Use lightweight DOM/SVG for note labels and controls. Material references are in [the shared board library](../assets/materials/snugcraft/README.md). Success celebration may be a subtle animated patch, not a blocking screen.

## Acceptance checklist
Accurate chord identities/names and sound; variable note counts; no inaccessible visual states; responsive layout with readable note names; keyboard and touch both work; instantaneous feedback; no required network calls for each round. This guide specifies appearance and constraints; it is not a change to the game implementation.
