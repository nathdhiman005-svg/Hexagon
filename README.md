# Product Video Studio — Hexagon

Static company website for a product video studio built with **Astro**, **TypeScript**, and **CSS**.

## Key Features
- **Static & Lightweight:** Built with `output: 'static'` and zero backend, database, or authentication dependencies.
- **Public Routes:**
  - `/` — Opening frame (CSS/SVG folding-carton hero fallback), conditional Selected Work / Social Directory, Studio Intro, Services (`ad`, `review`, `unboxing`), Production Styles, 6-step Process, accessible native `<details>` FAQ, and Closing CTA.
  - `/book/` — Local enquiry builder with `?service=` preselection, inline validation, editable plain-text preview, manual-edit protection, explicit-click WhatsApp handoff, clipboard copy fallback, and `<noscript>` contact fallback.
  - `/privacy/` — Plain-language explanation of local-only active-memory processing and explicit-click handoff.
  - `/404.html` — Broken-link recovery page.

## Local Development

```powershell
# Install dependencies
npm install

# Run local dev server
npm run dev

# Type & Astro template diagnostics
npx astro check
npx tsc --noEmit

# Build static production output (dist/)
npm run build

# Preview built production site locally
npm run preview
```

## Project Structure

- `src/data/studio.ts` — Single editable configuration file for studio identity, contact routes, social profiles, work items, services, process, and FAQs.
- `src/data/assets.ts` — Local media configuration and `assetLicenseManifest`.
- `src/layouts/BaseLayout.astro` — Shared HTML shell, metadata, and skip-to-content link.
- `src/components/` — Modular section and booking components.
- `src/pages/` — Static file-based routes (`index.astro`, `book.astro`, `privacy.astro`, `404.astro`).
- `src/scripts/` — Client-side booking (`booking.ts`) and progressive motion (`motion.ts`) modules.
- `src/styles/` — Design tokens (`tokens.css`) and global/accessibility styles (`global.css`).
- `PROJECT_STATE.md` — Phase completion and verification handoff record.
- `PROJECT_DOCUMENTATION.docx` — Full technical and AI handoff documentation.

## Before Launch

Update `src/data/studio.ts` (studio name, wordmark, domain, `isDevelopmentPlaceholder: false`, verified WhatsApp/email, and genuine social/work links) and optionally `src/data/assets.ts` for cleared local hero media before deploying `dist/`.
