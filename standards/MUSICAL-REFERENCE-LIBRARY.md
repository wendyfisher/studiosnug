# Studio Snug Musical Reference Library — V1 (2026-12-10)
Status: recovered, measured and archived; not a new song release. Owner asked to rebuild our successful music-production ecosystem after rejecting Alpaca R1. Full-song-only auditions remain mandatory. No changes to the playable album in this recovery turn.

## Exact archive
Private personal Library folder: https://chatgpt.com/library/d/6b1b0b2b664081918264009275902f39
Archive: Studio_Snug_Musical_Reference_Library_v1.zip, Library ID libfile_12c1744c67488191a74776080b009953, 27,908,747 bytes, SHA-256 a24124f5aef1836fb2833b8368d8fc664d5de518ded55a64f1632d308efdce06. 32 files; ZIP integrity and all per-file SHA-256 manifest entries verified. Original files are not regenerated copies. Large reference audio stays in the private archive, not the public game build. The source of truth for the current album is the pinned game source below.

## Approval / identity classes
| Reference | Status | Source / provenance |
|---|---|---|
| Toccata and GROOVE R3 | Exact approved MP3, SHA-256 verified | 6,156,112 bytes; 17b5006111c6858ffbb4f3932e8aba72aabeb4769b743e82c2522ffd5c1de985; original Library file recovered. Existing game stores identical expected recording in 18 binary chunks; pinned approval commit 16ea50c49f2d113c74f12b9a2d1ee1608160aa54. |
| Unauthorized Use of the Tambourine R4 | Exact approved MP3, SHA-256 verified | 6,302,031 bytes; 14bba72a44e13d2337376f405c5daf49a03a08bebb22c1387feb26a92e8e2010. R4 audition commit 6032a0e50fb051f3dd908e515645324cbf012ed9; integrated 04b3bd20069d21b195acd96ff90e05f1d8bace49. Archive includes score, engine and render recipe. |
| In the Laboratory of the Mountain King | Original recovered MP3; exact R2 recording identity not independently established | 8,776,606 bytes; 697e5c6759deb26af4f1b3cd9c6beffeb4a9843b27c7b93daf1821569c32fbae. Approved R2 score commit 6727072217e14af8082c626d9f41a748017d9e28. Do not label this MP3 exact R2 without additional provenance. |
| Songs 1–8 and 11 | Nine original standalone HTML audition sources, playable in a compatible browser; historical references, not all verified against exact final approvals | Archive includes original bytes, source hashes, independently executable scores, original synth graphs and arrangement metadata. Recovered conversation specifically confirms Song 5 and Song 7 approvals, but audition/album tempos may differ. |
| Earlier game/engine builds | Eight historical HTML files | Original Feral demo/sync, album, eleven, pop, disco, Latin, swing builds. Exact files preserved, not uniformly final masters. |
| Alpaca R1 | REJECTED comparison only | Original MP3, score, engine and source ZIP; never include in playable album. SHA-256 4f75fb31f8c1c5f5d82929d10dfbb4d1f4e65608192d50da529bbc6d5a32f2ad. |

Pinned 29-track album source: games/plonky-plonk/index.html at commit 04b3bd20069d21b195acd96ff90e05f1d8bace49, blob 9316ed9ce82fe8c8f2273abbbebf08da168f4932. Use that pin for prior catalog arrangement/patch/automation comparisons, not whatever is on main after future changes.

## Reproducible benchmarks
Source benchmark: archive benchmark.cjs executes only trusted historical first scripts in Node vm, extracts score data and measures event counts, roles, lanes, bass-rhythm patterns, phrase gain variations, sections, pitch ranges and SHA-256. Full output score-benchmarks.json in archive. Count metrics are diagnostics, not musical quality targets. Explicit lane labels count identifiers, not necessarily independent musical lines.
| Historical source | Bars | Events/bar | Named lanes | Distinct phrase gain patterns | Sections |
|---|---:|---:|---:|---:|---:|
| I Can Glom Truffle? | 100 | 35.69 | 34 | 10 | 13 |
| Chomp ALL the Evidence! | 60 | 30.82 | 20 | 1 | 9 |
| Snorfle ALL the Strawberry Jelly! | 148 | 40.89 | 36 | 10 | 14 |
| Into the Boot He Snooze. | 108 | 49.26 | 32 | 10 | 10 |
| Crabble the Squishy! | 120 | 45.56 | 35 | 10 | 10 |
| Me Can Commit Mischief? | 100 | 43.49 | 35 | 10 | 13 |
| Scritch ALL the Velvet! | 152 | 57.33 | 34 | 10 | 12 |
| Into the Jelly He Plonk. | 144 | 48.43 | 43 | 10 | 12 |
| Glom the Forbidden! | 152 | 45.74 | 43 | 10 | 12 |
| Tambourine R4 (approved) | 96 | 37.61 | 0 | 1 | 9 |
| Alpaca R1 (rejected) | 96 | 39.24 | 0 | 1 | 8 |

