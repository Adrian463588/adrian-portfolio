import { curatedPrivateProjects } from "@/data/curated-projects";
import { projectOverrides } from "@/data/project-overrides";
import { projects as snapshotProjects, githubSyncMeta } from "@/data/projects";
import {
  getApprovedEnterpriseProjects,
  mergeGitHubAndOverrides,
  sortProjectsEditorial,
} from "@/lib/projects";
import type { GitHubRepoSnapshot, Project } from "@/types";

export const GITHUB_CACHE_TTL_MS = 3_600_000;

export interface LiveCatalogSyncMeta {
  status: "live" | "cached" | "fallback";
  source: "github-api" | "snapshot";
  syncedAt: string;
  totalPublicRepos: number;
  etag?: string;
  warning?: string;
}

export interface LiveCatalogResult {
  projects: Project[];
  meta: LiveCatalogSyncMeta;
}

interface GitHubRestRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description?: string | null;
  homepage?: string | null;
  language?: string | null;
  topics?: unknown;
  private?: boolean;
  fork?: boolean;
  archived?: boolean;
  license?: { spdx_id?: string | null } | null;
  stargazers_count?: number;
  forks_count?: number;
  default_branch?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  pushed_at?: string | null;
}

export function mapGitHubApiRepo(repo: GitHubRestRepo): GitHubRepoSnapshot {
  return {
    id: Number(repo.id),
    name: String(repo.name),
    fullName: String(repo.full_name),
    htmlUrl: String(repo.html_url),
    description: repo.description || "",
    homepage: repo.homepage || "",
    language: repo.language || null,
    topics: Array.isArray(repo.topics)
      ? repo.topics.filter((t): t is string => typeof t === "string")
      : [],
    fork: Boolean(repo.fork),
    archived: Boolean(repo.archived),
    license: repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION" ? repo.license.spdx_id : null,
    stars: Number(repo.stargazers_count || 0),
    forks: Number(repo.forks_count || 0),
    defaultBranch: repo.default_branch || "main",
    createdAt: repo.created_at || "",
    updatedAt: repo.updated_at || "",
    pushedAt: repo.pushed_at || "",
  };
}

export interface GitHubCatalogLoaderOptions {
  username?: string;
  ttlMs?: number;
  token?: string;
  fetchImpl?: (input: string | URL | Request, init?: RequestInit) => Promise<Response>;
  now?: () => number;
  knownStaticSlugs?: Set<string>;
  fallbackProjects?: Project[];
  fallbackSyncedAt?: string;
  fallbackRepoCount?: number;
}

function reconcileCatalog(
  liveRepos: GitHubRepoSnapshot[],
  knownStaticSlugs: Set<string>,
  fallbackProjects: Project[]
): Project[] {
  const mergedGitHub = mergeGitHubAndOverrides(liveRepos, projectOverrides).map((project) => ({
    ...project,
    hasDetailPage: knownStaticSlugs.has(project.slug),
    catalogSource: "github-live" as const,
  }));

  const liveSlugs = new Set(mergedGitHub.map((p) => p.slug));
  const preservedCurated = [
    ...getApprovedEnterpriseProjects(curatedPrivateProjects),
    ...fallbackProjects.filter((item) => !liveSlugs.has(item.slug) && item.catalogSource === "curated"),
  ]
    .filter((item) => !liveSlugs.has(item.slug))
    .map((item) => ({
      ...item,
      hasDetailPage: knownStaticSlugs.has(item.slug),
      catalogSource: "curated" as const,
    }));

  return sortProjectsEditorial([...mergedGitHub, ...preservedCurated]);
}

