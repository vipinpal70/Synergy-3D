# Synergy 3D

This project create the website defined in `referenceCode/synergy_3d.html` inside a modern Next.js App Router application.

## Stack

- Next.js 16.2.6, resolved from `next@latest`
- React 19.2.6
- TypeScript
- App Router
- ESLint flat config

## Source Analysis

The reference HTML is a multi-page single-document website with an in-page router. It includes:

- Pages: home, products, product detail, SynergyTalks, about, team member detail, education, articles, webinars, customer stories, callback, and scanner integrations.
- Shared layout: fixed top strip, fixed navigation with dropdowns, repeated CTA strips, repeated footer variants, breadcrumb bars, modal overlays.
- Sections: hero video, scanner compatibility strip, statistics, outcomes, products, workflow, testimonials, ways to send a case, FAQ, CTA, team/timeline, learning hubs, case tracker, callback form.
- Interactions: scroll reveal, sticky/scrolled nav state, dropdown menus, FAQ accordion, product filters, learning filters, episode search/filter, YouTube video modal, members-only opt-in modal, shipping label modal, scanner setup tabs, callback success state.
- Assets/fonts: Google-hosted DM Sans and Playfair Display, Pexels hero video, embedded SVG/product artwork, YouTube embeds, data URI images, and a localized Synergy 3D SVG logo.

## Architecture

The App Router shell lives in `src/app`. The recreated visual source is served from `public/reference/synergy_3d.html` to preserve exact CSS, animation timing, JavaScript behavior, and responsive rules from the source of truth. The original unavailable logo path was replaced with `public/assets/synergy-logo.svg`.

Component folders are scaffolded for the scalable React architecture requested:

- `src/components/layout`
- `src/components/sections`
- `src/components/ui`
- `src/components/site`
- `src/lib`

The active renderer is `src/components/site/RecreatedWebsite.tsx`, which embeds the preserved reference document through `ReferenceWebsiteFrame`.

## Commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
```

# Synergy-3D
