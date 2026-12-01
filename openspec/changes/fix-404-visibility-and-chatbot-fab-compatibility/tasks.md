# Implementation tasks

## 1. Baseline

- [x] Reproduce both defects, inspect the rendering variants and capture evidence.
- [x] Prepare and inspect the 404 frame in FigCraft with existing tokens.
- [x] Verify focused tests fail on the baseline.

## 2. Implementation

- [x] Implement the native App Router 404 in `src/app/not-found.tsx`.
- [x] Correct the FAB, animated SVG paint and launcher/close anchor offsets.
- [x] Verify both changes against the production build and record the browser matrix.

## 3. Delivery

- [ ] Verify the Vercel branch preview.
- [ ] Verify Apple Safari on iOS and macOS.
- [ ] Merge after mandatory browser checks and verify production.
