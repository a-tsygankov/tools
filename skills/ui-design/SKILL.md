---
name: ui-design
description: Use when building a new screen or flow, or redesigning an existing one.
---
# Design workflow
1. **Read:** AGENTS.md, PRODUCT.md and DESIGN.md where present. Inspect running UI and implementation; distinguish confirmed behavior from assumptions.
2. **Identify:** audience, primary task, critical interactions, theme tokens, layout constraints and localization. For redesigns record baseline screenshots and propose materially different options when requested.
3. **Write the contract:** write or extend DESIGN.md before broad changes; preserve established product decisions unless explicitly overridden.
4. **Design:** prefer existing components and framework. Use hierarchy, typography, spacing, contrast and meaningful visual feedback; avoid ornamental cards, gradients and animations that impede tasks. Use reference designs for reasoning, not copying brand assets.
5. **Implement:** work in reversible slices; use existing feature flags for experimental changes. Include loading, empty, error, success and offline states.
6. **Review:** check actual viewport sizes. Run [ui-audit](../ui-audit/SKILL.md) and [ui-testing](../ui-testing/SKILL.md) before declaring completion.

Upstream reference: https://github.com/pbakaus/impeccable (design planning, critique, polish); optional https://github.com/Leonxlnx/taste-skill (art direction).
