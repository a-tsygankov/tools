---
name: ui-audit
description: "Use when reviewing UI code or rendered screens for accessibility, responsive layout, iOS PWA behaviour or performance, and before declaring UI work done."
---
# Audit
Start from the current UI and project-specific contract. Never claim compliance from static review alone.

## Accessibility and input
- Keyboard and focus order; semantic buttons and labels; screen-reader announcements.
- Contrast (WCAG AA); reduced motion.
- Error recovery and meaningful loading states.
- Touch targets (aim for 44 CSS px where practical), pointer cancellation, long-press, repeat actions and no accidental zoom.

## Layout
- Narrow portrait, landscape, text enlargement, long translated labels and overflow.
- iOS PWA: viewport-fit, top/bottom safe areas, standalone startup, scroll restoration, keyboard appearance, update/cache behavior and fixed bars. Do not assume emulation reproduces real iOS safe-area values.

## Performance
- Layout shifts, unnecessary rendering, main-thread work and bundle delta.

## Report
For each finding: severity, file:line, reproduction, expected/actual, recommended fix and evidence. List the checks that remain unverified.

Core reference: https://github.com/vercel-labs/web-interface-guidelines ; review the official guidelines at a known revision.
