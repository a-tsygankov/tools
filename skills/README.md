# Shared UI skills
Start with the target repository's AGENTS.md and DESIGN.md. User requests and existing product constraints override generic aesthetic preferences. Use these skills together, not as competing design systems.

| Skill | When to use |
|---|---|
| [ui-design](ui-design/SKILL.md) | New UI, redesign, product-specific design contract |
| [ui-motion](ui-motion/SKILL.md) | Interaction feedback, animation and visual effects |
| [ui-audit](ui-audit/SKILL.md) | Accessibility, responsive layout, performance and PWA review |
| [ui-testing](ui-testing/SKILL.md) | Reproducible browser and visual tests |
| [ui-research](ui-research/SKILL.md) | Reference research before proposing alternatives |
| [ui-ai](ui-ai/SKILL.md) | Streaming AI, progress, errors and agent status |
| [hardware-safety](hardware-safety/SKILL.md) | Code or commands that can move a real motor, servo or wheel, or act near a pet or child |

Workflow: inspect existing code and screenshots; identify constraints; make a small reversible prototype; polish; audit; test; review; merge/deploy only when authorized and verified. Maintain a handoff and journal with commits, commands, screenshots and remaining issues.

## Usage
Clone this repository, then instruct the agent to read the relevant SKILL.md files directly. No special skill loader required. For native skill installation use the agent's documented local skill directory; do not overwrite existing skills. No runtime dependencies are installed by this collection.

## Upstream
See [SOURCES.md](SOURCES.md) for external references and review status. These local skills are independently authored project guidance, not copies of third-party skills. No external MCP or installer is required.

## Mandatory release policy
All adopting repositories must follow [release-engineering](release-engineering/SKILL.md) for independent module versioning, PWA startup update checks, safe rollout and deployment evidence. See [PWA reference](pwa-reference/README.md) for an adaptable implementation.
