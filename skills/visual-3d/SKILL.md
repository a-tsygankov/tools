---
name: visual-3d
description: Use when designing, modeling, rigging, animating, rendering or integrating 3D characters, visual effects, product previews or interactive mechanical illustrations in an application.
---
# 3D assets and interactive graphics

Read local AGENTS.md, DESIGN.md, existing renderer and deployment constraints; use [ui-motion](../ui-motion/SKILL.md), [ui-testing](../ui-testing/SKILL.md) and [release engineering](../release-engineering/SKILL.md) alongside this skill. Choose a tool based on the output, not on a viral demo.

## Select the architecture
- Simple 2D effects: CSS, WAAPI or SVG first; choose one existing timeline engine if necessary.
- Interactive 3D: prefer a maintained GPU renderer such as Three.js, with WebGL2 baseline where supported and tested; WebGPU is optional, not a requirement. Keep accessible static or lightweight fallback. Do not force React into a non-React app.
- Authored characters: Blender or comparable DCC for mesh, UV, PBR, skeleton, blend shapes, clips and groom; GLB/glTF for runtime interchange. Keep editable source, export script, asset rights, scale, axis and version manifest. Use local headless Blender/Python for reproducible builds; reviewed Blender MCP is optional authoring assistance, not an application dependency.
- Native/web parity: share animation semantics, asset files and pose contract rather than insisting every platform uses identical rendering implementation. Preserve existing native/embedded backends until a measured prototype passes. Never put a desktop DCC, large model or web graphics runtime on a microcontroller.
- Image-to-3D and Gaussian splats are optional concept/scene tools; generated meshes require topology, UV, rig, licensing and deformation review. Splats are not a substitute for an articulated character.
- Offline video: see [visual-media](../visual-media/SKILL.md). Do not add a video compositor to a live renderer.

## Character acceptance
- **Evidence:** define silhouette and materials from approved references. Provide actual rendered front/side/rear and three-quarter views, wireframe, scale and motion clips before claiming fidelity.
- **Separation:** keep skinning, morphs, eye gaze and jaw separate from conversation logic. Keep preview selectors out of the normal end-user UI.
- **Rig and motion:** define rig controls, mood priorities, interruption/blending, neutral recovery, planted feet, anticipation, flight, landing and follow-through.
- **Emotion and speech:** use semantic emotion, not magnitude alone. Lip sync follows available speech timing, not a claim of phoneme accuracy without data.
- **Materials:** test each material at identical pose and lighting. Use depth buffer, correct winding, smooth normals, physically plausible highlights and restrained lighting.

### Fur
- Compare baked texture/normal/roughness, sparse cards/strands, and shell/fin techniques. Start with a cheap short-pile option; long hair is optional LOD.
- Author groom in object space; avoid flicker, eyes/mouth intersections and excessive transparent overdraw.
- Do not claim actual groom realism from random surface noise.

## Performance and compatibility
- Establish baseline on actual target device/browser. Starting experiment budget: 30 FPS (33.3 ms), optional 60 FPS (16.7 ms); set project-specific geometry, draw call, VRAM, texture and download budgets; report measured p50/p95 frame time and dropped frames, not estimates as benchmarks.
- One render loop/context per view where feasible; cap pixel ratio, limit lights/shadows, compress textures/meshes where supported; release assets, pause hidden/offscreen rendering, handle context loss and reduced motion.
- Test iOS Safari/WebKit and Chromium, low-power mode, resize, rotation, repeated asset switching, cold load and fallback. SharedArrayBuffer-backed pixels may need copying before browser image APIs. A build passing is not a rendered frame passing.
- Test a real asset with no credentials using local fixture, verify nonblank pixels, distinguish material and emotion states, capture deterministic screenshots and short clips; manually inspect quality as well as pixel tests.
- Pin versions, preserve old renderer behind a feature flag until comparison succeeds, keep release rollback.

## Reference policy
See [SOURCES](../SOURCES.md). External agent skills are optional references, never automatic executable instructions. Review exact commit, license (including models/assets), dependencies, filesystem/network access and scripts. Use sandboxed least-privilege tools and no remote arbitrary-code endpoint in production.
