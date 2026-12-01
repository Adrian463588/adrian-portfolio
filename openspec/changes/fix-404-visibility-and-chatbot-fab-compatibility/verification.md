# Verification

## Roots and corrections

The production baseline was `48d70fb` (adaptive About speech bubble, following Sprint 11.2). The Next.js configuration and the build show prerendered pages with a dynamic Node.js chat route. The older static-export architecture notes predate that configuration. Verification uses `next build` and `next start`.

| Defect | Baseline evidence | Correction |
| --- | --- | --- |
| Invisible 404 | Chrome, Brave, Edge, Firefox and Playwright WebKit computed `rgb(0, 0, 0)` for the default heading with a light OS color preference. The heading's opacity was 1. Next.js set black body text, while the portfolio's dark WebGL scene painted behind that text. The selection rule set ivory foreground. | `src/app/not-found.tsx` defines the App Router boundary inside the existing layout. The 404 copy and home link render server-side on an opaque Obsidian section. The prerendered route retains Next.js's HTTP 404 and `noindex`. |
| Recolored FAB | Samsung Internet 31 on Android 13 turned the avatar's hair, eyes and blazer grey even in an isolated SVG fixture. Changing blur, `color-scheme`, or loading the same SVG externally did not fix it. Inline gradient paints retained the colors. Adding a fallback color to the gradient reference reproduced the recoloring. Reduced motion independently exposed the always-visible eyelid layer after its blink animation stopped. | `ChatFAB.tsx`, `mascot/AdrianMascot.tsx` and `mascot/mascot.css` retain the same inline artwork and animated paths. The FAB and transition use one-stop SVG paints with local references. The eyelids start hidden. The 64px launcher and close anchor share safe-area offsets. |

Next.js built-in missing-route behavior and Samsung Internet's dark page mode are documented by the vendors. Solid paint from a single gradient stop follows SVG 2. [Next.js not-found convention](https://nextjs.org/docs/app/api-reference/file-conventions/not-found) · [Samsung Internet dark mode](https://developer.samsung.com/browser/blog/en/2020/12/15/dark-mode-in-samsung-internet) · [SVG 2 gradient stops](https://www.w3.org/TR/SVG2/pservers.html#GradientStops)

The FigCraft MCP ran headless at v0.19.0. The [editable design](../../../design/404-recovery.figcraft) and [320px and 1024px export](../../../design/exports/404-recovery.png) show the type, gutter, opaque content surface and 44px link. The browser composes that frame with the live navigation, footer and spatial scene.

## Automated checks

The new tests in `tests/e2e/404-and-chat-fab.spec.ts` failed on the baseline because the heading was black, the home link was missing, and the still mascot showed its eyelids. The focused suite tests hard 404 responses and readable first paint with JavaScript disabled, indexing, route recovery, axe, palette references, focus, safe areas, reduced motion, and fixed positioning across the requested widths plus landscape.

- **Passed** production build (86 prerendered pages and a dynamic chat endpoint), lint, typecheck, asset validation (50 references), OpenSpec strict validation and Vitest (82/82).
- **Passed** focused 404/FAB checks in branded Chrome, Brave and Edge, Playwright Firefox, and desktop and mobile Playwright WebKit. Firefox's three checks passed in the isolated rerun.
- **Failed** on first full Chromium run (59/63) and on the serial rerun with a 60-second timeout (62/63). The serial run cleared three prior timeouts and the Profile Share gesture failure. The remaining About bubble assertion `flipped.clearsNav` at `tests/e2e/interactive-avatar.spec.ts:95` reproduced against unchanged production at `48d70fb` in one of two runs. The full run passed the other seven avatar/Easter egg tests and all chat tests.

## Browser evidence

