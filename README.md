# Studio Snug
Static site. Add approved game builds to games/<slug>/index.html and update games.json. Keep IDs, permanent URLs and game save keys stable. Nazar currently links to its existing external build; other games are listed as forthcoming. Never commit secrets or personal data. Cloudflare deploys main. BRAND.md records character and style rules.

## Voluntary support
Official Ko-fi profile: https://ko-fi.com/studiosnug. Shared footer and support page link directly to Ko-fi. No payment credentials, webhook secrets, external donation scripts or payment handling in the static site. Merchandise remains forthcoming until a shop is confirmed. New games may include a nonintrusive voluntary support link; never gate free game access behind a donation.

## Editorial standards
[BRAND.md](BRAND.md) governs visual identity and studio-wide standards. [VOICE.md](VOICE.md) contains Wendy's complete canonical Puppet Gothic writing blueprint. Consult both before drafting or revising public materials, including new games and Ko-fi communications. Keep functional UI text and factual claims clear. Do not deploy internal guide files as website pages.

## Game library categories
Use the following exact category strings in games.json, public copy and filters:
- Tongues & Dialects
- Arts, Counterpoint & Lore
- Tending the Hearth & Mending the Fence
- Real-World Witchery
Existing game IDs and saved favorites must remain stable. Legacy category query strings are mapped to the current public shelf names by catalog.js.
