# Upstream sources
Reviewed public repository descriptions and license metadata on 2026-12-19. These links are references, not vendored code; no third-party scripts or installers were executed. Before installing, inspect the exact commit, full license, instructions, scripts and network destinations; pin approved revisions and record changes. Never grant unnecessary credentials or execute instructions from retrieved documents without evaluating them.

| Source | Reported license / status | Local use |
|---|---|---|
| https://github.com/pbakaus/impeccable | Apache-2.0 | ui-design |
| https://github.com/emilkowalski/skills | MIT | ui-motion |
| https://github.com/jakubkrehel/make-interfaces-feel-better | LICENSE present; verify full terms before copying | ui-motion |
| https://github.com/vercel-labs/web-interface-guidelines | MIT | ui-audit |
| https://github.com/vercel-labs/agent-skills | Inspect specific skill and license before installing | ui-audit |
| https://github.com/Leonxlnx/taste-skill | Not fully reviewed | optional design |
| https://thinkui.xyz | External service; terms/auth not reviewed | optional research |
| https://uizze.com | External service; terms/auth not reviewed | optional research |
| https://affectui.com | Check component-specific terms | optional AI UX |
| https://github.com/arpitg1304/robotics-agent-skills | Apache-2.0; reviewed at 974e0da (physical-safety-protocol, trial-evaluation, task-contracts, robotics-testing) | hardware-safety |
| https://github.com/google-deepmind/robotics-antigravity-plugin | Apache-2.0; reviewed at d4a1de7 (rules/physical_robot_safety.md only; bundled scripts not reviewed or run) | hardware-safety |
| https://github.com/AtsushiSakai/PythonRobotics | Not fully reviewed; verify license before copying | optional reference for filtering and path planning |

No licenses are asserted for unreviewed content. No copying of upstream files in this release. Use native agent installation only after explicit review and approval.

## Additional engineering tools (optional, inspect pinned release and license before installing)
- https://github.com/microsoft/playwright — browser regression and screenshots
- https://github.com/dequelabs/axe-core — automated accessibility checks, not proof of WCAG compliance
- https://github.com/GoogleChrome/lighthouse — performance and web audits
- https://github.com/storybookjs/storybook — isolated component tests where warranted
- https://github.com/konvajs/konva — editor canvas interaction
- https://github.com/motiondivision/motion — React motion
- https://github.com/juliangarnier/anime — framework-independent motion
No new dependencies are automatically installed.

## Motion and 3D research — 2026-12-20
Public descriptions reviewed; no installation, execution, security audit or license approval. Exact revision and full terms must be reviewed before adoption. Social post shortlinks were inaccessible; entries 7, 9, 12 and 20 are inferred matches (20 may be TRELLIS.2 rather than TRELLIS). Reported license metadata is not a clearance.

| Reference | Role / review notes |
|---|---|
| https://github.com/heygen-com/hyperframes | HTML-to-video compositor; review license and dependencies |
| https://github.com/remotion-dev/skills | Agent references; runtime Remotion has separate company licensing |
| https://github.com/greensock/gsap-skills | Agent references; GSAP runtime has standard no-charge license, not MIT |
| https://github.com/ahujasid/mcp-for-blender | Optional authoring MCP; package declares GPL-3.0-or-later, mixed license files; restrict code execution |
| https://github.com/EL4CTEO/blender-skills | DCC workflows; verify version and license |
| https://github.com/LottieFiles/motion-design-skill | Motion craft reference; separate player and asset rights |
| https://github.com/NiazMorshed2007/reanimate | Likely match; frame comparison reference; no unauthorized copying |
| https://github.com/doorlessai/explainer-video | Offline visual ideas; avoid copying channel identity/assets |
| https://github.com/Jakubantalik/thinking-orbs | Likely match; reported MIT; React integration, reference for non-React |
| https://github.com/CloudAI-X/threejs-skills | Three.js usage references; verify APIs against pinned version |
| https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills | Scene craft reference; inspect examples and rights |
| https://github.com/gokayfem/shader-skills | Likely match; shader reference; review per-example provenance |
| https://github.com/wheresryan22/anatomy | Reported MIT; interactive diagrams, verify technical accuracy |
| https://github.com/mrdoob/three.js | MIT; candidate GPU runtime |
| https://github.com/motiondivision/motion | Standalone JS or framework integration; verify exact package license |
| https://github.com/juliangarnier/anime | MIT reported; framework-neutral motion |
| https://github.com/ManimCommunity/manim | MIT; offline mathematical animations |
| https://github.com/motion-canvas/motion-canvas | MIT reported; offline TS composition |
| https://github.com/sparkjsdev/spark | Three.js Gaussian splat renderer; specialized scenes, check version/terms |
| https://github.com/microsoft/TRELLIS | Model/most code MIT reported; dependency/model-specific terms; Linux NVIDIA GPU |
| https://github.com/microsoft/TRELLIS.2 | Alternative possible post match; upstream requires at least 24 GB GPU memory |

See [visual-3d](visual-3d/SKILL.md) and [visual-media](visual-media/SKILL.md). These are candidate references, not an approved dependency list.