| Environment | Status | Coverage |
| --- | --- | --- |
| Chrome desktop and Android | Passed | Branded desktop browser, Android 13 physical device, palette, responsive layout and chat open |
| Brave desktop and Android | Passed | Branded desktop browser, physical Brave 1.69.164, visual palette and chat open/close |
| Samsung Internet 31.0.0.81 | Passed | Physical Galaxy S20 Ultra on Android 13 with forced dark pages. Portrait, landscape, toolbar expanded and collapsed, scroll, blink, tap, reopen and IME |
| Microsoft Edge desktop | Passed | Branded desktop browser and scoped regression tests |
| Firefox desktop engine and Android | Passed | Playwright Firefox 159 for HTTP status, navigation, axe and FAB regression. Physical Firefox Android 141.0.1 for rendering and chat smoke. |
| Playwright WebKit desktop and iPhone profile | Passed | Engine-level responsive, 404, focus, palette and reduced-motion checks |
| Apple Safari on macOS and iOS | Blocked | No Apple device or remote Apple browser session was available. Safari's reported symptom could not be reproduced directly. |
| Other native mobile browsers | Not Verified | Coverage is limited to the physical browser builds listed here. |

### Screenshots

| Page | Before | After |
| --- | --- | --- |
| 404, Chrome desktop, light system preference and WebGL | [Production baseline](evidence/before-chrome-404.png) | [Production build served locally](evidence/after-chrome-404.png) |
| Chat launcher, Samsung Internet forced dark mode | [Production baseline](evidence/before-samsung.png) | [Production build served locally](evidence/after-samsung.png) |

Additional captures show [landscape and the collapsed browser toolbar](evidence/samsung-landscape.png) and the [SVG paint comparison on the same physical device](evidence/samsung-paint-refinement.png).

Samsung Internet still applies its dark-page coloring to the mascot inside the open chat header. The change covers the closed FAB and its in-flight mascot. The same inline SVG supplies the still reduced-motion frame without requesting an external asset.

## Acceptance checklist

| Criterion | Result | Evidence |
| --- | --- | --- |
| AC-01 Missing paths, including nested routes and unknown project slugs, respond with HTTP 404. Valid home, archive, project and resources routes respond with HTTP 200. | Passed locally | HTTP GET against `next start`. No redirect or rewrite added. |
| AC-01 Text and recovery action are visible before and after hydration. `Back to home` opens the homepage by click and keyboard. | Passed | JavaScript-disabled Playwright context, hydrated keyboard and viewport checks, real WebGL canvas, all three quality modes and forced WebGL failure. |
| AC-01 Contrast and discoverability | Passed | 17.49:1 primary and 8.82:1 secondary text against the opaque Obsidian section. Samsung's forced dark screenshot measured 5.60:1 for the description and 15.98:1 for the action. Scoped axe ran with zero violations. Next.js `noindex` present and missing URLs absent from the sitemap. |
| AC-02 Circular FAB, animation, focus, touch, positioning, reduced motion, open/close and keyboard behavior | Passed in tested browsers | Real Android device evidence, Playwright viewport checks (320, 360, 375, 390, 412, 768, 1024, 1440 and 1920px), 64 × 64 CSS pixel control and Chromium DevTools nonzero safe-area override. |
| AC-02 Safari iOS and macOS | Blocked | Apple hardware or remote Apple browsers are required. |
| AC-03 HTML/assets, console, dependencies and production build | Passed locally | Clean hybrid build, 50 referenced assets, no added dependencies and no captured uncaught browser error on the 404 route. |
| AC-03 Provider integration coverage, security, SEO, WebGL and About flows | Passed with a documented baseline failure | Local FAQ, live Groq response, chat guardrails, route tests, existing WebGL and SEO checks, and seven About tests passed. The bubble assertion reproduced on the production baseline. |
| AC-01 and AC-03 Vercel deployment | Preview build passed. Preview HTTP and UI checks blocked by Vercel SSO. | The maintainer requested release with Apple Safari verification deferred. Production smoke results will be recorded on PR #13. |
