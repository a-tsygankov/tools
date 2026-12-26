---
name: ui-motion
description: Use when adding or changing animation, transitions, interaction feedback, canvas or other interactive graphics in a web app.
---
# UI motion
Inspect AGENTS.md, package manifests, UI components, existing animation dependencies and tests before changing code. Preserve framework, localization, themes, accessibility, business logic and API contracts.

## Selection
Prefer one engine per feature, and one the project already has. Check current licenses, bundle size, maintenance and browser support before adding dependencies.

| Need | Candidate |
|---|---|
| Simple transitions | CSS/WAAPI |
| Coordinated timelines or SVG | Anime.js; GSAP is an alternative, not an additional dependency |
| Gestures and springs | Motion standalone (framework-neutral) |
| Editable canvas scenes | Konva |
| Authored vector assets | Lottie |
| Display-only interpolation | Ola |
| Deterministic video composition | Remotion (review licensing); see [visual-media](../visual-media/SKILL.md) |
| Complex 3D or characters | See [visual-3d](../visual-3d/SKILL.md) |

## Workflow
1. Record baseline screenshot, interaction and performance; isolate prototype from production.
2. Define states, triggers, cancellation, fallback and reduced-motion behavior.
3. Implement transform/opacity first; avoid layout thrash. Animate an inner wrapper or host rather than overwriting layout transforms.
4. Preserve focus and keyboard access, announce meaningful changes, honor prefers-reduced-motion and avoid continuous effects when hidden.
5. Test as listed below.
6. Document run commands, dependencies and exact versions, test evidence, limitations, rollback and next steps in the repository's HANDOFF.md and JOURNAL.md.

## Rules
- Keep semantic state independent of animation. Never delay state updates, commands or network requests for animation.
- Decide an outcome before animating its reveal; never change it during the animation. Use stable item IDs and cancel on reset.
- Interpolate display values only: snap on reconnect and use the actual value for commands.
- Show actual status, timestamps and failures. Never present simulated or unmeasured progress as real, including in loading indicators.
- Never leave a hidden or transformed final state after cancellation.
- Prototypes label mock data. No production changes before review; no framework migration by default.

## Timing
Distinguish direct control feedback (immediate, interruptible) from narrative transitions (product-specific timing). Suggested starting budgets (not mandatory):
- button feedback 80–150ms; ordinary transitions 200–350ms; scrubbing immediate
- ceremonial or narrative motion follows the timing in the product's DESIGN.md; do not speed it up merely to match generic UI guidance

## Test
- Mobile viewport, keyboard, rapid repeated actions, reduced motion and error states.
- Interruption and cancellation on navigation, option change, reduced-motion change and disconnect.
- Actual keyframes. On iOS: stacking, safe areas and touch behavior.
- Frame times, responsiveness and bundle delta; do not claim performance without measurements.

## Optional references
Inspect current versions before adoption; no agent skill is installed solely because it appears in a social post. See [SOURCES](../SOURCES.md).
- Review: https://github.com/emilkowalski/skills and https://github.com/jakubkrehel/make-interfaces-feel-better
- Craft and API: LottieFiles motion-design-skill, official GSAP skills
- Agent traces: AffectUI as a design reference, not a reason to migrate to React
