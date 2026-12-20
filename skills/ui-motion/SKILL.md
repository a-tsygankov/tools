---
name: ui-motion
description: Use when adding or changing animation, transitions, interaction feedback, canvas or other interactive graphics in a web app. Covers engine choice, reduced motion, cancellation and performance evidence.
---
# UI motion
Inspect AGENTS.md, package manifests, UI components, existing animation dependencies and tests before changing code. Preserve framework, localization, themes, accessibility, business logic and API contracts.
## Selection
Use CSS/WAAPI for simple transitions; Anime.js for coordinated timelines or SVG; Motion standalone for gestures/springs; Konva for editable canvas scenes; Lottie for authored vector assets; Ola for display-only interpolation; Remotion for deterministic video composition (review licensing); AffectUI as a design reference for traces, not a reason to migrate to React. Check current licenses, bundle size, maintenance and browser support before adding dependencies. Prefer one engine per feature.
## Workflow
1. Record baseline screenshot, interaction and performance; isolate prototype from production.
2. Define states, triggers, cancellation, fallback and reduced-motion behavior. Keep semantic state independent of animation.
3. Implement transform/opacity first; avoid layout thrash. Never delay actual commands or network requests for animation.
4. Preserve focus and keyboard access, announce meaningful changes, honor prefers-reduced-motion and avoid continuous effects when hidden.
5. Test mobile viewport, keyboard, rapid repeated actions, interrupted animations, reduced motion and error states. Profile frame times and bundle delta; do not claim performance without measurements.
6. Document run commands, dependencies, test evidence, limitations, rollback and next steps in HANDOFF.md and JOURNAL.md.
## Patterns
Card reveal: stable card IDs, shuffle only before selection, reveal once, cancel on reset; never reroll results during animation.
Telemetry: interpolate display values only, snap on reconnect, retain actual value for commands.
Video editor: normalized crop coordinates, time range in seconds, preview vs export distinction, deterministic presets, explicit audio handling, local processing where possible.
Agent traces: show actual status, timestamps and failures; no simulated progress presented as real.
## Acceptance
No production changes before review; no framework migration by default; reduced motion works; controls remain responsive; prototypes label mock data. Record exact tested versions and commands. 

## Interaction craftsmanship
Use https://github.com/emilkowalski/skills and https://github.com/jakubkrehel/make-interfaces-feel-better as optional upstream review references. Inspect current versions before adoption. Distinguish direct control feedback (immediate, interruptible) from narrative transitions (product-specific timing). Preserve transform ownership: animate an inner wrapper or host rather than overwriting layout transforms. Test cancellation on navigation, option change, reduced-motion change and disconnect; never leave a hidden or transformed final state. Avoid delaying semantic state updates. On iOS verify stacking, safe areas and touch behavior.
Suggested starting budgets (not mandatory): button feedback 80–150ms; ordinary transitions 200–350ms; timeline scrubbing immediate; ceremonial or narrative motion (for example a card reveal) follows the timing in the product's DESIGN.md. Measure actual responsiveness. Do not speed up ceremonial motion merely to match generic UI guidance.

## Advanced motion
For complex 3D or characters, use [visual-3d](../visual-3d/SKILL.md). For rendered media, use [visual-media](../visual-media/SKILL.md). LottieFiles motion-design-skill and official GSAP skills are optional craft/API references. Use standalone Motion or Anime.js where framework-neutral integration matters; GSAP is an alternative timeline engine, not an automatic additional dependency. Verify actual keyframes, interruption and reduced motion. Avoid animated loading indicators that imply unmeasured progress. No agent skill is installed solely because it appears in a social post.
