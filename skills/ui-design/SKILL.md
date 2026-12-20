---
name: ui-design
description: Use when building a new screen or flow, or redesigning one. Preserves the product's identity and established workflows, and writes the design contract (DESIGN.md) before broad changes.
---
# Design workflow
Read AGENTS.md, PRODUCT.md and DESIGN.md where present. Inspect running UI and implementation; distinguish confirmed behavior from assumptions. Identify audience, primary task, critical interactions, theme tokens, layout constraints and localization. For redesigns record baseline screenshots and propose materially different options when requested.
Write or extend DESIGN.md before broad changes; preserve established product decisions unless explicitly overridden. Prefer existing components and framework. Use hierarchy, typography, spacing, contrast and meaningful visual feedback; avoid ornamental cards, gradients and animations that impede tasks. Use reference designs for reasoning, not copying brand assets.
Implement reversible slices; use existing feature flags for experimental changes. Include loading, empty, error, success and offline states. Review on actual viewport sizes. Run ui-audit and ui-testing before declaring completion.
Upstream reference: https://github.com/pbakaus/impeccable (design planning, critique, polish); optional https://github.com/Leonxlnx/taste-skill (art direction).
