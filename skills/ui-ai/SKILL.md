---
name: ui-ai
description: "Use when designing or changing UI for AI features: streaming responses, queued or running jobs, progress, cancellation, errors or agent status dashboards."
---
# AI interaction design
- **States:** model idle, queued, running, streaming, completed, cancelled, retryable failure and permanent failure explicitly.
- **Progress:** show real progress only when measurable; otherwise use indeterminate feedback. Display source and timestamps where useful.
- **Control:** preserve user input and allow safe cancellation and retry.
- **Privacy:** do not expose private model traces or credentials; use concise operational summaries.
- **Architecture:** keep presentation decoupled from backend requests and existing contracts.
- **Accessibility:** use semantic updates for screen readers, avoid announcing every token, and provide stable scroll behavior.
- **Agent dashboards:** distinguish worker health, task progress, actual elapsed time and estimated remaining time.

Reference: https://affectui.com (AI interaction patterns; verify licensing for any component reuse). Do not migrate to React solely for this library.
