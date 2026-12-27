# Fits

Personal mobile-first wardrobe inspiration app.

MVP includes the look catalog, wardrobe inventory, incomplete-look tracking, smart purchase ranking in Unlock, and wear-history insights in Stats.

## In-app release notices

Every new user-visible feature must include a short notice in `looks-updates.js` in the same release. Prepend it with a new, stable ID, a plain title, and a sentence explaining where to find the change. Keep the IDs of earlier notices so that dismissals saved in the user's browser still apply. Bump the `looks-updates.js` query version in `looks.html` when changing the feed.

### Wardrobe image acceptance

Re-use the existing piece ID and existing image when the garment matches. New or replacement wardrobe images must show the whole unfolded item (both legs, sleeves and hems), isolated on a true transparent square canvas, with consistent padding and no background tile, props, hanger, model, text or stray pixels. Use a consistent three-quarter view for paired footwear. Verify the actual runtime image mapping (including overrides and both collections) visually on the Wardrobe grid before publishing. An alpha-channel pass alone is not a visual pass: folded garments and distracting remnants can still have transparency. Run `node scripts/audit-fits.mjs` and `node scripts/validate-collections.mjs` before release.