export function createGitHubCatalogLoader(options: GitHubCatalogLoaderOptions = {}) {
  const username = options.username ?? githubSyncMeta.username ?? "Adrian463588";
  const ttlMs = options.ttlMs ?? GITHUB_CACHE_TTL_MS;
  const now = options.now ?? (() => Date.now());
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  const knownStaticSlugs =
    options.knownStaticSlugs ?? new Set(snapshotProjects.map((project) => project.slug));
  const fallbackProjects = options.fallbackProjects ?? snapshotProjects;
  const fallbackSyncedAt = options.fallbackSyncedAt ?? githubSyncMeta.syncedAt;
  const fallbackRepoCount = options.fallbackRepoCount ?? githubSyncMeta.totalPublicRepos;

  let cachedResult: LiveCatalogResult | null = null;
  let cachedAtMs = 0;
  let cachedEtag: string | undefined;

  return {
    reset() {
      cachedResult = null;
      cachedAtMs = 0;
      cachedEtag = undefined;
    },

    async load(): Promise<LiveCatalogResult> {
      const currentMs = now();
      if (cachedResult && currentMs - cachedAtMs < ttlMs) {
        return {
          projects: cachedResult.projects,
          meta: { ...cachedResult.meta, status: "cached" },
        };
      }

      const token = options.token ?? process.env.GITHUB_TOKEN ?? "";
      const baseHeaders: Record<string, string> = {
        Accept: "application/vnd.github+json",
        "User-Agent": "adrian-portfolio-live-sync",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };

      try {
        const allRepos: GitHubRepoSnapshot[] = [];
        let page = 1;
        const perPage = 100;
        const MAX_PAGES = 10;
        let nextEtag = cachedEtag;

        while (true) {
          const url = `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=${perPage}&page=${page}&type=owner&sort=updated`;
          const headers = {
            ...baseHeaders,
            ...(page === 1 && cachedEtag ? { "If-None-Match": cachedEtag } : {}),
          };

          const response = await fetchImpl(url, {
            headers,
            signal: AbortSignal.timeout(4500),
          });

          if (page === 1 && response.status === 304 && cachedResult) {
            cachedAtMs = currentMs;
            const syncedAt = new Date(currentMs).toISOString();
            cachedResult = {
              projects: cachedResult.projects,
              meta: {
                ...cachedResult.meta,
                status: "cached",
                syncedAt,
                etag: response.headers.get("etag") ?? cachedEtag,
              },
            };
            return cachedResult;
          }

          if (!response.ok) {
            throw new Error(`GitHub API HTTP ${response.status}`);
          }

          if (page === 1) {
            nextEtag = response.headers.get("etag") ?? undefined;
          }

          const batch = (await response.json()) as unknown;
          if (!Array.isArray(batch)) {
            throw new Error("GitHub API returned non-array repository list");
          }

          const publicBatch = (batch as GitHubRestRepo[]).filter(
            (repo) => repo && repo.private !== true && typeof repo.name === "string"
          );
          allRepos.push(...publicBatch.map(mapGitHubApiRepo));

          if (batch.length < perPage || page >= MAX_PAGES) {
            break;
          }
          page += 1;
        }

        const reconciled = reconcileCatalog(allRepos, knownStaticSlugs, fallbackProjects);
        const syncedAt = new Date(currentMs).toISOString();
        cachedAtMs = currentMs;
        cachedEtag = nextEtag;
        cachedResult = {
          projects: reconciled,
          meta: {
            status: "live",
            source: "github-api",
            syncedAt,
            totalPublicRepos: allRepos.length,
            ...(nextEtag ? { etag: nextEtag } : {}),
          },
        };
        return cachedResult;
      } catch {
        if (cachedResult) {
          return {
            projects: cachedResult.projects,
            meta: {
              ...cachedResult.meta,
              status: "cached",
              warning: "Showing recently cached GitHub repository data while live refresh is unavailable.",
            },
          };
        }

        return {
          projects: fallbackProjects,
          meta: {
            status: "fallback",
            source: "snapshot",
            syncedAt: fallbackSyncedAt,
            totalPublicRepos: fallbackRepoCount,
            warning: "Showing verified portfolio snapshot while live GitHub sync is temporarily unavailable.",
          },
        };
      }
    },
  };
}

const defaultLoader = createGitHubCatalogLoader();

export async function getLiveProjectsCatalog(): Promise<LiveCatalogResult> {
  return defaultLoader.load();
}
