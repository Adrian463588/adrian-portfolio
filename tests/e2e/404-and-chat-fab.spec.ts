import axe from "axe-core";
import { expect, test } from "@playwright/test";

const missingPaths = ["/jjj/", "/missing/nested/", "/projects/nonexistent-sprint-route/"];

test("missing routes return a legible 404 before hydration", async ({ browser, request }) => {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    colorScheme: "light",
    javaScriptEnabled: false,
    viewport: { width: 320, height: 568 },
  });
  try {
    const page = await context.newPage();
    for (const path of missingPaths) {
      expect((await page.goto(path))?.status()).toBe(404);
      const main = page.getByRole("main");
      const heading = main.getByRole("heading", { name: "404", exact: true });
      const title = main.getByRole("heading", { name: "Page not found." });
      const description = main.getByText("The page you're looking for doesn't exist.");
      const home = main.getByRole("link", { name: "Back to home" });
      await expect(heading).toHaveCSS("color", "rgb(242, 240, 236)");
      for (const element of [heading, title, description, home]) {
        await expect(element).toBeVisible();
        await expect(element).toBeInViewport({ ratio: 1 });
      }
      await expect(title).toHaveCSS("color", "rgb(242, 240, 236)");
      await expect(description).toHaveCSS("color", "rgb(167, 173, 183)");
      await expect(main.getByRole("region", { name: "Page not found." })).toHaveCSS("background-color", "rgb(8, 9, 12)");
      await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);
      await expect(home).toHaveAttribute("href", "/");
    }
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const path of missingPaths) expect(sitemap).not.toContain(path);
    const homeResponse = page.waitForNavigation();
    await page.getByRole("link", { name: "Back to home" }).click();
    expect((await homeResponse)?.status()).toBe(200);
    await expect(page).toHaveURL("/");
  } finally {
    await context.close();
  }
});

test("hydrated 404 meets accessibility checks in the dark color scheme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto(missingPaths[0]);
  const home = page.getByRole("link", { name: "Back to home" });
  await expect(page.getByRole("button", { name: "Open Ask Adrian AI assistant" })).toBeVisible();
  await home.focus();
  await expect(home).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/");
  await expect(page.locator("#hero")).toBeVisible();

  await page.goto(missingPaths[0]);
  await page.evaluate(axe.source);
  const violations = await page.evaluate(async () => {
    const runner = (window as unknown as { axe: typeof axe }).axe;
    return (await runner.run("#main", { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] })).violations;
  });
  expect(violations).toEqual([]);
});

test("the launcher shows an open-eyed still mascot and keeps its position", async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const launcher = page.getByRole("button", { name: "Open Ask Adrian AI assistant" });
  const mascot = launcher.getByTestId("adrian-mascot");
  await expect(mascot).toHaveAttribute("data-reduced-motion", "true");
  await expect(mascot.locator('[data-mascot-part="eyelids"]')).toHaveCSS("opacity", "0");
  const blazer = mascot.locator('[data-mascot-part="torso"] path').first();
  expect(await blazer.evaluate((path) => {
    const paint = path.getAttribute("fill")?.match(/^url\(#([^)]+)\)$/);
    return paint && document.getElementById(paint[1])?.querySelector("stop")?.getAttribute("stop-color");
  })).toBe("#1B1E26");

  if (browserName === "chromium") {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets: { right: 32, bottom: 34 } });
    await expect.poll(() => launcher.evaluate((button) => {
      const { right, bottom } = button.getBoundingClientRect();
      return [document.documentElement.clientWidth - right, innerHeight - bottom];
    })).toEqual([52, 54]);
  }

  for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844], [412, 915], [844, 390], [768, 1024], [1024, 768], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    const bounds = await launcher.boundingBox();
    expect(bounds?.width).toBe(64);
    expect(bounds?.height).toBe(64);
    await expect(launcher).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.evaluate(() => scrollTo(0, 600));
    await expect.poll(() => launcher.boundingBox()).toEqual(bounds);
  }

  await launcher.focus();
  await expect(launcher).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog", { name: "Ask Adrian" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(launcher).toBeFocused();
});
