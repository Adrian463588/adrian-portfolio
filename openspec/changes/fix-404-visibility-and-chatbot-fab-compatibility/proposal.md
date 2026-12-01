# Correct 404 visibility and Ask Adrian launcher rendering

## Why

In light system mode, the default Next.js error text is black over the portfolio's dark scene. Samsung Internet's forced dark page mode recolors the launcher's SVG fills and strokes, obscuring the mascot's features.

## What Changes

- Set a route-local 404 in the current app layout, with a readable foreground and opaque canvas behind the message.
- Preserve the mascot palette in the FAB and its transition, keep still eyes open in reduced motion, and account for viewport safe areas.
- Add focused regression tests and device evidence.

## Capabilities

- `portfolio-recovery` defines missing-route visibility and rendering of the existing Ask Adrian launcher.

## Impact

The build prerenders portfolio pages and runs `/api/chat/` on Node.js. The change is confined to the App Router error UI, the launcher and its shared transition, and related verification. Traceability follows the [Spec Kit constitution](../../../.specify/memory/constitution.md), [portfolio specification](../../../specs/003-spatial-v3-redesign/spec.md) and [mobile chat plan](../../../specs/011-mobile-chatbot-keyboard-ux/plan.md).
