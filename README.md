# Dazzle Tech Solutions

A structured multi-page website built with Next.js App Router, React, TypeScript, Tailwind CSS 4, Framer Motion, GSAP, Lenis and React Three Fiber.

## Requirements

- Node.js 20.9 or later
- npm

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Validation and production

```bash
npm run typecheck
npm run build
npm start
```

## Project structure

```text
app/
  [slug]/page.tsx             Dynamic content routes
  error.tsx                   Route error boundary
  globals.css                 Global styles and design tokens
  layout.tsx                  Root document and app shell
  loading.tsx                 Route loading state
  not-found.tsx               404 page
  page.tsx                    Homepage composition
  robots.ts                   Search crawler rules
  sitemap.ts                  Generated sitemap
components/
  animations/                 Reveal, text, pointer glow and scroll rail
  forms/                      Enquiry form and WhatsApp handoff
  layout/                     Global header and footer
  navigation/                 Reusable navigation links and dropdowns
  providers/                  App-wide motion and smooth-scroll provider
  sections/                   Homepage sections
  templates/                  Dynamic content page template
  three/                      Three.js scene and canvas boundary
  ui/                         Reusable interface primitives
lib/
  content.ts                  Typed page content
  routes.ts                   Canonical internal route helpers
  seo.ts                      Shared metadata configuration
public/                       Static assets
```

## Routes

All existing routes are retained with trailing slashes. The content-driven routes are generated from `lib/content.ts`.

## Content and assets

- Edit page copy and navigation labels in `lib/content.ts`.
- Replace `/public/logo.png` to update the brand logo.
- Portfolio tiles are intentional placeholders; replace them with approved project imagery and project details before launch.
- Enquiry submissions open WhatsApp to the configured business number. No form data is stored by this website.

## Motion and performance

- Lenis smooth scrolling and the pinned horizontal services rail are disabled when the user requests reduced motion.
- The Three.js hero scene is dynamically loaded on the client.
- The 3D canvas uses a reduced device pixel ratio and a lower particle count for a lighter render.

## Deployment

The project uses the standard Next.js server build and retains `trailingSlash: true`. It is not configured for static export because the final hosting target has not been selected.
