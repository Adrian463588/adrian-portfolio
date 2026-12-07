import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const axeSource = fs.readFileSync(
  path.resolve(process.cwd(), "node_modules/axe-core/axe.min.js"),
  "utf8"
);

test.describe("GitHub live sync, enriched SEO resources, JSON-LD @graph & normalized feeds", () => {
  test("renders updated Dec 2026 repositories, official GitHub banners, clean count UI without sync jargon, and view switching on /projects/", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/projects/", { waitUntil: "networkidle" });
    await expect(page.getByTestId("catalog-sync-meta")).toHaveCount(0);
    await expect(page.locator("body")).not.toContainText("Synced GitHub");
    await expect(page.locator("body")).not.toContainText("Snapshot fallback");
    await expect(page.getByRole("link", { name: "Market Plus", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "GenomePlus", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "FinancePlus Indonesia", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "ShieldPlus", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "RemotePlus", exact: true })).toBeVisible();

    for (const bannerSrc of [
      "/projects/market-plus-banner.webp",
      "/projects/genomeplus-banner.webp",
      "/projects/financeplus-indonesia-banner.webp",
      "/projects/shield-plus-banner.webp",
      "/projects/remote-plus-banner.webp",
    ]) {
      const img = page.locator(`img[src$="${bannerSrc}"]`);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }

    await page.getByRole("button", { name: /Index/i }).click();
    await expect(page.getByRole("link", { name: "Open case study for Market Plus" })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("renders enriched flagship product clusters, guides, banners, and bidirectional links on /resources/", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/resources/", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("heading", { name: /Local-First Workstations & Open-Source Software/i })
    ).toBeVisible();
    for (const guidePattern of [
      /Market Plus: Offline Multi-Asset Market Intelligence & Backtesting Workstation/i,
      /GenomePlus: Offline Windows Bioinformatics & Quantitative Breeding Workbench/i,
      /ShieldPlus: Open-Source Local-First Windows Endpoint Security Companion/i,
      /FinancePlus Indonesia: Offline Double-Entry Accounting for Windows & Android/i,
      /RemotePlus: Offline Android Universal IR Remote, Tuya LAN Hub & Local AI/i,
      /Local RAG & On-Device AI Architecture for Android/i,
      /Shared Rust Cores for Tauri v2, Iced & Kotlin Multiplatform/i,
      /Offline-First Engineering Glossary/i,
    ]) {
      await expect(page.getByRole("link", { name: guidePattern })).toBeVisible();
    }

    for (const bannerSrc of [
      "/projects/market-plus-banner.webp",
      "/projects/genomeplus-banner.webp",
      "/projects/shield-plus-banner.webp",
      "/projects/financeplus-indonesia-banner.webp",
      "/projects/remote-plus-banner.webp",
    ]) {
      const img = page.locator(`img[src$="${bannerSrc}"]`).first();
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }

    await page.goto("/resources/local-rag-on-device-android-architecture/", {
      waitUntil: "networkidle",
    });
    await expect(page.getByRole("link", { name: /ChatBuddy/i }).first()).toBeVisible();

    await page.goto("/projects/market-plus/", { waitUntil: "networkidle" });
    await expect(
      page.getByRole("link", {
        name: /Market Plus: Offline Multi-Asset Market Intelligence & Backtesting Workstation/i,
      })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("emits parseable JSON-LD @graph across core routes and valid public JSON feeds", async ({
    page,
    request,
  }) => {
    for (const route of [
      "/",
      "/projects/",
      "/projects/market-plus/",
      "/resources/",
      "/resources/local-rag-on-device-android-architecture/",
    ]) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const rawLd = await page.locator('script[type="application/ld+json"]').first().textContent();
      expect(rawLd, `Missing JSON-LD on ${route}`).toBeTruthy();
      expect(rawLd).not.toContain("</script>");
      const parsed = JSON.parse(rawLd!);
      expect(Array.isArray(parsed["@graph"])).toBe(true);
      const serialized = JSON.stringify(parsed);
      expect(serialized).toContain("https://adriansyahabidin.vercel.app/#person");
      expect(serialized).toContain("https://adriansyahabidin.vercel.app/#website");
      if (route === "/projects/" || route === "/resources/") {
        expect(serialized).toContain('"@type":"ItemList"');
      }
      if (route === "/resources/local-rag-on-device-android-architecture/") {
        const primary = parsed["@graph"][0];
        expect(primary.datePublished).toBeTruthy();
        expect(primary.dateModified).toBeTruthy();
        expect(primary.mainEntityOfPage).toEqual({
          "@type": "WebPage",
          "@id":
            "https://adriansyahabidin.vercel.app/resources/local-rag-on-device-android-architecture/",
        });
      }
    }

    const projectsFeedRes = await request.get("/api/projects.json");
    expect(projectsFeedRes.status()).toBe(200);
    expect(projectsFeedRes.headers()["content-type"]).toContain("application/json");
    const projectsFeed = await projectsFeedRes.json();
    expect(projectsFeed.url).toBe("https://adriansyahabidin.vercel.app/api/projects.json");
    expect(projectsFeed.count).toBeGreaterThanOrEqual(76);
    expect(JSON.stringify(projectsFeed)).not.toMatch(/GITHUB_TOKEN|gsk_|AIzaSy/i);

    const resourcesFeedRes = await request.get("/api/resources.json");
    expect(resourcesFeedRes.status()).toBe(200);
    expect(resourcesFeedRes.headers()["content-type"]).toContain("application/json");
    const resourcesFeed = await resourcesFeedRes.json();
    expect(resourcesFeed.url).toBe("https://adriansyahabidin.vercel.app/api/resources.json");
    expect(resourcesFeed.count).toBe(15);
    expect(
      resourcesFeed.resources.every(
        (r: { status: string; indexable: boolean }) =>
          r.status === "published" && r.indexable === true
      )
    ).toBe(true);

    const sitemapXml = await (await request.get("/sitemap.xml")).text();
    for (const gatedSlug of [
      "adzan-plus-vs-al-azan-offline-prayer",
      "parfum-creator-vs-perfumers-world-comparison",
    ]) {
      expect(resourcesFeed.resources.some((r: { slug: string }) => r.slug === gatedSlug)).toBe(
        false
      );
      expect(sitemapXml).not.toContain(gatedSlug);
      const gatedRes = await request.get(`/resources/${gatedSlug}/`);
      expect(gatedRes.status()).toBe(404);
    }
  });

  for (const width of [320, 768, 1440]) {
    test(`responsive layout has zero horizontal overflow on updated /projects/ and new resource guide at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 850 });
      for (const route of [
        "/projects/",
        "/resources/",
        "/resources/local-rag-on-device-android-architecture/",
      ]) {
        await page.goto(route, { waitUntil: "networkidle" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth
        );
        expect(overflow, `Overflow on ${route} at ${width}px`).toBe(false);
      }
    });
  }

  for (const route of [
    "/resources/market-plus-offline-multi-asset-research-workstation/",
    "/resources/genomeplus-offline-windows-bioinformatics-workbench/",
    "/resources/local-rag-on-device-android-architecture/",
    "/resources/rust-tauri-kmp-offline-workstation-architecture/",
    "/resources/offline-first-engineering-glossary/",
  ]) {
    test(`axe-core WCAG 2.2 AA audit passes on new guide ${route}`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      await page.addScriptTag({ content: axeSource });
      const results = await page.evaluate(
        async () =>
          await (
            window as unknown as {
              axe: { run: () => Promise<{ violations: Array<unknown> }> };
            }
          ).axe.run()
      );
      expect(results.violations).toEqual([]);
    });
  }
});
