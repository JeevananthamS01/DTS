# Phase 1 — Foundation changes

## Added
- `lib/routes.ts` centralizes page paths and trailing-slash URL generation.
- `lib/seo.ts` centralizes the production site URL, default metadata, canonical metadata, Open Graph metadata and Twitter metadata.
- `app/sitemap.ts` generates `/sitemap.xml` from the homepage and configured page slugs.
- `app/robots.ts` generates `/robots.txt` and references the sitemap.
- `lib/content.ts` now exports reusable page/content types and structured content items, plus a page lookup helper and explicit homepage highlights.

## Updated
- Root layout now uses shared, typed metadata and the centralized page path helper.
- Dynamic pages now use the page lookup helper, typed metadata and structured content items.
- Homepage uses explicit homepage highlights and centralized routes.
- `package.json` now includes `typecheck` and `check` scripts.
- README documents the development and validation commands.

## Preserved
- Existing page slugs and trailing-slash routing.
- All current dependency declarations and versions.
- Existing Next.js rendering mode and `next.config.mjs` settings.
- Existing visual design and animation implementation.

## Validation status
- Package manifest and lockfile dependency declarations match.
- Route, sitemap and robots files are present.
- TypeScript validation could not complete in this environment because dependency installation was interrupted and the local npm cache does not contain all lockfile packages. Run `npm ci`, then `npm run typecheck` and `npm run build` locally.
