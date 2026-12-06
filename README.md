# Studio Snug
Static site. Add approved game builds to games/<slug>/index.html and update games.json. Keep IDs, permanent URLs and game save keys stable. Urdu Picture Matching Game runs from library/nazar/play/; its original host remains available for existing browser-local saves. Other games are listed as forthcoming. Never commit secrets or personal data. Cloudflare deploys main. BRAND.md records character and style rules.

## Voluntary support
Official Ko-fi profile: https://ko-fi.com/studiosnug. Shared footer and support page link directly to Ko-fi. No payment credentials, webhook secrets, external donation scripts or payment handling in the static site. The official storefront is https://ko-fi.com/studiosnug/shop; individual product availability is determined by Ko-fi. New games may include a nonintrusive voluntary support link; never gate free game access behind a donation.

## Editorial standards
**Visual work starts with [the Puppet Gothic Visual Bible](standards/PUPPET-GOTHIC-VISUAL-BIBLE.md)**, the owner-approved primary art direction. Inspect the ten actual monster-puppet references before creating or restyling any graphics, and follow the asset workflow and acceptance gate. See [AGENTS.md](AGENTS.md) for repository-wide working instructions. The studio-wide migration is not yet complete; do not infer deployment from a Git commit.

[BRAND.md](BRAND.md) governs visual identity and studio-wide standards. [VOICE.md](VOICE.md) contains Wendy's complete canonical Puppet Gothic writing blueprint. Consult both before drafting or revising public materials, including new games and Ko-fi communications. Keep functional UI text and factual claims clear. Do not deploy internal guide files as website pages.

## Game library categories
Use the following exact category strings in games.json, public copy and filters:
- Tongues & Dialects
- Arts, Counterpoint & Lore
- Tending the Hearth & Mending the Fence
- Real-World Witchery
Existing game IDs and saved favorites must remain stable. Legacy category query strings are mapped to the current public shelf names by catalog.js.


## Discovery and publishing
Follow [standards/DISCOVERY.md](standards/DISCOVERY.md). Update games.json, run `node scripts/discovery.mjs`, commit generated output and run `node scripts/discovery.mjs --check`.

## Music Foundry and creative asset reuse
Follow [standards/MUSIC-FOUNDRY.md](standards/MUSIC-FOUNDRY.md) when creating original music and other reusable assets. Separate compositions from game runtime, preserve reproducible source data and provenance, and plan optional standalone exports and Ko-fi products without gating free play. Commercial releases require quality and rights checks.

### Urdu Picture Matching Game
The recovered, renamed runtime lives in `library/nazar/play/`. The original public frontend was archived on `recovery/urdu-picture-matching-source`. Preserve `nazar-practice-v1` storage keys and the `run` parameter; browser storage is origin-specific, so older saves remain accessible on the original host via the detail page. Run the naming and runtime QA workflows before changing the game.

## Organic discovery and sharing
All website and game development follows the [complete engineering manual](standards/AUTONOMOUS-DISCOVERABILITY-AND-SHAREABILITY.txt) and [mandatory Studio Snug sharing standard](standards/SHARING.md). Organic discovery, canonical game links, accessible user-controlled sharing and applicable game-specific artifacts belong in the development and release process from the outset. Track remaining migration work; do not imply that a documented requirement is already implemented.
