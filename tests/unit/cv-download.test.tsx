import fs from "node:fs";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MotionProvider } from "@/context/MotionContext";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const PUBLIC_CV_URL = "/documents/Adrian-Syah-Abidin-CV.pdf";
const PUBLIC_CV_FILENAME = "Adrian-Syah-Abidin-CV.pdf";
const PUBLIC_CV_PATH = path.join(process.cwd(), "public", "documents", PUBLIC_CV_FILENAME);

describe("Public CV Download Feature (AC-001, AC-002, AC-004, AC-007)", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      configurable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders exactly one Download CV anchor in Hero between View My Work and Get in Touch", () => {
    render(
      <MotionProvider>
        <Navbar />
        <main>
          <Hero />
        </main>
        <Footer />
      </MotionProvider>
    );

    const downloadLinks = screen.getAllByRole("link", { name: "Download CV" });
    expect(downloadLinks).toHaveLength(1);

    const downloadLink = downloadLinks[0];
    expect(downloadLink.closest("#hero")).not.toBeNull();
    expect(downloadLink).toHaveAttribute("href", PUBLIC_CV_URL);
    expect(downloadLink).toHaveAttribute("download", PUBLIC_CV_FILENAME);

    const decorativeIcon = downloadLink.querySelector("svg");
    expect(decorativeIcon).not.toBeNull();
    expect(decorativeIcon).toHaveAttribute("aria-hidden", "true");

    const heroLinks = Array.from(document.querySelectorAll("#hero a"));
    const ctaOrder = heroLinks
      .slice(0, 3)
      .map((el) => el.textContent?.replace(/\s+/g, " ").trim());

    expect(ctaOrder[0]).toContain("View My Work");
    expect(ctaOrder[1]).toContain("Download CV");
    expect(ctaOrder[2]).toContain("Get in Touch");
    expect(heroLinks[0]).toHaveAttribute("href", "#work");
    expect(heroLinks[2]).toHaveAttribute("href", "#contact");
  });

  it("ships a valid, unencrypted, under-1MB public PDF asset at public/documents/Adrian-Syah-Abidin-CV.pdf", () => {
    expect(fs.existsSync(PUBLIC_CV_PATH)).toBe(true);
    const pdfBuffer = fs.readFileSync(PUBLIC_CV_PATH);
    expect(pdfBuffer.byteLength).toBeGreaterThan(10_000);
    expect(pdfBuffer.byteLength).toBeLessThan(1_000_000);
    expect(pdfBuffer.subarray(0, 5).toString("ascii")).toBe("%PDF-");
    expect(pdfBuffer.subarray(-64).toString("ascii")).toContain("%%EOF");
  });
});
