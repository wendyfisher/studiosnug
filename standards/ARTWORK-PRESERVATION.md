# Studio Snug artwork preservation

Audit baseline: 31df1c3fe07ca4c702fe783400e937122786c012. All 199 tracked image paths in the baseline plus the new archive are indexed in [ARTWORK-INVENTORY.json](ARTWORK-INVENTORY.json), with Git blob IDs and byte sizes. This inventory is a point-in-time record, not proof that all earlier chats have been archived.

- Retain owner-approved originals unmodified; store optimized production copies separately. Record dimensions, hashes, approval status, and source path.
- Preserve rejected and superseded studies as reference-only files; never treat them as canonical.
- Use [character guide](../assets/characters/character-guide.md) for core cast continuity and [reference archive](../assets/reference-archive/2026-12-05/README.md) for this session's variants.
- Maintain an independent original-quality backup outside GitHub. Duplicated paths within one repository are not independent disaster backups.
- Before replacing artwork, confirm explicit approval, validate the image format and transparency, verify the transferred Git blob hash, commit asset and references together, and retain the previous version.
- Update the inventory after new artwork is added. Periodically inspect tracked references and backup availability.

Known legacy gap: the guide lists vampire-rabbit-master.png and librarian-monster-master.jpg as pending; approved reference sheets and display derivatives exist, but these exact earlier portrait originals were not present in the baseline tree. Recover them from their original approval conversations before marking the legacy masters complete. No claim of recovering inaccessible older conversation images is made.
