# Comedy Tournament — internal editorial tool

Open the standalone index.html locally in a browser. It has no dependencies, network requests, or credentials. The public game does not include this tool. Try test bracket uses synthetic labels and cannot save a production approval.

Open audition batch / backup accepts JSON:
```json
{"version":1,"batchId":"volume-01-batch-001","orders":[{"id":"v01-s01-o001","revision":1,"originalText":"Original source wording","candidates":[{"id":"c01","text":"Candidate sentence"}]}]}
```
The example above is schematic only: exactly 20 uniquely identified distinct candidate texts are required per Order, never one. Production candidates must first pass the Humor Orders Manual's four gates; the UI validates data shape/duplicates, not scientific or comedic merit. The importer must also verify against the canonical candidate file, revision, owner-provided export and bracket replay; it must not trust arbitrary JSON as authorization.

F = left, J = right, U = undo pending vote, S = next pending Order, R = reject all (confirm), Enter = explicitly approve the final winner. Mouse/touch works. Deterministic shuffle: 4 play-ins, 12 byes, then 8+4+2+1 matches. Total 19 votes. Finalist is not an independently ranked second best. Source action available via disclosure. Progress is saved after each vote when localStorage is available. Export review JSON to keep a portable backup and hand back to the assistant; reopen that file to resume. A new batch replaces the local batch after confirmation; export first. No cross-device automatic synchronization. No automatic publication.

Workflow: generate 20 distinct QA-checked candidates per Order after normalization and owner GO, package batches of 10 Orders by default; owner reviews as desired. Store exact candidate versions and decisions under content/candidates and content/selections. Preserve rejected revisions; new revision if all rejected. Only individually approved champion text enters approved/ and generated prompts.json after provenance/QA and import verification. No real candidate data yet: collection HOLD still applies.

Owner approved the interface on 2026-12-10. Follow ../../design/CROSS_DEVICE_STANDARD.md; full touch parity and mobile/tablet QA required before readiness. Local storage does not automatically sync between devices; portable review export/import remains the transfer method.
