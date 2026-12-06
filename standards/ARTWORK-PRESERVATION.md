# Studio Snug artwork preservation

Audit baseline: d6664e3e2873082cf28a808097fffe8a25f38f23. All 243 tracked image paths in the complete audited tree are indexed in [ARTWORK-INVENTORY.json](ARTWORK-INVENTORY.json), with Git blob IDs and byte sizes. All previously indexed originals remain byte-identical. See [ARTWORK-AUDIT-2026-12-05.md](ARTWORK-AUDIT-2026-12-05.md) for the page-reference audit, reusable puppet photographs, and scope limitations. This is not proof that all earlier chats have been archived.

- Retain owner-approved originals unmodified; store optimized production copies separately. Record dimensions, hashes, approval status, and source path.
- Preserve rejected and superseded studies as reference-only files; never treat them as canonical.
- Use [character guide](../assets/characters/character-guide.md) for core cast continuity and [reference archive](../assets/reference-archive/2026-12-05/README.md) for this session's variants.
- Maintain an independent original-quality backup outside GitHub. Duplicated paths within one repository are not independent disaster backups.
- Before replacing artwork, confirm explicit approval, validate the image format and transparency, verify the transferred Git blob hash, commit asset and references together, and retain the previous version.
- Update the inventory after new artwork is added. Periodically inspect tracked references and backup availability. The Artwork preservation workflow runs `node scripts/check-artwork.mjs` to detect missing or altered indexed originals and report newly tracked images that need indexing. Never remove a source asset merely because a page redesign stops using it.

Known legacy gap: the guide lists vampire-rabbit-master.png and librarian-monster-master.jpg as pending; approved reference sheets and display derivatives exist, but these exact earlier portrait originals were not present in the baseline tree. Recover them from their original approval conversations before marking the legacy masters complete. No claim of recovering inaccessible older conversation images is made.
