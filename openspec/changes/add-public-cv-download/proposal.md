# Add Public CV Download to Hero Section

## Why

Recruiters, hiring managers, and talent acquisition specialists visiting the portfolio homepage currently have CTA options to explore projects or navigate to contact, but cannot download Adrian Syah Abidin's public master CV directly from the hero without scrolling or requesting it manually.

## What Changes

- Publish the inspected, privacy-approved master CV (`BANKCV_MASUKKANKEGITIGNORE/Adrian_Syah_Abidin_Public_Master_CV.pdf`) as a same-origin static asset at `public/documents/Adrian-Syah-Abidin-CV.pdf` (`Adrian-Syah-Abidin-CV.pdf`, `64,166` bytes, 2 pages, zero personal phone/address/DOB/signatures, zero embedded JavaScript or attachments).
- Add a single native anchor CTA labeled `Download CV` using Lucide's `Download` icon inside `#hero` between `View My Work` (primary) and `Get in Touch` (tertiary), reusing the established `Obsidian & Arctic` secondary pill surface (`#15171C`, `border-white/15`, `#F2F0EC`, `#65C8F5`), `MagneticSurface`, `RollText`, and `active-press` transitions.
- Add narrowly scoped response headers in `vercel.json` for `/documents/Adrian-Syah-Abidin-CV.pdf` (`Content-Type: application/pdf`, `Content-Disposition: attachment; filename="Adrian-Syah-Abidin-CV.pdf"`, `Cache-Control: public, max-age=3600, must-revalidate`) alongside the global `nosniff` header.
- Extend `scripts/validate-assets.mjs` to validate referenced PDF assets (`%PDF-` signature check) and document public CV replacement steps in `README.md`.
- Add unit tests (Vitest) and browser download / responsive / accessibility E2E checks (Playwright + `axe-core`).

## Capabilities

- `public-cv-download` defines the Hero `Download CV` CTA, static PDF asset integrity and privacy requirements, responsive wrapping, and WCAG 2.2 AA keyboard/focus behavior.

## Impact

- Zero runtime dependencies, zero backend APIs, zero database/auth changes, and zero redesign outside adding one CTA to `#hero`.
- Traceability follows [Spec Kit constitution](../../../.specify/memory/constitution.md), [design system](../../../docs/DESIGN_SYSTEM.md), and [hero typography spec](../../specs/hero-typography/spec.md).
