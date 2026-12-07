# Architecture: Live GitHub Sync, Enriched SEO Resources & JSON-LD Graph

## 1. Repository-Driven Projects Catalog

`/projects/` reconciles live public repositories from `Adrian463588` at server render time while preserving offline resilience and curated editorial work:

- **Offline Snapshot (`npm run sync:github` -> `scripts/sync-github.mjs` -> `src/data/github-repositories.json`):** Paginated synchronization fetching public repository metadata (`stars`, `forks`, `language`, `topics`, `license`, `archived`, `createdAt`, `updatedAt`, `pushedAt`).
- **Curated Overrides & Enterprise Isolation (`src/data/project-overrides.ts`, `src/data/curated-projects.ts`):** Pins `FEATURED_PROJECT_ORDER` (`android-stress-detection`, `quran-plus`, `coffee-creator`, `adzan-plus`, `parfum-creator`), excludes self/stub repos (`adrian-portfolio`, `Adrian463588`, etc.), and isolates enterprise consulting items behind `publicDisclosureApproved`.
- **Live Incremental Sync (`src/lib/github-live.ts`):**
  - `GITHUB_CACHE_TTL_MS = 3_600_000` (1 hour) paired with `export const revalidate = 3600;` on `src/app/projects/page.tsx`.
  - Conditional requests using `ETag` / `If-None-Match` (`304 Not Modified` reuses cached normalized catalog without redundant payload churn).
  - Non-blocking fallback to `src/data/projects.ts` + `githubSyncMeta` when GitHub returns rate limits (`403`/`429`), errors, or timeouts.
  - Repositories added live after the last static build receive `hasDetailPage = false` (`getProjectActions` omits internal `detailUrl`) and route safely to external GitHub repository URLs instead of hitting unbuilt `/projects/[slug]/` paths (`dynamicParams = false`).
- **Subtle UI Status (`src/components/projects/ProjectExplorer.tsx`, `ProjectCard.tsx`):** Displays understated sync telemetry (`data-testid="catalog-sync-meta"`) indicating `Synced GitHub` vs `Snapshot fallback` and public repository count without heavy alert banners or cards.

## 2. Resources SEO Enrichment & Validation

- **Topic Clusters (`src/data/seo/topic-clusters.ts`):** Expanded to six verified domain clusters, updating `offline-first-android` to cover `quran-plus`, `chat-buddy`, `med-bot`, `english-prep-ai`, `adzan-plus`, `notif-plus`, `signal-booster`, and `remote-plus`, and introducing `local-first-workstations` (`market-plus`, `genomeplus`, `financeplus-indonesia`, `shield-plus`, `automate-plus`).
- **Guides & Glossary (`src/data/seo/resources.ts`, `src/data/seo/keyword-map.ts`):** Added three Humanizer-reviewed guides (`local-rag-on-device-android-architecture`, `rust-tauri-kmp-offline-workstation-architecture`, `offline-first-engineering-glossary`) while keeping pending `review`/`draft` entries (`adzan-plus-vs-al-azan-offline-prayer`, `parfum-creator-vs-perfumers-world-comparison`) gated out of routes, sitemaps, and feeds.
- **Validation (`scripts/seo-cli.mjs`, `src/lib/seo-resources.ts`):** Enforces `>= 200` words per published page, unique `seoTitle` (`<= 72` chars), `metaDescription` (`50–170` chars), `directAnswer` (`>= 40` chars), verified HTTPS `sources`, valid `relatedProjectSlugs` resolved via `slugifyRepoName` against `src/data/github-repositories.json`, and mandatory disclosures on first-party comparisons.

## 3. JSON-LD `@graph` & Normalized Public JSON Feeds

- **Structured Data (`src/lib/seo.ts`, `src/lib/seo-resources.ts`):**
  - Centralizes `serializeJsonLd` (`<` escaped to `\u003c`) across `/`, `/projects/`, `/projects/[slug]/`, `/resources/`, and `/resources/[slug]/`.
  - Attaches dereferenceable `#person` and `#website` identity nodes (`getSiteIdentityGraphNodes`), `ItemList` items on collection pages, `SoftwareSourceCode` / `CreativeWork` / `TechArticle` / `WebApplication` detail nodes, `mainEntityOfPage`, `datePublished`, and `dateModified`.
- **Read-Only Machine-Readable Endpoints (`src/lib/feeds.ts`, `src/app/api/projects.json/route.ts`, `src/app/api/resources.json/route.ts`):**
  - `GET /api/projects.json/` returns normalized public projects, sync metadata, and embedded `CollectionPage`/`ItemList` JSON-LD (`Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`).
  - `GET /api/resources.json/` exposes strictly `published && indexable` guides/tools and matching JSON-LD. Neither endpoint exposes tokens, unpublished drafts, or non-approved enterprise data.
