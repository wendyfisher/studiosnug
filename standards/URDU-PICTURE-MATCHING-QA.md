# Urdu Picture Matching Game — QA record (2026-12-06)
Canonical runtime: `library/nazar/play/`. Stable ID and storage prefix: `nazar`, `nazar-practice-v1`. Original external host remains a separate origin for legacy saves.

## Evidence
- Engine audit at c83a7f4: [run 47708955850](https://github.com/wendyfisher/studiosnug/actions/runs/47708955850). 3,440 deterministic simulated rounds; 3,238 correct, 202 errors, 2,654 reviews, level 145, 145 mastered concept IDs, 134/134 predefined nodes reachable, 12 numeric extension keys encountered. No malformed choices, missing visual descriptors or progression regressions. This does not measure human learning efficacy or linguistic accuracy.
- Runtime audit at c83a7f4: [run 47708955753](https://github.com/wendyfisher/studiosnug/actions/runs/47708955753). Local and live Chromium smoke tests and byte comparison passed.
- Production audit at c83a7f4: [run 47708955849](https://github.com/wendyfisher/studiosnug/actions/runs/47708955849). Library HTML and data passed; playable HTML initially differed during deployment. Subsequent runtime audit passed exact comparisons.
- Discovery and artwork preservation checks passed at c83a7f4.
- New browser edge-case tests cover timer switching, timeout, wrong choices, repeat input, saved setting, collection pagination, damaged JSON, storage failure, narrow viewport and reduced motion. Consult the workflow results for the commit containing those tests before asserting they pass.

## Known limitations and follow-up
- Native Urdu review of captions and advanced statistical diagrams remains outstanding. A simulated correct answer is not a linguistic validation.
- The 134 predefined concept graph is finite; its procedural extension emphasizes numbers and threshold diagrams rather than unlimited conversational or academic language.
- Spacing uses prior-word exposure estimates, not verified token-level 90–98% comprehension.
- Visuals include emoji and vector illustrations, not the approved full handmade-world art; pictorial and action ambiguity needs human review.
- Feedback audio is synthesized chimes; no recorded or synthesized spoken Urdu is present.
- Learned-word count is a count of mastered concept IDs, including multiword expressions.
- Browser-local saves are origin-specific; original host saves are not automatically transferred. Multi-tab concurrency, portable backups, and cross-device sync are not implemented.
- Chromium automation does not establish full WCAG conformance, real-device Safari/Firefox compatibility, perceptual sound quality, or learning outcomes.
- Production changes should be verified after deployment, not inferred solely from commits.
