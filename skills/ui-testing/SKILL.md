---
name: ui-testing
description: Use when verifying a UI change in a browser, comparing screenshots, or testing PWA or feature-flag behaviour, and before calling any UI change done.
---
# Verification
Use the project's existing test stack first.

## Visual and interaction
- Capture baseline and after screenshots at identical viewport, theme, locale, data and motion settings, after animations settle, plus intermediate frames where meaningful.
- Test mobile portrait (375, 390, 430 CSS px), landscape, desktop and long localized strings.
- Include deterministic fixture data, keyboard navigation, touch and reduced motion.
- Test repeated taps and animation cancellation.

## PWA
- Include standalone display mode and simulated safe-area insets; separately verify on a real device when possible. Record limitations of emulation.
- Test navigation from a scrolled screen, fixed bars, keyboard, reload/update and offline recovery.

## Feature flags
Assert that ordinary UI is unchanged, experimental controls are absent by default, enabling works, disabling cancels effects, and reload follows documented persistence.

## Evidence
- Run typecheck, unit tests, production build, applicable browser tests and visual comparisons.
- Record exact commands and results, screenshot paths and commit SHA.
- Never equate a successful build with visual verification. Do not merge failing changes or claim deployment until the actual deployment job succeeds.
