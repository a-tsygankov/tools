---
name: ui-audit
description: Use when reviewing UI code or rendered screens before declaring UI work done: accessibility, responsive layout, iOS PWA behaviour and performance. Reports findings with evidence, never claims compliance from static review.
---
# Audit
Start from the current UI and project-specific contract. Check keyboard and focus order, semantic buttons and labels, contrast (WCAG AA), reduced motion, screen-reader announcements, error recovery and meaningful loading states. Test touch targets (aim for 44 CSS px where practical), pointer cancellation, long-press, repeat actions and no accidental zoom.
Verify narrow portrait, landscape, text enlargement, long translated labels and overflow. For iOS PWA inspect viewport-fit, top/bottom safe areas, standalone startup, scroll restoration, keyboard appearance, update/cache behavior and fixed bars. Do not assume emulation reproduces real iOS safe-area values.
Check layout shifts, unnecessary rendering, main-thread work and bundle delta. Report severity, file:line, reproduction, expected/actual, recommended fix, evidence and unverified checks. Never claim compliance from static review alone.
Core reference: https://github.com/vercel-labs/web-interface-guidelines ; review the official guidelines at a known revision.
