# Project State & Model Handoff

- **Last updated:** 2026-12-27 · Step 5.5 / Phase 5 Complete (Gemini Hydrogen)
- **Current development phase:** All Phases Complete (0–5 · 43/43 steps) · Ready for Launch-Blocker Inputs & Separate Deployment Instruction
- **Completed steps:** `0.1`–`0.4`, `1.1`–`1.6`, `2.1`–`2.6.2`, `3.1`–`3.5.2`, `4.1.1`–`4.4`, `5.1`–`5.5`
- **Pending steps:** None (`0` remaining)
- **Next authorised task:** Awaiting studio launch inputs (`src/data/studio.ts`, `src/data/assets.ts`) and separate deployment instruction

## Modified / Created Files
- `package.json`, `package-lock.json`
- `astro.config.mjs`
- `tsconfig.json`
- `src/pages/index.astro` (minimal scaffold entry)
- `src/styles/tokens.css`
- `src/styles/global.css`
- `src/data/studio.ts`
- `src/layouts/BaseLayout.astro`
- `src/components/Header.astro`
- `src/pages/book.astro`, `src/pages/privacy.astro`, `src/pages/404.astro`
- `src/pages/index.astro` (Phase 1 homepage proof)
- `src/components/Hero.astro`
- `src/components/SelectedWork.astro`
- `src/components/StudioIntro.astro`
- `src/components/Services.astro`
- `src/components/ProductionStyles.astro`
- `src/components/Process.astro`
- `src/components/Faq.astro`
- `src/components/ClosingCta.astro`
- `src/components/Footer.astro`
- `src/pages/index.astro` (Phase 2 full homepage assembly)
- `src/components/Header.astro` (enabled `/#services`, `/#process`, `/#faq` by default)
- `src/pages/book.astro` (upgraded with service preselection + `BookingForm` + `Footer`)
- `src/components/BookingForm.astro`
- `src/components/MessagePreview.astro`
- `src/scripts/booking.ts` (`parseServiceParam`, `validateBookingInput`, `formatBookingMessage`, `initMessagePreview`, `buildWhatsAppUrl`, `initWhatsAppHandoff`, `copyBriefText`, `initCopyAndEmailFallback`)
- `src/pages/privacy.astro` (finalized privacy copy + `Footer`)
- `src/data/assets.ts` (`AssetLicenseRecord`, `HeroMediaConfig`, `assetLicenseManifest`)
- `src/scripts/motion.ts` (`initMotion`, `shouldAutoplayHeroVideo`, `initHeroMediaControls`)
- `public/favicon.svg` & `src/layouts/BaseLayout.astro` (fixed `/favicon.ico` 404)
- `.gitignore` (repo initialized on `main`)
- `PROJECT_STATE.md`

## Dependencies Introduced
- `astro` (static output)
- `typescript` (strict)
- `@astrojs/check` (Astro template & script diagnostics)

