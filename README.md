# Adrian Syah Abidin — Engineering Portfolio

Build-ready hybrid Next.js 16 engineering portfolio showcasing software work across **QA Automation / SDET**, **DevOps & DevSecOps**, **Backend & Financial Systems**, **Android & Wear OS Research**, and **On-Device Applied AI** — enhanced with **Ask Adrian**, a privacy-guarded bilingual AI assistant. Built with Next.js 16 (statically prerendered pages + Node.js `/api/chat/` route), strict TypeScript, Tailwind CSS v4 (`Obsidian & Arctic`), Three.js / React Three Fiber with custom GLSL shaders, GSAP, and Lenis.

**Production Site:** [adriansyahabidin.vercel.app](https://adriansyahabidin.vercel.app)

---

## Preview

| Flagship Research (`01 / Android Stress Detection`) | Curated Featured Grid & Private Summary (`04–06`) |
| --- | --- |
| ![Android Stress Detection flagship section on desktop](docs/evidence/v6/after/home-flagship-desktop.png) | ![Selected Work featured cards including private ParfumCreator summary](docs/evidence/v6/after/home-featured-grid-desktop.png) |

---

## Featured & Flagship Work (`Selected Work`)

Editorial ordering on `/` and `/projects/` is pinned via `FEATURED_PROJECT_ORDER` in `src/lib/projects.ts` so `npm run sync:github` refreshes never displace flagship or curated work:

| Slot | Project | Focus & Public Boundary |
| --- | --- | --- |
| `01` | **Android Stress Detection** *(Flagship Research)* | Wearable PPG signal processing & channel-independent on-device ONNX inference (`App` + `Wear OS`). Experimental decision-support prototype — not a medical diagnostic tool. |
| `02` | **QuranPlus** | Offline-first Android 30 Juz Quran, 9-kitab Hadith search, Tahsin drills, and `sqlite-vec` / LiteRT-LM on-device RAG. |
| `03` | **Coffee Creator** | Offline-first Kotlin & Jetpack Compose brewing lab with extraction calculators, haptic pour-over timer, and CVA cupping forms. |
| `04` | **AdzanPlus** | Shared Kotlin Multiplatform (`core-astronomy`, `core-prayer`) offline prayer times, Qibla compass, and Jetpack Glance widgets. |
| `05` | **ParfumCreator** | Local-first Android perfumery studio with 232 study templates, 2,046+ ingredients, C++17 NDK math, and on-device MiniLM RAG + LiteRT-LM (`v1.3.1`). |
| `06` | **AutomatePlus** *(+ additional featured projects)* | Rust, Tauri 2 & TypeScript multi-platform SDET workbench compiling `SessionIR` flows into Playwright, Selenium, Appium, and k6 suites. |

Enterprise engineering engagements at **Berijalan Techno Center — ACC Group** (*Archer Upgrade*, *STNK Alignment*, *Advanced Joint Finance Parameter*) are presented strictly as non-interactive experience records under `#experience` without exposing internal URLs, schemas, or proprietary artifacts.

---

## Architecture & Stack

- **Framework:** Next.js 16 (App Router; ISR `revalidate = 3600` on `/projects/` + statically prerendered `/`, `/projects/[slug]/`, `/resources/`, `/resources/[slug]/` + serverless `/api/chat/`, `/api/projects.json/`, `/api/resources.json/`)
- **AI Portfolio Assistant (`Ask Adrian`):** Canonical knowledge base `knowledge/adrian-knowledge.json`, deterministic bilingual FAQ-first routing, PII/secret guardrails, visitor rate limits + daily budget caps, and ordered provider fallback (`Groq -> Gemini -> OpenRouter Free -> Local Fallback`; see [docs/deployment/VERCEL_ASK_ADRIAN_SETUP.md](docs/deployment/VERCEL_ASK_ADRIAN_SETUP.md))
- **Quick Profile Share & Static QR:** Double-click (desktop), Pointer Events double-tap (touchscreens), or click the Hero `QrCode` action to open `ProfileShareDialog` featuring static high-contrast SVG QR ([public/images/profile/portfolio-qr.svg](public/images/profile/portfolio-qr.svg)), Clipboard copy + fallback, and Web Share API support.
- **Language:** TypeScript (`strict: true`)
- **Design Tokens & Typography:** Tailwind CSS v4 (`Obsidian & Arctic`: `#08090C`, `#15171C`, `#1C1F26`, `#F2F0EC`, `#A7ADB7`, `#65C8F5`; `Space Grotesk`, `Geist`, `Geist Mono`)
- **3D & Shaders:** Three.js + React Three Fiber (`SpatialScene`, custom GLSL `atmosphereShader.ts` and `horizonGridShader.ts`, runtime `High` / `Balanced` / `Reduced` quality modes, WebGL & `prefers-reduced-motion` static geometry fallback)
- **Motion & Microinteractions:** GSAP (`@gsap/react`) + Lenis smooth scroll (`portfolio:scroll-top` coordination) + native-scale desktop `VIEW` cursor
- **Icons:** Lucide React
- **Verification & QA:** Vitest (unit & ordering invariants), Playwright + `axe-core` (E2E, `320px`–`1920px` responsive overflow checks, WCAG 2.2 AA), and `scripts/validate-assets.mjs` (case-sensitive asset & binary header verification across `public/` and `out/`)

---

## Repository Structure

```text
adrian-portfolio/
├── design/                        # Design tokens and FigCraft source + exports
├── docs/                          # Audits (V3–V6), Design System, Architecture & Visual Evidence
├── public/
│   ├── images/avatar/             # WebP workstation illustrations
│   ├── projects/                  # Verified local WebP project screenshots
│   └── og-image.png               # Static 1200×630 Open Graph preview image
├── scripts/
│   ├── sync-github.mjs            # Paginated offline GitHub snapshot generator
│   └── validate-assets.mjs        # Case-sensitive static asset & binary header validator
├── specs/                         # GitHub Spec Kit specs (001 through 006)
├── src/
│   ├── app/                       # App Router pages (/, /projects, /projects/[slug], sitemap, robots)
│   ├── components/
│   │   ├── avatar/                # ChibiShowcase
│   │   ├── layout/                # Navbar, Footer
│   │   ├── motion/                # DesktopCursor, MagneticSurface, RollText, ScrollParallax, Lenis
│   │   ├── projects/              # ProjectCard, ProjectExplorer, ProjectHoverPreview, CaseStudyDetail
│   │   ├── sections/              # Homepage sections (Hero, SelectedWork, Experience, Competencies, etc.)
│   │   ├── three/                 # SpatialWidget, SpatialBackground, SpatialScene, SpatialFallback
│   │   └── ui/                    # Badge, ResilientImage, SectionHeader, TiltSurface, TimelineItem
│   ├── context/                   # MotionContext (quality tiers & reduced-motion state)
│   ├── data/                      # github-repositories.json, curated-projects.ts, project-overrides.ts, experience.ts
│   ├── hooks/                     # Motion capability detection
│   ├── lib/                       # Editorial ranking, filtering, URL safety, and catalog validation
│   ├── shaders/                   # atmosphereShader.ts, horizonGridShader.ts
│   └── types/                     # Domain TypeScript definitions
└── tests/
    ├── unit/                      # Vitest suites
    └── e2e/                       # Playwright + axe-core E2E & accessibility suite
```

---

## Updating Projects & Verifying Locally

Project metadata combines an offline snapshot fallback with 1-hour cached live GitHub reconciliation (`src/lib/github-live.ts`):

1. Refresh the local snapshot from `@Adrian463588` (optionally set `GITHUB_TOKEN` locally; never commit tokens or use `NEXT_PUBLIC_*`):
   ```bash
   npm run sync:github
   ```
2. Curate flagship rankings, case study narratives, and screenshots in `src/data/project-overrides.ts`, `src/data/curated-projects.ts`, and `src/lib/projects.ts` (`FEATURED_PROJECT_ORDER`).
3. Rebuild the Ask Adrian knowledge payload and validate SEO / JSON-LD contracts:
   ```bash
   npm run knowledge:build
   npm run knowledge:validate
   npm run seo:validate
   ```
4. Run the full verification pipeline:
   ```bash
   npm run validate:assets
   npm run lint
   npm run typecheck
   npm run test
   npm run build
   npm run seo:report
   npm run test:e2e
   ```

## Updating the Public Master CV

The Hero section links directly to a static, privacy-sanitized CV at `public/documents/Adrian-Syah-Abidin-CV.pdf` (`/documents/Adrian-Syah-Abidin-CV.pdf`), served with non-immutable `Cache-Control` and `Content-Disposition: attachment` headers in `vercel.json`.

To publish a revised CV:
1. Validate the updated PDF for clean metadata, zero embedded JavaScript/attachments, selectable text, and zero private personal data (phone, residential address, DOB, national ID, signature).
2. Replace `public/documents/Adrian-Syah-Abidin-CV.pdf` using the exact same filename so existing hero links stay unchanged.
3. Run `npm run validate:assets`, `npm run test`, and `npm run test:e2e -- tests/e2e/cv-download.spec.ts` before deploying.

## Local Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Local Proxy & TLS Troubleshooting

- **Next.js Turbopack Google Fonts TLS:** Behind an outbound proxy or custom CA store on Windows, Turbopack's Rust HTTP client ignores `NODE_EXTRA_CA_CERTS`. Run builds with system TLS certificates enabled:
  ```powershell
  $env:NEXT_TURBOPACK_EXPERIMENTAL_USE_SYSTEM_TLS_CERTS='1'
  npm run build
  ```
- **Playwright Loopback Server (`ERR_CONNECTION_REFUSED`):** `playwright.config.ts` binds `next start` explicitly with `-H 127.0.0.1` and appends `127.0.0.1,localhost` to `NO_PROXY` / `no_proxy` so readiness probes do not traverse `http_proxy` / `https_proxy`.
- **GitHub API Rate Limit:** Set `GITHUB_TOKEN` locally or in server runtime environment variables (never `NEXT_PUBLIC_*`) to exceed the unauthenticated `60 req/hr` GitHub REST limit. Without it or on error, `/projects/` and `/api/projects.json` serve cached data or fall back cleanly to `src/data/github-repositories.json`.
- **Windows `gh` CLI Behind TLS Proxies:** Go's `crypto/x509` ignores `SSL_CERT_FILE` on Windows. Install the proxy's root CA into the Windows Trusted Root Certification Authorities store, or push the branch via `git` (which reads `GIT_SSL_CAINFO`) and open the PR via the GitHub web UI.
