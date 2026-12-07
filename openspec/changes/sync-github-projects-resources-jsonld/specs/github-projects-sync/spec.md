# GitHub Projects Sync, Resources SEO & Structured Data Specification

## Requirements

### Requirement: Live GitHub Sync, Revalidation, Reconcile & Fallback Resilience
`/projects/` SHALL display normalized public repositories from `github.com/Adrian463588` reconciled cleanly with curated entries in `src/data/project-overrides.ts` and `src/data/curated-projects.ts`, caching server fetches for 1 hour (`revalidate = 3600`, supporting `If-None-Match` ETag revalidation) and falling back safely to the verified local snapshot if the GitHub API fails or rate-limits.

#### Scenario: Live or cached GitHub repositories populate /projects without erasing curated metadata
- **WHEN** `getLiveProjectsCatalog()` fetches `GET /users/Adrian463588/repos?per_page=100&type=owner&sort=updated`
- **THEN** public non-excluded repositories are normalized with `name`, `description`, `language`, `topics`, `stars`, `forks`, `updatedAt`, `repositoryUrl`, `demoUrl`, `fork`, and `archived` metadata
- **AND** matching entries in `projectOverrides` retain curated titles, summaries, screenshots, releases, and editorial ranking
- **AND** curated entries without a public GitHub repository are preserved cleanly with non-empty attribution

#### Scenario: Newly discovered unbuilt live repository avoids broken detail routes and API outage degrades cleanly
- **WHEN** the live GitHub response includes a new repository slug not present in static `generateStaticParams()`
- **THEN** `getProjectActions()` omits `detailUrl` (`hasDetailPage: false`) and routes cards directly to `repositoryUrl`
- **AND WHEN** the GitHub API returns an HTTP error (`403`, `429`, `5xx`) or network failure
- **THEN** `/projects/` renders the fallback static snapshot (`status: "fallback"`) with a concise non-blocking notice and zero uncaught errors

### Requirement: SEO Enrichment Across Resources Mapped to Active Repositories
Published `/resources/` guides SHALL cover active project clusters including offline-first Android local AI/RAG, Rust + Tauri + KMP offline workstations, QA automation, PPG biosignal wearables, coffee science, and perfumery formulation, with unique titles, meta descriptions (`50..170` chars), canonical URLs, primary sources, natural copy, and gated draft exclusion.

#### Scenario: Enriched resources pass SEO catalog validation and link cleanly with projects
- **WHEN** `validateSeoCatalog` and `seo:audit` validate `SEO_RESOURCES` against reconciled `projects`
- **THEN** all `10` published resources reference valid clusters, existing project slugs, `https://` primary sources, and `>= 200` words
- **AND** the `2` `review`/`draft` resources remain excluded from `getPublishedResources()`, `sitemap.xml`, and `/api/resources.json`

### Requirement: Server-Rendered JSON-LD @graph & Read-Only Normalized JSON Endpoints
Every page (`/`, `/projects/`, `/projects/[slug]/`, `/resources/`, `/resources/[slug]/`) SHALL embed XSS-safe `<script type="application/ld+json">` containing valid `schema.org` `@graph` nodes linked via stable `@id` identifiers (`#person`, `#website`), AND `/api/projects.json` + `/api/resources.json` SHALL expose read-only public JSON matching the normalized page models without secrets.

#### Scenario: JSON-LD and JSON endpoints match visual models safely
- **WHEN** a client requests `/projects/`, `/projects/<slug>/`, `/resources/`, `/resources/<slug>/`, `/api/projects.json/`, or `/api/resources.json/`
- **THEN** server HTML contains valid parseable JSON-LD (`ItemList` of `SoftwareSourceCode`/`CreativeWork` on `/projects/`, `WebApplication`/`TechArticle` with `datePublished`, `dateModified`, `mainEntityOfPage` on `/resources/<slug>/`, plus linked `#person` & `#website` nodes)
- **AND** `/api/projects.json/` returns HTTP `200 application/json` containing normalized public project records and sync metadata without exposing private tokens or raw filesystem paths
