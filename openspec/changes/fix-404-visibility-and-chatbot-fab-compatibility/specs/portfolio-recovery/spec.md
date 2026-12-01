# Visible missing routes and consistent Ask Adrian launcher

## ADDED Requirements

### Requirement: Missing routes are readable in the first response

The App Router SHALL render “404”, “Page not found.”, “The page you're looking for doesn't exist.” and “Back to home”. Ivory and silver type sit on an opaque Obsidian section above the existing scene. The section follows the site's display typography, content gutter and primary link treatment.

#### Scenario: Visitor follows a missing URL

- **WHEN** a visitor opens or reloads an unknown top-level route, nested route or project slug
- **THEN** the HTTP response is 404, the page is excluded from indexing and the sitemap, and the content is legible before and after hydration under each scene quality mode and with WebGL unavailable
- **AND** the home action takes the visitor to the homepage

### Requirement: The existing launcher preserves the mascot palette and behavior

The 64 CSS pixel launcher SHALL preserve the approved circular chibi, wave and blink, and support touch, pointer and keyboard. Its fixed position and the closing animation anchor SHALL share the same bottom and right safe-area offsets. Reduced motion SHALL show a still, open-eyed mascot. The inline vector SHALL remain available without any image request. Opening on touch SHALL keep the mobile keyboard closed until the composer is activated.

#### Scenario: Browser color adjustment and viewport changes

- **WHEN** a visitor opens the portfolio in a supported browser, uses a dark system/browser theme, scrolls, rotates or opens and closes Ask Adrian
- **THEN** the avatar remains proportional, readable and reachable with a clear focus ring and the existing chat interaction
