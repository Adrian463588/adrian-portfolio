# Implementation Tasks: Public CV Download

## 1. Discovery & Asset Verification
- [x] Inspect Hero CTA layout, existing styles (`View My Work`, `Get in Touch`), `vercel.json`, `next.config.ts`, `validate-assets.mjs`, and Playwright specs.
- [x] Validate `BANKCV_MASUKKANKEGITIGNORE/Adrian_Syah_Abidin_Public_Master_CV.pdf` with `pdfcraft` (`doc_info`, `text_extract`, `render_preview`) for PDF integrity, ATS text, clean metadata, and zero prohibited PII/secrets.
- [x] Capture baseline desktop/tablet/mobile Hero screenshots in `private/evidence/cv-download/before/`.

## 2. Design & Specification
- [x] Author OpenSpec proposal, specification (`public-cv-download`), and task checklist in `openspec/changes/add-public-cv-download/`.
- [x] Update FigCraft canvas frame and export preview for Hero with 3-CTA hierarchy (`design/`).

## 3. TDD & Implementation
- [x] Write failing unit & Playwright E2E download/responsive/a11y tests first (RED).
- [x] Copy validated master CV to `public/documents/Adrian-Syah-Abidin-CV.pdf`.
- [x] Add `Download CV` native `<a download>` CTA inside `src/components/sections/Hero.tsx` preserving `View My Work` and `Get in Touch`.
- [x] Add scoped `/documents/Adrian-Syah-Abidin-CV.pdf` response headers in `vercel.json` and extend `scripts/validate-assets.mjs` for `.pdf` `%PDF-` signature validation.
- [x] Document CV replacement steps in `README.md`.

## 4. Verification & Delivery
- [x] Run `validate:assets`, `lint`, `typecheck`, `test`, `build`, full Playwright E2E (`320px–1920px` + `axe-core` + real `download` event inspection), `check:secrets`, and `gitleaks`.
- [x] Capture & visually inspect after screenshots vs baseline under `private/evidence/cv-download/after/` (Impeccable / Taste / Anti-AI-Slop audit).
- [ ] Commit cleanly on `feat/portfolio-cv-download`, push branch, open/merge PR per repo workflow, verify Vercel deployment and live production PDF download URL.
