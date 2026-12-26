# Project structure and implementation notes

## Application layer

`app/` contains only Next.js route entry points, the root document, global styles, metadata endpoints and route-level fallback UI. The homepage is composed from section components. The `[slug]` route resolves typed content and passes it to a shared template.

## Components

- `layout/`: site-wide header and footer.
- `navigation/`: page-aware navigation links and dropdown menus.
- `providers/`: global motion configuration, scroll progress and Lenis lifecycle.
- `animations/`: reusable reveal, word animation, pointer glow and GSAP horizontal rail.
- `three/`: client-only Three.js scene and canvas wrapper.
- `forms/`: WhatsApp enquiry form.
- `sections/`: homepage-specific content blocks.
- `templates/`: shared dynamic page presentation.
- `ui/`: small reusable interface primitives.

## Data and routing

`lib/content.ts` remains the single source of truth for page copy and route slugs. `lib/routes.ts` centralizes route generation. `lib/seo.ts` owns shared metadata defaults and per-page metadata.

## Notes before production

1. Replace portfolio placeholders with real approved work and alt text.
2. Confirm the final hosting provider before changing Next.js output settings.
3. Run dependency installation, TypeScript validation and a production build in the deployment environment.
4. Verify the WhatsApp handoff and all contact details with the business owner.
