---
name: ui-testing
description: Use when verifying UI changes: reproducible browser tests, before/after screenshots, PWA and feature-flag checks. Run before calling any UI change done.
---
# Verification
Use the project's existing test stack first. Capture baseline and after screenshots at identical viewport, theme, locale, data and motion settings. Test mobile portrait (375, 390, 430 CSS px), landscape, desktop and long localized strings. Include deterministic fixture data, keyboard navigation, touch and reduced motion. Use screenshots after animations settle plus intermediate frames where meaningful.
For PWA include standalone display mode and simulated safe-area insets; separately verify on a real device when possible. Test navigation from a scrolled screen, fixed bars, keyboard, reload/update and offline recovery. Record limitations of emulation.
For feature flags assert ordinary UI is unchanged, experimental controls are absent by default, enabling works, disabling cancels effects, reload follows documented persistence. Test repeated taps and animation cancellation.
Run typecheck, unit tests, production build, applicable browser tests and visual comparisons. Record exact commands and results, screenshot paths and commit SHA. Never equate a successful build with visual verification. Do not merge failing changes or claim deployment until the actual deployment job succeeds.