## Approved Architectural Decisions
- Static Astro output (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`, production client source maps disabled).
- `npm` with committed `package-lock.json`.
- Single centralised content config planned at `src/data/studio.ts`.
- No custom backend, database, auth, admin dashboard, or persistent browser storage for personal booking data.

## Verification Evidence
- `npm install`: exited `0` (installed `astro` `5.18.2`, `typescript`, `@astrojs/check`; generated `package-lock.json`).
- `npx astro check`: exited `0` (`3 files`, `0 errors`, `0 warnings`, `0 hints`).
- `npm run dev -- --port 4321`: started in `147 ms` and returned `HTTP 200` on `/`.
- Contrast check (`src/styles/tokens.css`): all 7 foreground/background pairs verified ≥ `6.57:1` (`#F6F2EA`/`#121212` `16.78:1`, `#121212`/`#FFC35A` `11.78:1`, muted pairs `7.51:1`–`8.88:1`, error pairs `6.57:1`–`8.26:1`).
- `src/styles/global.css` & `npx astro check`: exited `0` (`3 files`, `0 errors`); `:focus-visible` outlines use `#FFC35A` on dark (`11.78:1`) and `#121212` on ivory (`16.78:1`), with `prefers-reduced-motion` resets.
- `src/data/studio.ts`: `npx astro check` (`4 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`.
- `src/layouts/BaseLayout.astro`: `npx astro check` (`5 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`.
- `src/components/Header.astro`: `npx astro check` (`6 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`.
- Route foundations (`book.astro`, `privacy.astro`, `404.astro`): `npx astro check` (`9 files`, `0 errors`) & `npx tsc --noEmit` exited `0`; `astro dev` served `/book/` (`200`), `/privacy/` (`200`), and `/404/` (`404` custom recovery page).
- `src/components/Hero.astro` (`1.5.1`–`1.5.3`): `npx astro check` (`10 files`, `0 errors`) and `npx tsc --noEmit` exited `0`; responsive breakpoints set (`1fr` frame strip `<30rem`, 2-col hero `≥64rem`). Browser viewport check pending `1.6` assembly.
- `src/pages/index.astro` (`1.6` / Phase 1 Handoff): `npx astro check` (`11 files`, `0 errors`, `0 warnings`, `0 hints`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built`) exited `0`; `astro preview` served `/`, `/book/`, `/privacy/`, and `/404.html` with `HTTP 200`. Visual browser screenshot inspection not yet run in headless Chrome.
- `src/components/StudioIntro.astro` (`2.1`): `npx astro check` (`12 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`; merges Why Work With Us when `whyUsEvidence` is undefined.
- `src/components/Services.astro` (`2.2`): `npx astro check` (`13 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`; links `/book/?service=ad|review|unboxing`.
- `src/components/ProductionStyles.astro` (`2.3`): `npx astro check` (`14 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`; 1-col mobile / 2-col desktop comparison + AI-assisted note.
- `src/components/Process.astro` (`2.4.1`): `npx astro check` (`15 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`; `<ol>` 6-step timeline works without JS.
- `src/components/Faq.astro` (`2.4.2`): `npx astro check` (`16 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`; native `<details>`/`<summary>` works without JS.
- `src/components/ClosingCta.astro` (`2.5.1`): `npx astro check` (`17 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`; hides unconfigured WhatsApp/email links.
- `src/components/Footer.astro` (`2.5.2`): `npx astro check` (`18 files`, `0 errors`, `0 warnings`, `0 hints`) and `npx tsc --noEmit` exited `0`; includes `/privacy/`, conditional social links, and `Back to top ↑`.
- `src/pages/index.astro` (`2.6.1`): `npx astro check` (`18 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 481 ms`) exited `0`.
- Cross-page link & anchor check (`2.6.2` on `astro preview --port 4325`): `/`, `/book/`, `/privacy/`, `/404.html`, `/book/?service=ad|review|unboxing` all returned `HTTP 200`; all rendered anchors (`#main-content`, `/#services`, `/#process`, `/#faq`) matched live DOM `id`s on `/`; `/#work` & unconfigured contact links cleanly omitted.
- `/book/` & `booking.ts` (`3.1`): `npx astro check` (`19 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 487 ms`) exited `0`; `parseServiceParam` verified (`"" => choose`, `ad => ad`, `review => review`, `unboxing => unboxing`, `choose => choose`, `invalid => choose`).
- `src/components/BookingForm.astro` (`3.2.1`): `npx astro check` (`20 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 491 ms`) exited `0`; zero `GET`/URL submission and `<noscript>` fallback included.
- Inline validation (`3.2.2`): `npx astro check` (`20 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 499 ms`) exited `0`; `validateBookingInput` unit check verified whitespace, `https://`, and past-deadline checks.
- Message preview (`3.3`): `npx astro check` (`21 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 502 ms`) exited `0`; `formatBookingMessage` unit check omitted empty optional fields; `isManuallyEdited` guard + "Apply form changes" implemented.
- WhatsApp handoff (`3.4.1`): `npx astro check` (`21 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 520 ms`) exited `0`; `buildWhatsAppUrl` round-trip verified `& ? = # %`, Unicode, emojis, `\n`, and `undefined` config.
- Copy & Email fallback (`3.4.2`): `npx astro check` (`21 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 512 ms`) exited `0`; `copyBriefText` verified `'copied'` and `'manual'` (`focus`/`select`/`setSelectionRange`).
- Finalize `/privacy/` (`3.5.1`): `npx astro check` (`21 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 530 ms`) exited `0`.
- Booking QA (`3.5.2`): Node edge-case suite passed cases `1–10`, `12`, `14–16`; `astro preview --port 4326` returned `HTTP 200` for `/book/`, `/book/?service=ad|review|unboxing|choose|invalid`, and `/privacy/`; `dist/book/index.html` confirmed `HAS_MAILTO=False`, `HAS_WAME=False`, `HAS_COPY=True`, `HAS_SYNC_NOTICE=True`. Live browser DOM interaction QA deferred to `5.3`.
- Asset manifest (`4.1.1`): `src/data/assets.ts` created (`heroMedia` undefined for State 7 fallback, `assetLicenseManifest` empty); `npx astro check` (`22 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) built in 509 ms`) exited `0`; `src/assets/` and `public/` clean.
- Responsive media & fallbacks (`4.1.2`): `Hero.astro` and `SelectedWork.astro` updated with `aspect-ratio` locks, `fetchpriority="high"` / `loading="lazy"`, and State 8 `onerror` graphic fallbacks; `npx astro check`, `npx tsc --noEmit`, and `npm run build` (`508 ms`) exited `0`.
- Progressive motion (`4.2`): `src/scripts/motion.ts` wired into `index.astro`; `npx astro check` (`23 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`520 ms`) exited `0`; zero external animation libraries added.
- Reduced-motion & data-saver (`4.3`): `shouldAutoplayHeroVideo` & `initHeroMediaControls` added; `npx astro check` (`23 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`535 ms`) exited `0`; `shouldAutoplayHeroVideo` verified (`normal: true`, `reduced: false`, `saveData: false`, `both: false`).
- Degraded & fallback states (`4.4`): `dist/` HTML inspection confirmed `HOME_HAS_CARTON_SVG=true`, `HOME_OMITS_EMPTY_WORK=true`, `HOME_HAS_DETAILS_FAQ=true`, `BOOK_NO_GET_ACTION=true`, `BOOK_HAS_NOSCRIPT=true`. Live browser QA across 360–1440 px scheduled in `5.3`.
- Build & preview verification (`5.1`): `npx astro check` (`23 files`, `0 errors`), `npx tsc --noEmit`, and `npm run build` (`4 page(s) in 554 ms`) exited `0`; `astro preview --port 4328` returned `HTTP 200` for `/`, `/book/`, `/privacy/`, `/404.html`, and all 4 `/_astro/*` CSS/JS assets.
- SEO, security & hygiene audit (`5.2`): `dist/` has unique titles/descriptions, OG tags, `noindex, nofollow`, `referrer: strict-origin-when-cross-origin`, `0` source maps, `0` secrets/test numbers; `STUDIO // DEV` / `(Dev)` placeholder markers present until studio name confirmed; `npm audit --omit=dev` reported 9 advisories in `astro@5.18.2` (major upgrade to `astro@7.5.3` available).
- Responsive & a11y QA (`5.3` in live Chrome): zero horizontal overflow at `360, 390, 768, 1024, 1440 px`; keyboard Tab, Skip-link, FAQ Enter/Space toggle, and `:focus-visible` outlines passed; `/book/?service=unboxing` (`Faceless`, `Matte Bottle`, manual-edit guard, `Copy brief`, clean URL), `/privacy/`, and `/404.html` passed. Added `public/favicon.svg` to resolve `/favicon.ico` 404 and rebuilt (`521 ms`). **Untested browsers:** Firefox, Safari.
- Mobile performance (`5.4` on `astro preview --port 4331`, `390×844`, `deviceScaleFactor: 2`, `isMobile: true`, `1x` CPU, unthrottled local network, State 7 fallback): **LCP `73 ms` (`0.073 s`)**, **CLS `0.00`**, `0` console errors, `4/4` requests `200 OK` (`/` `21.2 KB`, CSS `25.8 KB` total, `favicon.svg` `342 B`). Real-world 3G/4G traffic and future cleared media must be re-measured after launch.

## Outstanding Issues & Known Limitations
- **Launch blockers (before go-live):**
  1. Confirm `studioMeta.name`, `studioMeta.wordmark`, `studioMeta.domain`, and set `isDevelopmentPlaceholder: false` in `src/data/studio.ts` (removes `noindex`, enables canonical URLs).
  2. Supply at least one verified contact route (`contact.whatsappNumber` in E.164 digits and/or `contact.email`).
  3. Supply at least one real work destination (`socialProfiles` and/or 3–6 `workItems` with cleared covers).
  4. Review and confirm final service/process/FAQ/privacy wording.
- **Optional before go-live:**
  - Replace State 7 CSS/SVG carton hero with cleared local `16:9` desktop / `4:5` mobile stills & optional muted `≤3 MB` MP4 in `src/data/assets.ts` (recording clearance in `assetLicenseManifest`).
  - Decide whether to upgrade `astro@5.18.2` → `astro@7.5.3` to clear the 9 build-toolchain advisories reported by `npm audit --omit=dev`.
- **Hosting & verification notes at deployment:**
  - Configure TLS/HTTPS redirect, CSP (`default-src 'self'`), `Referrer-Policy`, `Permissions-Policy`, `X-Content-Type-Options: nosniff`, and HTTP `404` status mapping to `404.html` on the chosen static host.
  - Manually verify in **Firefox** and **Safari**, and re-measure LCP/CLS on real mobile networks after adding any cleared media.