Measured FFmpeg ebur128 true peak on recovered original MP3s (decoded peaks, not source PCM):
| Recording | Integrated LUFS | LRA LU | dBTP |
|---|---:|---:|---:|
| Toccata R3 | -17.3 | 7.0 | -0.8 |
| Tambourine R4 | -17.6 | 8.8 | -1.9 |
| Mountain King recovered version | -14.2 | 5.9 | -0.7 |
| Alpaca R1 | -17.0 | 8.8 | -1.8 |

The extracted R4 and Alpaca native instrument graph bytes are identical, SHA-256 0edb7d4a498d08f706daef3c81a00634d0ea05e271988a5cd17be77133ea7309. Do not blame loudness alone or a different renderer architecture without evidence. Matching coarse loudness/engine identity is not matching musical articulation, arrangement, patch choice or listener preference. Eight of nine old auditions contain 10 phrase-gain patterns and all have explicit named musical lanes. R4 and Alpaca have fixed phrase gain pairs and no lane tags. This does not mean R4 was rejected or that every song requires ten gain patterns or dozens of layers. Avoid overfitting numbers. Chomp is a counterexample to mandatory varied phrase gain counts.

## Required workflow before next complete audition
1. Read both original music manuals and current curriculum/music standard. Recover owner approvals from this registry and relevant conversation evidence. Select two or three genre-appropriate original references, not just the immediately preceding song.
2. Study distinct named musical roles, phrasing and articulation, contrasting hook families, bass-to-drum relationship, harmonic pacing and expressive trajectories. Write new original material with its own identity. Do not copy approved hooks wholesale or reuse a single macro-form blindly. Keep lead attacks clean as instructed; expressive portamento in other voices is musical and contextual.
3. Internally compare short representative sections and full arrangement against the reference source/recordings. Use exact native patches or documented new DSP. Explicitly vary foreground role, backing intensity and phrase contours where musical intent calls for it. Compare audio at matched loudness; avoid clipping, repeated generic patterns or simultaneous competing leads.
4. Validate score and actual rendered audio. Compare continuous native playback/render versus segmented export of an approved score before claiming any export equivalence; investigate buffer boundaries, echo tails, polyphony/voice caps and automation history. Archive measurements and tests. Subjective judgment cannot be inferred from metrics; report limits.
5. Present only the complete song for user feedback. No granular approvals. Preserve rejected revisions separately. No game integration of unapproved songs. Maintain the 98–99% familiar player-facing curriculum independently of sophisticated accompaniment.

## Remaining work
- Recover exact historical approval/version correspondences for remaining auditions; search retrieval is not exhaustive.
- Actual listening comparison and continuous-versus-segmented render equivalence have not been established in this turn. Technical benchmarks are complete for the listed artifacts only.
- No new Alpaca audio composed in this recovery turn. Song 29 approval stands. Live deployment remains unverified from prior CI failures, unrelated to archive.

## Additional continuous-render experiment (completed after V1 archive)
Compared exact approved Tambourine R4 score and extracted native engine in actual Chromium OfflineAudioContext, 44.1 kHz stereo, raw pre-master PCM. Two continuous eight-bar excerpts (bars 1–8 and 73–80) compared to the original corresponding two four-bar segment renders with their one-bar preroll, before the 2 ms assembly fades. First four bars match almost exactly in each test: correlations 0.999999983 and 0.999999984; RMS differences 0.00000271 and 0.00000867 respectively. After the join, correlation over the first second is 0.35309 in the intro and 0.92162 in the climax; over the remaining second four bars it is 0.43237 and 0.92926 respectively. Best sample alignment within +/-3 samples; no nonfinite samples. RMS difference/reference RMS for the remaining intro = .02746/.02583, climax = .01884/.05008. Segmented export is demonstrably NOT sample-equivalent to uninterrupted rendering. This is a technical difference, not proof of audibility or cause of Alpaca rejection. Possible causes include reset LFO/oscillator phase, delay histories, filter/compressor state and timing quantization; isolate before concluding. Do not alter approved R4 bytes. Prefer uninterrupted native playback as audition authority; if offline rendering is necessary, use continuous rendering when possible or prove fidelity of state-preserving segmentation. Raw experiment JSON archived separately in private Library, not part of original V1 ZIP. The earlier unresolved continuous-vs-segmented comparison above is superseded by this limited two-excerpt experiment; full-track equivalence and subjective listening remain unverified.

