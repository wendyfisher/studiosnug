# Approved-photo publishing pipeline
Studio Snug · 2026-12-07 Pacific. Applies to Monster Meme Machine only; Feral Creature Realism remains controlling.

Generate individual images → obtain explicit numbered owner approval → record originals in queue.json → verify original bytes → prepare release → atomic commit → deploy → verify production.

Record exact source file ID, filename, byte count, selection, approval quote/date and decision immediately. Compute original SHA-256 and Git blob SHA after authorized retrieval. Assign stable puppet IDs only to approved assets; excluded entries never enter the active catalog. Commit the queue even if transfer is blocked. Never expose credentials, signed URLs or base64. Do not regenerate, resize, crop or substitute. Only use authorized file transfer paths; an explicit egress denial is a blocker, not a reason to bypass access controls.

From a clean checkout, stage exact approved PNGs outside the repo as SOURCE_FILE_ID.png. Prepare a metadata JSON array with id, name, mood, description, pack, emotion and visual_review: "approved-original-confirmed" for each pending approved image after actual visual inspection. Run:
```sh
node scripts/meme-publish.cjs --check
node scripts/meme-publish.cjs --prepare /private/staging /private/metadata.json
node --check monster-memes/engine.js
node monster-memes/dictionary.test.cjs
node monster-memes/approved-photo.test.cjs
```
The preparation command verifies source hashes and counts, rejects duplicate bytes and overwrites, writes batch manifests, updates the shared ASSETS and all three cache references, and updates the queue/release state. It does not push. Review git diff and commit all release files together. Connector-only releases use the same data and validation via Git blobs, tree, commit and non-forced ref update. Preserve unrelated changes and captions. A failed local preparation must not be committed.

After push inspect the exact commit's workflow. Run node scripts/meme-publish.cjs --verify-live for exact byte comparisons across the engine, both entry points, loader and all active images. Separately smoke-test image selection, keyboard controls, caption rotation, export and sharing in a browser; byte verification is not UI verification. Record commit, workflow and actual production status. Never claim deployment based on a commit alone.

Current handoff: 27 committed active photos; 14 explicitly approved pending originals (5 bus-stop, 9 passenger-train); train #5 explicitly rejected. Target 41. All approved original PNGs materialized and locally hashed; direct container Git network unavailable and Drive bridge returned BLOCKED_FILE_REFERENCE for batch 011. No new binary uploaded. The queue records the exact identities and both hashes to resume without re-discovery. Seven older active images predate manifests and are grandfathered by ID. All later assets require manifests. Keep existing dictionary unchanged.
