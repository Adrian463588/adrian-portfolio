# Public CV Download Specification

## Requirements

### Requirement: Single Native Download CV CTA in Hero Section (AC-001, AC-002, AC-004, AC-008)
The Hero section (`#hero`) SHALL render exactly one `Download CV` anchor (`<a>`) placed in the primary Hero CTA group in reading/visual order: `View My Work` (Primary) -> `Download CV` (Secondary) -> `Get in Touch` (Tertiary), linking directly to `/documents/Adrian-Syah-Abidin-CV.pdf` with `download="Adrian-Syah-Abidin-CV.pdf"`.

#### Scenario: Recruiter sees and activates Download CV via click, tap, or keyboard
- **WHEN** a visitor loads `/` on desktop, tablet, or mobile viewports
- **THEN** exactly one `Download CV` link is visible inside `#hero` with `href="/documents/Adrian-Syah-Abidin-CV.pdf"` and `download="Adrian-Syah-Abidin-CV.pdf"`
- **AND** no duplicate `Download CV` controls appear in `<header>`, `<nav>`, `<footer >`, or other sections
- **WHEN** the visitor clicks, taps, or activates the focused link with `Enter`
- **THEN** the browser downloads `Adrian-Syah-Abidin-CV.pdf` natively without opening modals, email gates, or extra redirects

### Requirement: Static Master CV Integrity, Privacy & Caching (AC-003, AC-007, AC-009)
The public CV asset at `public/documents/Adrian-Syah-Abidin-CV.pdf` SHALL match the owner-approved `Adrian_Syah_Abidin_Public_Master_CV.pdf` bit-for-bit, contain selectable ATS-readable text, exclude private phone/WhatsApp/address/DOB/ID/signature metadata, and return `200 OK` with `%PDF-` signature and `Content-Type: application/pdf`.

#### Scenario: Production deployment serves verified PDF with scoped attachment headers
- **WHEN** a client requests `/documents/Adrian-Syah-Abidin-CV.pdf`
- **THEN** the response returns HTTP `200` with `Content-Type: application/pdf`, `X-Content-Type-Options: nosniff`, `Content-Disposition: attachment; filename="Adrian-Syah-Abidin-CV.pdf"`, non-immutable `Cache-Control`, and valid `%PDF-` binary signature (`<= 1 MB`)

### Requirement: Visual Consistency, Responsive Wrapping & Accessibility (AC-005, AC-006)
The `Download CV` CTA SHALL reuse existing `Obsidian & Arctic` tokens (`#15171C`, `#F2F0EC`, `#65C8F5`), hit-target height (`>= 46px` >= WCAG `44px`), visible `:focus-visible` indicator, Lucide `Download` icon (`aria-hidden="true"`), and `prefers-reduced-motion` support across `320px` through `1920px` without horizontal overflow, clipped labels, or regressions to existing CTAs, WebGL 3D scene, or Ask Adrian chatbot.