## State-preserving renderer — verified replacement (2026-12-10)
Do NOT independently render and stitch short contexts for future full-song auditions. Use one Chromium OfflineAudioContext with one persistent native instrument/mix graph, schedule four-bar batches, suspend ~140 ms before each next batch, enqueue its exact score timestamps, resume, preserve oscillator/LFO/filter/echo/compressor state. Tested against eight-bar all-at-once approved Tambourine R4 excerpt: post-boundary corr .9999999744, RMS difference .0000043365; full Alpaca R2 112 bars rendered continuously, no nonfinite samples, exact silence within reserved pause. This supersedes the previous export defect as the recommended audition method; not a claim of full native real-time equivalence. Reproducible renderer and new score in private reference Library Alpaca_R2_source.zip (libfile_8a76bff9b96481918388bea85ef55154); unapproved R2 MP3 stored separately. Preserve all earlier approved exact files. Reference-based creative recomposition recorded in games/plonky-plonk/song-30-audition.md. Do not treat R2 as approved until owner listens.

## Owner-approved new reference — Alpaca R2
2026-12-10: owner explicitly approved The Alpaca Has Legal Representation R2. Add to exact approved reference recordings: MP3 SHA-256 561c7025fa356625706820ff017a2eb7d2c4fe0f01c2c831b5b38900cd9a4e56 (7,229,140 bytes), private Library libfile_904a5d64199081918ac0430884592cf9; source ZIP SHA-256 74d69bb4fc91decee51dc1640ada2b27ddab4c3cbbbf5ec92596359e0e82f775 (76,525 bytes), libfile_8a76bff9b96481918388bea85ef55154. Both local hashes verified. Reference for genre-specific acid jazz, multiple independent hooks and continuous state-preserving render; no inference that every chosen detail caused approval. R1 remains rejected. Chart corpus audit passed; album integration and live verification outstanding. See song-30-audition.md.

## Owner-approved new reference — Piano R1
2026-12-10: owner explicitly approved Someone Has Been Inside the Piano R1. Exact MP3 6,750,083 bytes, SHA-256 c3e081f8378f8197f2431bc01e49ad8bf8f53b5964379285516546ffb59323be, private Library libfile_aaec17c368fc81919dc8bf9421f9be2d. Source ZIP 77,206 bytes, SHA-256 4c44a503fdbdd27a1a3f582353da50b659dcca67a27947e2f1a02b618a89e890, libfile_688ecffbc87881919cb90fb3c0d4d42b. Both local hashes reverified. Piano-led electro-funk reference; retain independent keyboard motif, piano/bass showcases, clean melodic attacks, phrasing and continuous native renderer. No inference that any individual feature alone explains approval. See song-31-audition.md. Both approved Alpaca R2 and Piano R1 remain pending album integration and live verification.

## Owner-approved new reference — Qualifications R1
2026-12-10: owner approved I Have Misrepresented My Qualifications R1. Exact MP3 6,205,065 bytes, SHA-256 e112a2d77b76effbd003744ee95bc26ec221bb2e201a6ec012c601684b42b526, private Library libfile_aa94e2144cf4819183fc1e0ab5740201; source ZIP 72,610 bytes, SHA-256 46656c1bbfc5008c0e16698debfe44f0d1d123be23582857785c1cd40de4ef3d, libfile_b0b2feb4970481919f340e3092243e99. Preserve these exact archived artifacts. Reference for psychedelic glitch-funk, acid hook, breakbeat, separate solos, clean melodic attacks, transformed major-key finale and state-preserving renderer. Song 32 chart validated; album integration and live verification outstanding for 30–32. See song-32-audition.md.

## Owner-approved reference — Qualifications R1
2026-12-10: exact R1 approved. Psychedelic glitch-funk, 130 BPM, clean lead attacks, continuous hybrid native renderer. MP3 SHA256 e112a2d77b76effbd003744ee95bc26ec221bb2e201a6ec012c601684b42b526, private Library libfile_aa94e2144cf4819183fc1e0ab5740201. Source ZIP SHA256 46656c1bbfc5008c0e16698debfe44f0d1d123be23582857785c1cd40de4ef3d, libfile_b0b2feb4970481919f340e3092243e99. Provenance and curriculum in games/plonky-plonk/song-32-audition.md. Integration pending; preserve exact bytes. Use genre-appropriate references for next deep house composition rather than repeating the glitch-funk form.

## Owner-approved reference — Department R1
Owner approved The Department of Unnecessary Bass R1. Exact MP3 SHA256 461b99da00fa75c9601e28a371b2fbca51896f7a8e234d49d141222f7c9ed0df, private Library libfile_ca7f2b5003248191b7a53ff3c5f648e4; source ZIP SHA256 553875a6c9be678c073ee91b22fe89f3ba7f846aa5302391d423783ccb0d3c1f, libfile_06e6a2465f748191919b5d0064e4cc1e. Preserve exact approved files. Psychedelic deep house reference; continuous renderer and native hybrid synthesis. Integration pending. Next song to be an original arrangement of an owner-selected public-domain composition.
