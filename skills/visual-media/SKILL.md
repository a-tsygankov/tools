---
name: visual-media
description: Use when creating motion graphics, tutorial videos, deterministic animated overlays, rendered explainers, shareable clips or visual documentation using code and offline composition tools.
---
# Motion graphics and offline media
Read local product constraints and [ui-motion](../ui-motion/SKILL.md), [visual-3d](../visual-3d/SKILL.md), [ui-testing](../ui-testing/SKILL.md).

- Choose existing FFmpeg/WebCodecs for cutting, filtering, encoding and media processing; a composition framework is useful for authored text/graphics overlays, not a reason to rewrite an existing editor.
- Evaluate HyperFrames for HTML/CSS/GSAP-to-video; Remotion for React-based deterministic compositions if its license and existing stack fit; Motion Canvas for TypeScript-based diagrams; Manim for mathematical/technical explainers. Prefer static SVG for simple diagrams.
- Define timeline in frames or rational FPS, resolution, audio policy, durations, deterministic seed, input asset rights and export filenames. Separate preview and final render; never let animation mutate application state or source data.
- Produce a small local fixture, capture key frames and actual encoded video, verify timing/seek/transition/audio, compare with approved reference and test final filenames. Preserve authorized source footage, avoid unintended disclosures, including frames that show content meant to stay hidden until later.
- Keep authoring and export tooling in separate dev/offline packages; no browser bundle dependency by default. Use cache keyed by asset hash and all rendering options, atomic outputs, no re-render for identical completed files, bounded concurrency measured on target hardware. Provide cancellation, progress grounded in real work and fallback encoder.
- Research public visual references for timing and craft; do not copy protected assets, logos or distinctive third-party work without rights. Review exact upstream license, scripts, dependencies and output asset rights before installation.
- Keep a render manifest, commands, keyframe evidence, visual review, benchmark and known limitations. See [SOURCES](../SOURCES.md).
