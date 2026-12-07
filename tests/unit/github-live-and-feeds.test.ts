import { describe, expect, it, vi } from "vitest";
import {
  buildHomeJsonLd,
  buildProjectsCollectionJsonLd,
  buildProjectDetailJsonLd,
  ENTITY_IDS,
  serializeJsonLd,
} from "@/lib/seo";
import {
  buildResourceDetailJsonLd,
  buildResourcesHubJsonLd,
  getPublishedResources,
  getResourceBySlug,
} from "@/lib/seo-resources";
import { certifications } from "@/data/certifications";
import { SEO_RESOURCES } from "@/data/seo/resources";
import { projects } from "@/data/projects";
import { getProjectActions } from "@/lib/projects";
import { createGitHubCatalogLoader } from "@/lib/github-live";
import { buildProjectsJsonFeed, buildResourcesJsonFeed } from "@/lib/feeds";

describe("live GitHub repo sync, ETag cache, fallback, JSON-LD @graph & normalized JSON feeds", () => {
  it("fetches live repos, reconciles with overrides, reuses 304 ETag cache, and falls back safely on error", async () => {
    let nowMs = 1_700_000_000_000;
    let callCount = 0;

    const mockFetch = vi.fn(async (_url: string | URL | Request, init?: RequestInit) => {
      callCount += 1;
      const reqHeaders = new Headers(init?.headers);
      if (callCount === 1) {
        return new Response(
          JSON.stringify([
            {
              id: 999001,
              name: "live-only-new-tool",
              full_name: "Adrian463588/live-only-new-tool",
              html_url: "https://github.com/Adrian463588/live-only-new-tool",
              description: "Live-only experiment without local build detail page",
              homepage: "https://example.org",
              language: "TypeScript",
              topics: ["testing"],
              private: false,
              fork: false,
              archived: false,
              license: { spdx_id: "MIT" },
              stargazers_count: 7,
              forks_count: 2,
              default_branch: "main",
              created_at: "2026-12-06T00:00:00Z",
              updated_at: "2026-12-07T10:00:00Z",
              pushed_at: "2026-12-07T10:00:00Z",
            },
            {
              id: 777,
              name: "QuranPlus",
              full_name: "Adrian463588/QuranPlus",
              html_url: "https://github.com/Adrian463588/QuranPlus",
              description: "Live description updated",
              homepage: "",
              language: "Kotlin",
              topics: ["kotlin", "rag"],
              private: false,
              fork: false,
              archived: false,
              license: { spdx_id: "GPL-3.0" },
              stargazers_count: 99,
              forks_count: 11,
              default_branch: "main",
              created_at: "2026-01-01T00:00:00Z",
              updated_at: "2026-12-07T11:00:00Z",
              pushed_at: "2026-12-07T11:00:00Z",
            },
          ]),
          {
            status: 200,
            headers: { ETag: '"gh-etag-v1"', "Content-Type": "application/json" },
          }
        );
      }

      if (callCount === 2) {
        expect(reqHeaders.get("If-None-Match")).toBe('"gh-etag-v1"');
        return new Response(null, { status: 304, headers: { ETag: '"gh-etag-v1"' } });
      }

      return new Response(JSON.stringify({ message: "rate limit exceeded" }), { status: 403 });
    });

    const loader = createGitHubCatalogLoader({
      username: "Adrian463588",
      ttlMs: 3_600_000,
      now: () => nowMs,
      fetchImpl: mockFetch,
      knownStaticSlugs: new Set(["quran-plus"]),
      fallbackProjects: projects,
    });

    const first = await loader.load();
    expect(first.meta.status).toBe("live");
    expect(first.meta.source).toBe("github-api");
    expect(first.meta.etag).toBe('"gh-etag-v1"');

    const quran = first.projects.find((p) => p.slug === "quran-plus")!;
    expect(quran.stars).toBe(99);
    expect(quran.forks).toBe(11);
    expect(getProjectActions(quran).detailUrl).toBe("/projects/quran-plus/");

    const liveOnly = first.projects.find((p) => p.slug === "live-only-new-tool")!;
    expect(liveOnly.hasDetailPage).toBe(false);
    expect(getProjectActions(liveOnly).detailUrl).toBeUndefined();
    expect(getProjectActions(liveOnly).repoUrl).toBe("https://github.com/Adrian463588/live-only-new-tool");

    // Within 1h TTL -> served from memory cache without extra fetch
    nowMs += 1_000_000;
    const cachedWithinTtl = await loader.load();
    expect(cachedWithinTtl.meta.status).toBe("cached");
    expect(callCount).toBe(1);

    // After TTL expires -> sends If-None-Match and reuses 304 cache
    nowMs += 4_000_000;
    const etagReused = await loader.load();
    expect(etagReused.meta.status).toBe("cached");
    expect(callCount).toBe(2);

    // Cold fallback when API returns 403
    const coldFailingLoader = createGitHubCatalogLoader({
      username: "Adrian463588",
      ttlMs: 3_600_000,
      now: () => nowMs,
      fetchImpl: vi.fn(async () => new Response(JSON.stringify({ message: "Forbidden" }), { status: 403 })),
      knownStaticSlugs: new Set(projects.map((p) => p.slug)),
      fallbackProjects: projects,
    });
    const fallbackRes = await coldFailingLoader.load();
    expect(fallbackRes.meta.status).toBe("fallback");
    expect(fallbackRes.meta.warning).toBeTruthy();
    expect(fallbackRes.projects.length).toBe(projects.length);
  });

  it("enriches JSON-LD @graph with ItemList, #person/#website nodes, mainEntityOfPage, and XSS-safe script escaping", () => {
    const assertIdentityNodes = (graph: Array<Record<string, unknown>>) => {
      const websiteNode = graph.find((n) => n["@id"] === ENTITY_IDS.website);
      const personNode = graph.find((n) => n["@id"] === ENTITY_IDS.person);
      expect(websiteNode?.["@type"]).toBe("WebSite");
      expect(personNode?.["@type"]).toBe("Person");
    };

    const homeLd = buildHomeJsonLd(projects, certifications);
    assertIdentityNodes(homeLd["@graph"] as Array<Record<string, unknown>>);

    const colLd = buildProjectsCollectionJsonLd(projects);
    const colGraph = colLd["@graph"] as Array<Record<string, unknown>>;
    assertIdentityNodes(colGraph);
    const colList = (colGraph[0].mainEntity as {
      "@type": string;
      numberOfItems: number;
      itemListElement: Array<{ position: number; item: Record<string, unknown> }>;
    });
    expect(colList["@type"]).toBe("ItemList");
    expect(colList.numberOfItems).toBe(projects.length);
    expect(colList.itemListElement.length).toBe(projects.length);
    expect(colList.itemListElement.every((el, idx) => el.position === idx + 1)).toBe(true);
    expect(JSON.stringify(colLd)).toContain('"@type":"SoftwareSourceCode"');

    const detailLd = buildProjectDetailJsonLd(projects[0]);
    const detailGraph = detailLd["@graph"] as Array<Record<string, unknown>>;
    assertIdentityNodes(detailGraph);
    const detailPrimary = detailGraph[0];
    expect(detailPrimary["@type"]).toBe("SoftwareSourceCode");
    expect(detailPrimary.codeRepository).toBeTruthy();
    expect(detailPrimary.programmingLanguage).toBeTruthy();
    expect(detailPrimary.author).toEqual({ "@id": ENTITY_IDS.person });
    expect(detailPrimary.dateModified).toBeTruthy();
    expect(detailPrimary.mainEntityOfPage).toEqual({
      "@type": "WebPage",
      "@id": `https://adriansyahabidin.vercel.app/projects/${projects[0].slug}/`,
    });

    const resHubLd = buildResourcesHubJsonLd();
    const resHubGraph = resHubLd["@graph"] as Array<Record<string, unknown>>;
    assertIdentityNodes(resHubGraph);
    const resList = (resHubGraph[0].mainEntity as {
      "@type": string;
      numberOfItems: number;
      itemListElement: Array<{ position: number }>;
    });
    expect(resList["@type"]).toBe("ItemList");
    expect(resList.numberOfItems).toBe(resList.itemListElement.length);
    expect(resList.itemListElement.every((el, idx) => el.position === idx + 1)).toBe(true);

    for (const slug of [
      "coffee-brew-ratio-extraction-calculator",
      "local-rag-on-device-android-architecture",
    ]) {
      const entry = getResourceBySlug(slug)!;
      const resDetail = buildResourceDetailJsonLd(entry);
      const resGraph = resDetail["@graph"] as Array<Record<string, unknown>>;
      assertIdentityNodes(resGraph);
      const primary = resGraph[0];
      expect(primary["@type"]).toBe(entry.kind === "tool" ? "WebApplication" : "TechArticle");
      expect(primary.headline).toBe(entry.title);
      expect(primary.datePublished).toBeTruthy();
      expect(primary.dateModified).toBeTruthy();
      expect(primary.author).toEqual({ "@id": ENTITY_IDS.person });
      expect(primary.publisher).toEqual({ "@id": ENTITY_IDS.person });
      expect(primary.mainEntityOfPage).toEqual({
        "@type": "WebPage",
        "@id": `https://adriansyahabidin.vercel.app/resources/${slug}/`,
      });
      if (entry.faq.length > 0) {
        expect(resGraph.some((node) => node["@type"] === "FAQPage")).toBe(true);
      }
    }

    const escaped = serializeJsonLd({ danger: "</script><script>alert(1)</script>" });
    expect(escaped).not.toContain("</script>");
    expect(escaped).toContain("\\u003c/script>");
  });

  it("builds normalized public JSON feeds excluding secrets and draft resources", () => {
    const projectsFeed = buildProjectsJsonFeed(projects, {
      status: "fallback",
      source: "snapshot",
      syncedAt: "2026-12-07T00:00:00Z",
      totalPublicRepos: 84,
    });
    expect(projectsFeed.count).toBe(projects.length);
    expect(projectsFeed.projects[0].url).toContain("https://adriansyahabidin.vercel.app/projects/");
    expect(JSON.stringify(projectsFeed)).not.toMatch(/GITHUB_TOKEN|gsk_|AIzaSy/i);

    const published = getPublishedResources();
    const publishedSlugs = published.map((r) => r.slug);
    for (const gatedSlug of [
      "adzan-plus-vs-al-azan-offline-prayer",
      "parfum-creator-vs-perfumers-world-comparison",
    ]) {
      expect(publishedSlugs).not.toContain(gatedSlug);
    }

    // Even when passed unfiltered catalog entries, feed builder enforces published + indexable filter
    const resourcesFeed = buildResourcesJsonFeed(SEO_RESOURCES);
    expect(resourcesFeed.count).toBe(published.length);
    expect(resourcesFeed.resources.every((r) => r.status === "published" && r.indexable)).toBe(true);
    const feedSlugs = resourcesFeed.resources.map((r) => r.slug);
    expect(feedSlugs).not.toContain("adzan-plus-vs-al-azan-offline-prayer");
    expect(feedSlugs).not.toContain("parfum-creator-vs-perfumers-world-comparison");
  });
});
