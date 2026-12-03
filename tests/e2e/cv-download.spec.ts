import fs from "node:fs";
import axe from "axe-core";
import { expect, test } from "@playwright/test";

const CV_URL = "/documents/Adrian-Syah-Abidin-CV.pdf";
const CV_FILENAME = "Adrian-Syah-Abidin-CV.pdf";
const VIEWPORTS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920] as const;

test.describe("Hero Public CV Download", () => {
  test("triggers real PDF download on click and keyboard Enter with verified binary signature and MIME headers", async ({
    page,
    request,
  }, testInfo) => {
    const response = await request.get(CV_URL);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]?.toLowerCase()).toContain("application/pdf");

    const httpBytes = await response.body();
    expect(httpBytes.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    expect(httpBytes.byteLength).toBeGreaterThan(10_000);
    expect(httpBytes.byteLength).toBeLessThan(1_000_000);

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const allDownloadLinks = page.getByRole("link", { name: "Download CV" });
    await expect(allDownloadLinks).toHaveCount(1);

    const downloadLink = page.locator("#hero").getByRole("link", { name: "Download CV" });
    await expect(downloadLink).toBeVisible();
    await expect(downloadLink).toHaveAttribute("href", CV_URL);
    await expect(downloadLink).toHaveAttribute("download", CV_FILENAME);

    const [clickDownload] = await Promise.all([
      page.waitForEvent("download"),
      downloadLink.click(),
    ]);
    expect(clickDownload.suggestedFilename()).toBe(CV_FILENAME);
    const savedClickPath = testInfo.outputPath("clicked-cv.pdf");
    await clickDownload.saveAs(savedClickPath);
    const savedClickBytes = fs.readFileSync(savedClickPath);
    expect(savedClickBytes.equals(httpBytes)).toBe(true);

    // Keyboard Tab navigation to Download CV -> visible focus indicator & Enter activation
    await page.locator("#hero").getByRole("link", { name: /View My Work/i }).focus();
    await page.keyboard.press("Tab");
    await expect(downloadLink).toBeFocused();
    await expect(downloadLink).toHaveCSS("outline-style", "solid");
    const [keyDownload] = await Promise.all([
      page.waitForEvent("download"),
      page.keyboard.press("Enter"),
    ]);
    expect(keyDownload.suggestedFilename()).toBe(CV_FILENAME);

    // Accessibility audit on #hero
    await page.evaluate(axe.source);
    const violations = await page.evaluate(async () => {
      const runner = (window as unknown as { axe: typeof axe }).axe;
      return (
        await runner.run("#hero", {
          runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
        })
      ).violations;
    });
    expect(violations).toEqual([]);
  });

  test("preserves CTA hierarchy, >=44px target height, hover/reduced-motion safety, and zero overlap across 320px-1920px", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });

    const viewWork = page.locator("#hero").getByRole("link", { name: /View My Work/i });
    const downloadCv = page.locator("#hero").getByRole("link", { name: "Download CV" });
    const getInTouch = page.locator("#hero").getByRole("link", { name: /Get in Touch/i });
    const chatbotLauncher = page.getByRole("button", { name: "Open Ask Adrian AI assistant" });

    // Wait for initial GSAP hero entrance transition & webfont layout before checking hover stability
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(850);

    // Hovering Download CV must keep its vertical position stable without layout shift
    const preHoverBox = await downloadCv.boundingBox();
    await downloadCv.hover();
    await page.waitForTimeout(220);
    const postHoverBox = await downloadCv.boundingBox();
    expect(Math.abs((postHoverBox?.y ?? 0) - (preHoverBox?.y ?? 0))).toBeLessThan(1.5);

    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 860 });
      await page.goto("/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      const layout = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const hero = document.querySelector("#hero");
        const links = [
          document.querySelector('#hero a[href="#work"]'),
          document.querySelector('#hero a[href="/documents/Adrian-Syah-Abidin-CV.pdf"]'),
          document.querySelector('#hero a[href="#contact"]'),
        ].map((el) => el?.getBoundingClientRect());
        const launcher = document
          .querySelector('button[aria-label="Open Ask Adrian AI assistant"]')
          ?.getBoundingClientRect();

        const [primary, secondary, tertiary] = links;
        const pairs = [
          [primary, secondary],
          [primary, tertiary],
          [secondary, tertiary],
        ];
        const overlapsCta = pairs.some(([a, b]) => {
          if (!a || !b) return true;
          return !(a.right <= b.left + 1 || b.right <= a.left + 1 || a.bottom <= b.top + 1 || b.bottom <= a.top + 1);
        });
        const overlapsLauncher =
          Boolean(secondary && launcher) &&
          !(
            secondary!.right <= launcher!.left + 1 ||
            launcher!.right <= secondary!.left + 1 ||
            secondary!.bottom <= launcher!.top + 1 ||
            launcher!.bottom <= secondary!.top + 1
          );

        return {
          noHorizontalOverflow:
            document.documentElement.scrollWidth === vw &&
            Boolean(hero && hero.scrollWidth <= hero.clientWidth),
          allInBounds: links.every((r) => Boolean(r && r.left >= 0 && r.right <= vw && r.height >= 44)),
          desktopRowAligned:
            vw >= 768 && primary && secondary && tertiary
              ? Math.abs(primary.top - secondary.top) < 2 &&
                Math.abs(secondary.top - tertiary.top) < 2 &&
                primary.right <= secondary.left &&
                secondary.right <= tertiary.left
              : true,
          overlapsCta,
          overlapsLauncher,
          heights: links.map((r) => Math.round(r?.height ?? 0)),
        };
      });

      expect(layout, `Viewport ${width}px failed layout checks`).toEqual({
        noHorizontalOverflow: true,
        allInBounds: true,
        desktopRowAligned: true,
        overlapsCta: false,
        overlapsLauncher: false,
        heights: layout.heights,
      });

      await expect(viewWork).toBeVisible();
      await expect(downloadCv).toBeVisible();
      await expect(getInTouch).toBeVisible();
      await expect(chatbotLauncher).toBeVisible();
    }

    // Verify RollText works on Download CV with normal motion enabled too
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await downloadCv.hover();
    await page.waitForTimeout(320);
    const cloneVisible = await downloadCv.evaluate((el) => {
      const container = el.querySelector(".roll-text");
      const clone = el.querySelector(".roll-text-clone");
      if (!container || !clone) return false;
      const cr = container.getBoundingClientRect();
      const cl = clone.getBoundingClientRect();
      return cl.top >= cr.top - 2 && cl.bottom <= cr.bottom + 2 && cl.height > 8;
    });
    expect(cloneVisible).toBe(true);
  });
});
