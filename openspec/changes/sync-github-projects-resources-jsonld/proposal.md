# Sync GitHub Projects, Enrich Resources SEO & Add JSON Structured-Data Layer

## Why

As of **2026-12-07**, the local GitHub snapshot (`src/data/github-repositories.json`) dates back to `2026-11-25` (`79` repositories -> `71` displayed projects after curated exclusions), whereas `github.com/Adrian463588` has **84 public repositories**, including **5 newly pushed repositories** (`market-plus`, `genomeplus`, `financeplus-indonesia`, `ShieldPlus`, `RemotePlus`) and **17 active project repositories updated between Nov 26 and Dec 7, 2026** (`android-stress-detection`, `coffee-creator`, `QuranPlus`, `ChatBuddy`, `NotifPlus`, `ParfumCreator`, `AutomatePlus`, `AdzanPlus`, `MedBot`, `SignalBooster`, `EnglishPrepAI`, `ScreenSharingWindowsInput`, `PPTController`, `DemoEvershopCypress`, `auu-ahh-cafe-menu`, `TechnoLoyaltyProgram`, `ZNLKostPutri`).

Simultaneously, `/resources/` only covers 5 topic clusters without dedicated architecture guides for local RAG / on-device Android AI, Rust + Tauri + KMP offline workstations, or an offline-first engineering glossary spanning recent Dec 2026 repositories, and `/projects/` structured JSON-LD lacks an embedded `ItemList` of projects and dereferenceable `#person` / `#website` entity graph nodes plus machine-readable read-only JSON feeds.

## What Changes

1. **Repository-Driven `/projects` & Resilient Live GitHub Layer:**
   - Synchronize `src/data/github-repositories.json` (`79 -> 84` public repos) and add `forks` metadata cleanly in `scripts/sync-github.mjs`, `GitHubRepoSnapshot`, and `Project`.
   - Add server-side live GitHub fetcher + 1-hour TTL cache + `ETag` (`If-None-Match`) revalidation + fallback loader in `src/lib/github-live.ts` used by `/projects/page.tsx` (`export const revalidate = 3600`).
   - Preserve ALL curated overrides (`src/data/project-overrides.ts`), reconcile verified metadata & releases for the 5 newly published Dec 2026 repositories, support curated-no-repo markers safely, prevent broken `/projects/[slug]/` links for dynamically discovered unbuilt GitHub repos (`hasDetailPage === false` links to `repoUrl`), and render an accessible non-blocking status indicator in `ProjectExplorer` when running from fallback/snapshot cache.
2. **SEO Enrichment on `/resources` & Bidirectional Linking:**
   - Add cluster `local-first-workstations` (`Rust, Tauri & Local-First Workstations`) and map active Dec 2026 repositories (`chat-buddy`, `med-bot`, `english-prep-ai`, `remote-plus`, `market-plus`, `genomeplus`, `financeplus-indonesia`, `shield-plus`) in `src/data/seo/topic-clusters.ts`.
   - Enrich existing resources (`reviewedAt: 2026-12-07`, cross-links) and add 3 grounded, Humanizer-reviewed guides (`local-rag-on-device-android-architecture`, `rust-tauri-kmp-offline-workstation-architecture`, `offline-first-engineering-glossary`) plus matching `KEYWORD_MAP` entries (`7 -> 10` published resources while keeping 2 review/draft entries strictly gated at `404`).
3. **JSON-LD `@graph` Enrichment & Read-Only JSON Endpoints:**
   - Enrich `buildProjectsCollectionJsonLd`, `buildProjectDetailJsonLd`, `buildResourcesHubJsonLd`, and `buildResourceDetailJsonLd` with complete `ItemList` / `SoftwareSourceCode` / `TechArticle` / `WebApplication` / `BreadcrumbList` / `#person` / `#website` `@graph` nodes, `datePublished`/`dateModified`, `mainEntityOfPage`, and `<` -> `\u003c` XSS-safe serialization (`serializeJsonLd`).
   - Add read-only normalized JSON route handlers `/api/projects.json` (`src/app/api/projects.json/route.ts`) and `/api/resources.json` (`src/app/api/resources.json/route.ts`) reusing the exact server-side normalized project and resource loaders with `s-maxage=3600` caching and zero secrets or internal fields.
4. **Documentation, Skills Ledger & Verification:**
   - Fix `scripts/seo-cli.mjs` snapshot filename reference (`github-repositories.json`), sync `knowledge/adrian-knowledge.json` (`npm run knowledge:build`) safely, document behavior in `README.md` and `docs/seo/ARCHITECTURE_GITHUB_SYNC_JSONLD.md`, and record activated tools in `docs/seo/SKILLS_LOCK.md`.

## Impact

- Preserves existing visual design system (`Obsidian & Arctic`), hero CV CTA, Three.js canvas, GSAP/Lenis motion, Ask Adrian AI chatbot, and all existing project/resource URLs.
- Zero runtime secrets in client bundles or public JSON payloads (`GITHUB_TOKEN` remains strictly optional server-side).
