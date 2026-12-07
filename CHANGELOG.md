# Changelog

All notable changes to `adrian-portfolio` are documented in this file.

## [2026-12-07] — Official GitHub Repo Banners, Clean `/projects/` UI & Enriched `/resources/` Showcase

### Added
- **Official Repository Banners (`public/projects/*.webp`, `src/data/project-overrides.ts`):** Added optimized WebP banners converted directly from first-party GitHub README assets for `Market Plus` (`1280x640`), `GenomePlus` (`1280x640`), `FinancePlus Indonesia` (`1280x714`), `ShieldPlus` (`1376x768`), `RemotePlus` (`1376x768`), `PPTController` (`1376x768`), and `TabSign` (`1376x768`).
- **Flagship Product SEO Guides (`src/data/seo/resources.ts`, `src/data/seo/keyword-map.ts`):** Added five search-optimized product pages (`market-plus-offline-multi-asset-research-workstation`, `genomeplus-offline-windows-bioinformatics-workbench`, `shield-plus-local-first-windows-security-companion`, `financeplus-indonesia-offline-double-entry-accounting`, `remote-plus-offline-android-ir-remote-tuya-lan-hub`), bringing total published resources from `10` to `15`.
- **Resources Hub Navigation & Previews (`src/app/resources/page.tsx`, `src/lib/seo-resources.ts`):** Promoted `local-first-workstations` and `offline-first-android` to the top of `/resources/`, added accessible topic jump links, rendered landscape repository banners cleanly on resource cards, and wired project banners into `TechArticle` JSON-LD `image` properties.

### Removed / Changed
- **Clean Projects Count Bar (`src/components/projects/ProjectExplorer.tsx`, `src/app/projects/page.tsx`, `ProjectCard.tsx`):** Removed the visible `Synced GitHub ...` / `Snapshot fallback ...` status text while keeping silent server-side ISR `revalidate = 3600` GitHub synchronization and `/api/projects.json`, and updated `ProjectCard` to render wide landscape banners with `object-contain` without edge cropping.

---

## [2026-12-07] — Portfolio Projects Synchronization, Resources SEO Enrichment & JSON-LD Layer

### Added
- **Live GitHub Catalog Loader (`src/lib/github-live.ts`):** Added 1-hour TTL caching, conditional `ETag` / `If-None-Match` (`304`) reuse, reconciliation preserving curated overrides and flagship ordering, `hasDetailPage` gating for post-build repositories, and snapshot fallback.
- **Public Read-Only JSON Endpoints (`src/lib/feeds.ts`, `src/app/api/projects.json/route.ts`, `src/app/api/resources.json/route.ts`):** Exposed normalized machine-readable feeds for public projects and published engineering resources with edge cache headers (`s-maxage=3600, stale-while-revalidate=86400`).
- **SEO Topic Cluster, Guides & Glossary (`src/data/seo/topic-clusters.ts`, `src/data/seo/resources.ts`, `src/data/seo/keyword-map.ts`):** Added `local-first-workstations` cluster and three grounded guides (`local-rag-on-device-android-architecture`, `rust-tauri-kmp-offline-workstation-architecture`, `offline-first-engineering-glossary`) aligned with `market-plus`, `genomeplus`, `financeplus-indonesia`, `ShieldPlus`, `RemotePlus`, `ChatBuddy`, `NotifPlus`, `QuranPlus`, `MedBot`, and `EnglishPrepAI`.
- **Automated Tests & Documentation:** Added unit tests (`tests/unit/characterization-projects-resources.test.ts`, `tests/unit/github-live-and-feeds.test.ts`), Playwright E2E + `axe-core` suite (`tests/e2e/github-sync-and-feeds.spec.ts`), `docs/seo/SKILLS_LOCK.md`, and `docs/seo/ARCHITECTURE_GITHUB_SYNC_JSONLD.md`.

### Changed
- **GitHub Snapshot (`src/data/github-repositories.json`, `scripts/sync-github.mjs`, `src/data/project-overrides.ts`):** Synchronized snapshot from `79` to `84` public repositories (`76` visible catalog entries after curated exclusions), added `forks` count capture, and documented verified metadata for `market-plus` (`v2.5.0`), `genomeplus` (`v0.2.1`), `financeplus-indonesia` (`v0.3.0`), `ShieldPlus` (`v0.1.0-alpha.7`), `RemotePlus` (`v0.7.0`), and updated repositories (`NotifPlus`, `QuranPlus`, `ChatBuddy`).
- **Projects Directory & Cards (`src/app/projects/page.tsx`, `src/components/projects/ProjectExplorer.tsx`, `ProjectCard.tsx`):** Enabled ISR (`revalidate = 3600`), added understated sync status metadata, and routed live-only unbuilt repos safely to external GitHub repository URLs.
- **JSON-LD `@graph` & XSS Escaping (`src/lib/seo.ts`, `src/lib/seo-resources.ts`, App Router pages):** Centralized `serializeJsonLd` (`<` -> `\u003c`), added `ItemList` on collections, `datePublished` / `dateModified` / `mainEntityOfPage` on articles/tools, and linked `#person` / `#website` identity nodes.
- **Derived Knowledge Base (`knowledge/adrian-knowledge.json`):** Rebuilt canonical Ask Adrian dataset to reflect `76` cataloged projects with zero PII leaks.

### Fixed
- **SEO CLI Validator (`scripts/seo-cli.mjs`):** Pointed `loadKnownProjectSlugs` to `src/data/github-repositories.json` (`repositories` + `slugifyRepoName`) instead of the nonexistent `src/data/github-snapshot.json`.
- **Interactive Avatar Reduced-Motion Transition (`src/components/avatar/InteractiveAvatar.module.css`, `tests/e2e/interactive-avatar.spec.ts`):** Added `transition-property: none` to `.externalBubble` so `top`/`left` coordinate updates do not trigger `0.01ms` CSS transitions under `prefers-reduced-motion: reduce`, and stabilized scroll-flip verification with `expect.poll` without relaxing any geometry assertions.
- **Playwright Loopback Proxy Handling (`playwright.config.ts`):** Automatically appended `127.0.0.1` and `localhost` to `NO_PROXY` / `no_proxy` alongside `-H 127.0.0.1` to prevent `webServer` checks from hitting external `http_proxy` variables.
- **GitHub Sync Pagination Guard (`src/lib/github-live.ts`) & Troubleshooting Docs (`README.md`, `docs/seo/SKILLS_LOCK.md`):** Added `MAX_PAGES = 10` pagination ceiling on GitHub REST fetches and documented Windows TLS/proxy workarounds for Next.js Turbopack, Playwright, and `gh` CLI.
- **Structured Data & Feed Verification (`tests/unit/github-live-and-feeds.test.ts`, `tests/e2e/github-sync-and-feeds.spec.ts`):** Added unit and E2E assertions covering full `@graph` node contracts (`Person`, `WebSite`, `ItemList`, `SoftwareSourceCode`, `TechArticle`/`WebApplication`, `FAQPage`), public JSON feed schemas, and HTTP `404` enforcement on gated drafts.
