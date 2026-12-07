import { describe, expect, it } from "vitest";
import { projects, githubSyncMeta } from "@/data/projects";
import { FEATURED_PROJECT_ORDER, getFeaturedProjects, getProjectActions, getProjectBySlug } from "@/lib/projects";
import { buildProjectsCollectionJsonLd, buildProjectDetailJsonLd, ENTITY_IDS } from "@/lib/seo";
import { getPublishedResources, getResourceBySlug } from "@/lib/seo-resources";

describe("Characterization: baseline /projects & /resources contracts before sprint edits", () => {
  it("preserves pinned flagship & featured ordering, private boundaries, and detail actions", () => {
    expect(githubSyncMeta.username).toBe("Adrian463588");
    const featured = getFeaturedProjects(projects);
    expect(featured.slice(0, 5).map((p) => p.slug)).toEqual([...FEATURED_PROJECT_ORDER]);
    expect(projects.some((p) => p.projectOrigin === "professional")).toBe(false);

    const flagship = getProjectBySlug(projects, "android-stress-detection")!;
    expect(flagship).toBeDefined();
    expect(getProjectActions(flagship).detailUrl).toBe("/projects/android-stress-detection/");
  });

  it("preserves existing resource slugs and collection/detail JSON-LD root contracts", () => {
    const published = getPublishedResources();
    for (const expectedSlug of [
      "coffee-brew-ratio-extraction-calculator",
      "perfume-concentration-dilution-calculator",
      "automate-plus-vs-selenium-ide-katalon",
      "playwright-vs-cypress-cicd-tradeoffs",
      "beanconqueror-and-filtru-alternatives-android",
      "quran-plus-vs-quran-com-muslim-pro-tarteel",
      "ppg-watch-stress-detection-android-architecture",
    ]) {
      expect(getResourceBySlug(expectedSlug, published)).toBeDefined();
    }

    const col = buildProjectsCollectionJsonLd(projects);
    const graph = col["@graph"] as Array<Record<string, unknown>>;
    expect(graph[0]["@type"]).toBe("CollectionPage");
    expect(JSON.stringify(col)).toContain(ENTITY_IDS.person);

    const p = getProjectBySlug(projects, "quran-plus")!;
    const detail = buildProjectDetailJsonLd(p);
    expect((detail["@graph"] as Array<Record<string, unknown>>)[0]["@type"]).toBe("SoftwareSourceCode");
  });
});
