import { SITE_CONFIG } from "@/config/site.config";
import type { LiveCatalogSyncMeta } from "@/lib/github-live";
import { getProjectActions } from "@/lib/projects";
import { absoluteAssetUrl, buildProjectsCollectionJsonLd, canonicalUrl } from "@/lib/seo";
import { buildResourcesHubJsonLd, getClusterById } from "@/lib/seo-resources";
import type { Project } from "@/types";
import type { SeoResourceEntry } from "@/types/seo";

export function buildProjectsJsonFeed(items: Project[], meta: LiveCatalogSyncMeta) {
  return {
    schema: "https://schema.org",
    feedVersion: "1.0",
    author: SITE_CONFIG.name,
    url: absoluteAssetUrl("/api/projects.json"),
    meta: {
      status: meta.status,
      source: meta.source,
      syncedAt: meta.syncedAt,
      totalPublicRepos: meta.totalPublicRepos,
    },
    count: items.length,
    projects: items.map((project) => {
      const actions = getProjectActions(project);
      return {
        id: project.id,
        slug: project.slug,
        title: project.title,
        subtitle: project.subtitle ?? null,
        summary: project.summary,
        category: project.category,
        secondaryCategories: project.secondaryCategories ?? [],
        technologies: project.technologies,
        language: project.language ?? null,
        stars: project.stars ?? 0,
        forks: project.forks ?? 0,
        archived: Boolean(project.archived),
        tier: project.tier,
        projectStatus: project.projectStatus,
        projectOrigin: project.projectOrigin,
        catalogSource: project.catalogSource ?? "github-snapshot",
        updatedAt: project.updatedAt,
        license: project.license ?? null,
        url: actions.detailUrl ? canonicalUrl(actions.detailUrl) : actions.repoUrl ?? canonicalUrl("/projects/"),
        repositoryUrl: actions.repoUrl ?? null,
        homepageUrl: actions.demoUrl ?? null,
        releaseUrl: actions.releaseUrl ?? null,
      };
    }),
    jsonLd: buildProjectsCollectionJsonLd(items),
  };
}

export function buildResourcesJsonFeed(entries: SeoResourceEntry[]) {
  const published = entries.filter((entry) => entry.status === "published" && entry.indexable === true);
  return {
    schema: "https://schema.org",
    feedVersion: "1.0",
    author: SITE_CONFIG.name,
    url: absoluteAssetUrl("/api/resources.json"),
    count: published.length,
    resources: published.map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      seoTitle: entry.seoTitle,
      description: entry.metaDescription,
      kind: entry.kind,
      status: entry.status,
      indexable: entry.indexable,
      clusterId: entry.clusterId,
      clusterName: getClusterById(entry.clusterId)?.name ?? entry.clusterId,
      reviewedAt: entry.reviewedAt,
      readingTimeMinutes: entry.readingTimeMinutes,
      url: canonicalUrl(`/resources/${entry.slug}/`),
      relatedProjectSlugs: entry.relatedProjectSlugs,
      relatedResourceSlugs: entry.relatedResourceSlugs,
      sources: entry.sources,
    })),
    jsonLd: buildResourcesHubJsonLd(published),
  };
}
