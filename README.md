# Sameer Ahmed G. — Cinematic 3D Developer Portfolio

Editorial, scroll-choreographed 3D portfolio built with React 19, Vite 7, and Three.js on the `cinematic-3d-portfolio` branch.

## Setup, Build, Preview & Deployment

```bash
npm install
npm run dev      # Local development server with HMR
npm run lint     # ESLint check across src/
npm run build    # Production bundle output to dist/
npm run preview  # Serve dist/ locally (e.g. npx vite preview --host 127.0.0.1 --port 4176)
```

- **Deployment:** Static build (`dist/`) compatible with Vercel (`vite build`).
- **Progressive Enhancement:** A build-time Vite plugin (`searchablePortfolio` in `vite.config.js`) injects Schema.org `CreativeWork` JSON-LD and a `<noscript>` project listing into `dist/index.html`. If WebGL2 is unavailable or disabled, local WebP stills (`public/studies/*.webp`) remain active with full HTML controls.

## 3D & Motion Architecture

- **Shared WebGL2 Renderer (`src/components/scene/world.js`):** A single `THREE.WebGLRenderer` (ACES Filmic tone mapping, procedural equirectangular studio PMREM environment) moves between `[data-scene]` slots (`home`, `gallery`, `contact`) via `IntersectionObserver` without spawning a second renderer or idle animation loop. Adaptive pixel-ratio scaling steps down resolution when consecutive frame times exceed 48 ms.
- **Original 3D Geometry (`src/components/scene/exhibits.js`):**
  - **Signal Core:** Instanced aluminium and copper finned torus (`104` fins desktop / `80` compact) with interactive `Explode view` spread and scroll-driven orientation, lighting sweep, and camera framing.
  - **Exhibition Models:** Distinct procedural models for `VoxRelay`, `SignalWeave`, `Prashikshan`, `CityClean360`, and `AI Industrial Pollution Monitoring`, plus architecture-driven pipeline sculptures for the remaining 12 projects.
- **Scroll Choreography (`src/hooks/useChapterMotion.js`, `src/index.css`):**
  - Passive `scroll` / `resize` / `hashchange` listeners schedule a single `requestAnimationFrame` update to drive `--hero-exit` and per-chapter `--p` (`0..1`) CSS custom properties, unwinding smoothly on reverse scroll.
  - **Hero:** Holds opening composition briefly before separating oversized `h1` parallax from the 3D stage and base statement.
  - **Profile:** Crops the portrait frame in while revealing the headline line-by-line and settling supporting copy early.
  - **Selected Work:** Coordinates dark exhibition background transition, gallery frame clip, project typography, and camera dolly-in while preserving direct `<select>` picking, previous/next wraparound, and all 17 case studies.
  - **Toolkit, Journey & Credentials:** Distinct per-chapter choreography — left-to-right rule drawing for disciplines, opposing-depth alignment for degree vs. experience entries, and reading-order row reveals for credentials.
  - **Closing:** Returns the Signal Core to a composed pose beside the contact headline.
  - **Reduced Motion:** Respects both `prefers-reduced-motion: reduce` and the header motion toggle (`data-motion="off"`).

## Original Asset Provenance

- **Portrait & Brand Mark:** `public/portrait.webp`, `public/mark.svg` (original portfolio assets).
- **3D & Local Fallback Stills:** `public/studies/*.webp` (original renders of the Signal Core and exhibition models).
- **Project Captures:** `public/studies/voxrelay-app.webp` (authentic offline Android emulator capture); `public/studies/cityclean-dashboard.webp` and `public/studies/pollution-dashboard.webp` (original dashboard captures with sample/simulated telemetry clearly labeled).
- **Certificates & Résumé:** `src/assets/certificates/*`, `public/Sameer_Ahmed_G_Resume.pdf`.

## Chapter Screenshots

| Chapter | Desktop (1440×900) | Mobile (390×844) |
| --- | --- | --- |
| Entrance | [01-entrance.jpg](docs/screenshots/01-entrance.jpg) | [07-mobile-entrance.jpg](docs/screenshots/07-mobile-entrance.jpg) |
| Profile | [02-profile.jpg](docs/screenshots/02-profile.jpg) | — |
| Selected Work | [03-exhibition.jpg](docs/screenshots/03-exhibition.jpg) | [08-mobile-exhibition.jpg](docs/screenshots/08-mobile-exhibition.jpg) |
| Toolkit | [04-toolkit.jpg](docs/screenshots/04-toolkit.jpg) | — |
| Journey | [05-journey.jpg](docs/screenshots/05-journey.jpg) | — |
| Contact | [06-contact.jpg](docs/screenshots/06-contact.jpg) | — |

## QA, Fixes & Measurements

### Key Fixes Applied
- **Header Accessibility:** Updated `.brand` `aria-label` from `"Sameer Ahmed G., home"` to `"Sameer G., home"` to match visible text (`label-content-name-mismatch` resolved).
- **Contact Heading Contrast:** Scoped `h2 > span:not(.line-mask)` so masked `Let's talk.` lines keep `#f4f2ec` on `#242823` (resolved `color-contrast` violation).
- **WebKit Mobile Menu Dismissal:** Tracked menu `open` state via ref so `Escape` closes `#main-nav` even when WebKit does not focus the clicked `<button>`.
- **Mobile Gallery Framing:** Widened camera fit for `<= 640px` viewports so `VoxRelay` clears the `FIG. 02 / VOICE TRANSCEIVER` caption.

### Cross-Browser QA Results (`http://127.0.0.1:4176/`)
- **Chrome (`158.0.8127.108`):** Passed all 9 viewports (`320`–`1920 px`) without overflow/clipping, all 17 case studies, deep links, filters, 7 credential images, résumé PDF, intercepted Formspree error/retry/success, WebGL context loss/restoration, WebGL-disabled stills, and `axe-core` WCAG 2.2 AA audits (`0` violations on desktop, mobile case study, and mobile navigation).
- **Microsoft Edge, Firefox (`1572`), WebKit (`2388`):** Passed mobile menu/Escape, 17 case studies, filters, disciplines, credentials, résumé, and intercepted contact flow with `0` console/page errors and `0` failed local assets. *(Note: Playwright WebKit exercises the WebKit engine on Windows, not physical iOS Safari hardware.)*

### Lab Performance (`Chrome 158`, localhost cold cache, SwiftShader CPU WebGL2)
- **Desktop (`1440×900`):** LCP `2356 ms`, CLS `0`, Explode click `1497 ms`, Next-project click `531 ms`, Hero scroll frame times `180.6 ms` median / `250 ms` p95, Project transition `34.7 ms` median / `48.5 ms` p95.
- **Mobile (`390×844`):** LCP `268 ms`, CLS `0.002`, Explode click `248 ms`, Next-project click `140 ms`, Hero scroll frame times `90.2 ms` median / `118 ms` p95, Project transition `20.8 ms` median / `27.8 ms` p95.

### Remaining Limitations
- `vite build` reports `vendor-three` (`546.86 kB` / `137.92 kB` gzip) exceeding the 500 kB chunk warning; it is dynamically imported only after the HTML shell mounts.
- Software WebGL2 (`SwiftShader`) frame times on `1440×900` reflect CPU rasterization rather than hardware GPU acceleration.
- `AI Industrial Pollution Monitoring` has no verified public repository URL.
- WebKit testing was performed in Playwright WebKit rather than physical Safari/iPhone hardware.
