# Sprint Task Ledger: Projects Sync, Resources SEO & JSON Layer

## 1. Baseline Recovery & Characterization
- [x] Inspect `AGENTS.md`, `02_CONTINUE_PROJECT.md`, `03_SKILLS_AND_TOOLS.md`, `sync-github.mjs`, `src/lib/projects.ts`, `src/lib/seo.ts`, `src/lib/seo-resources.ts`, `src/app/projects/`, `src/app/resources/`, `src/data/`, `scripts/seo-cli.mjs`.
- [x] Diff live `https://api.github.com/users/Adrian463588/repos` against `src/data/github-repositories.json` (79 snapshot vs 84 live: 5 new repos + 19 updated pushes).
- [x] Establish green baseline checks (`eslint`, `tsc --noEmit`, `seo:validate`, `vitest`: 16 files / 84 tests).
- [x] Create isolated branch `feat/github-sync-seo-structured-data` leaving existing untracked prompt docs untouched.
- [x] Write & verify characterization tests for existing routes, SEO contracts, and GitHub sync invariants before feature edits.

## 2. Repository-Driven Projects Layer & Live GitHub Cache
- [x] Write RED TDD unit tests for `src/lib/github-live.ts` (pagination, ETag 304 reuse, 1h cache hit, API error/403 fallback, curated-no-repo flag, unbuilt live-repo action link guard) and extended `sync-github.mjs` (`forks`).
- [x] Sync `src/data/github-repositories.json` to current Dec 7, 2026 live state (`84` repos) via `npm run sync:github` and reconcile curated overrides in `src/data/project-overrides.ts` for new & updated repos (`market-plus`, `genomeplus`, `financeplus-indonesia`, `ShieldPlus`, `RemotePlus`, `android-stress-detection`, `QuranPlus`, `coffee-creator`, `ChatBuddy`, `NotifPlus`, etc.).
- [x] Implement `src/lib/github-live.ts`, upgrade `src/app/projects/page.tsx` (`export const revalidate = 3600`), add accessible non-blocking sync status notice to `ProjectExplorer`, and ensure safe link handling in `ProjectCard` / `getProjectActions`.

## 3. Resources SEO Enrichment & Humanizer Audit
- [x] Update `src/data/seo/topic-clusters.ts`, `src/data/seo/keyword-map.ts`, and `src/data/seo/resources.ts` to cover active Dec 2026 projects (`local-rag-on-device-android-architecture`, `rust-tauri-kmp-offline-workstation-architecture`, `offline-first-engineering-glossary`) + enrich existing entries.
- [x] Fix `scripts/seo-cli.mjs` snapshot path (`github-repositories.json`) and verify Humanizer (no AI-slop clichés, verified first-party evidence only).

## 4. Structured JSON-LD `@graph` & Read-Only JSON Endpoints
- [x] Write RED TDD tests verifying enriched `ItemList` + `#person`/`#website` `@graph` nodes, `datePublished`/`dateModified`/`mainEntityOfPage`, `<` escaping (`\u003c`), and `/api/projects.json` + `/api/resources.json` normalized payloads.
- [x] Update `src/lib/seo.ts`, `src/lib/seo-resources.ts`, `src/app/projects/`, `src/app/resources/`, and implement `src/app/api/projects.json/route.ts` & `src/app/api/resources.json/route.ts`.

## 5. Verification, Docs, Skills Lock & Delivery
- [x] Rebuild derived knowledge JSON (`npm run knowledge:build` + `npm run knowledge:validate`).
- [x] Write `docs/seo/SKILLS_LOCK.md` and `docs/seo/ARCHITECTURE_GITHUB_SYNC_JSONLD.md`; update `README.md` and `CHANGELOG.md`.
- [x] Run full regression gate (`lint`, `typecheck`, `test`, `build`, `validate:assets`, `seo:report`, Playwright + `axe-core` E2E across responsive viewports & reduced motion, `check:secrets`, `gitleaks`).
- [x] Capture visual evidence of `/projects/`, `/resources/`, and JSON-LD/JSON endpoints; prepare clean commit, branch push, PR merge, and live Vercel production verification.

## 6. Stabilization & Final Verification (`fix/stabilize-github-sync`)
- [x] Branch `fix/stabilize-github-sync` created cleanly from `main` (`355a88f`), preserving untracked `docs/Agentic-Development-Prompts/`.
- [x] Fix reduced-motion `.externalBubble` `transition-property: none` CSS bug in `src/components/avatar/InteractiveAvatar.module.css` and stabilize `tests/e2e/interactive-avatar.spec.ts` scroll-flip polling without weakening geometry assertions.
- [x] Enforce loopback `NO_PROXY` (`127.0.0.1`, `localhost`) inside `playwright.config.ts` and add `MAX_PAGES = 10` pagination ceiling in `src/lib/github-live.ts`.
- [x] Expand unit & E2E verification for Schema.org `@graph` node types, `/api/projects.json` (`76`), `/api/resources.json` (`10`), and HTTP `404` / feed / sitemap exclusion of gated drafts.
- [x] Document local TLS/proxy workarounds in `README.md`, `CHANGELOG.md`, and `docs/seo/SKILLS_LOCK.md`.
- [x] Run full pipeline (`knowledge:build`, `knowledge:validate`, `validate:assets`, `lint`, `typecheck`, `test`: 18 files / 89 tests, `next build`: 96/96 routes, `seo:validate`, `seo:report`: 89 pages / 1891 links, `interactive-avatar.spec.ts --repeat-each=10`: 10/10, full `playwright test --workers=1`: 74/74, `check:secrets`) with 0 failures.
- [x] Commit, push `fix/stabilize-github-sync` (`a9de01b`, `d8bce75`), merge cleanly into `main` (`4453775`), and verify live Vercel production deployment.

## 7. GitHub Repo Banners, Clean Projects UI & Resources Product SEO Showcase (`feat/project-banners-and-resources-seo`)
- [x] Fetch and convert 7 official GitHub repository banners (`market-plus`, `genomeplus`, `financeplus-indonesia`, `ShieldPlus`, `RemotePlus`, `PPTController`, `TabSign`) to `.webp` under `public/projects/` and wire into `src/data/project-overrides.ts` + wide-banner `object-contain` handling in `ProjectCard.tsx`.
- [x] Remove `Synced GitHub ...` / `Snapshot fallback ...` telemetry jargon from `ProjectExplorer.tsx` and `src/app/projects/page.tsx` while keeping silent ISR `revalidate = 3600`.
- [x] Reorder `TOPIC_CLUSTERS` so `local-first-workstations` and `offline-first-android` lead `/resources/`, add 5 flagship product SEO guides (`publishedCount: 15`, `gatedCount: 2`), add topic jump nav and landscape banner previews in `src/app/resources/page.tsx`, and wire banner JSON-LD `image` in `seo-resources.ts`.
- [x] Run full verification gate (`knowledge:build`, `knowledge:validate`, `validate:assets`: 58 assets, `lint`, `typecheck`, `test`: 18 files / 89 tests, `next build`: 101/101 routes, `seo:validate`, `seo:report`: 94 pages / 2019 links, `playwright test --workers=1`: 76/76, `check:secrets`), visually inspect screenshots (`private/evidence/sprint-14/`), commit, merge into `main`, and verify live production.
