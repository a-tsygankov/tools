---
name: ui-ai
description: Use when designing UI for AI features: streaming responses, queued or running jobs, progress, cancellation, errors and agent status dashboards.
---
# AI interaction design
Model explicit states: idle, queued, running, streaming, completed, cancelled, retryable failure, permanent failure. Show real progress only when measurable; otherwise use indeterminate feedback. Display source and timestamps where useful. Preserve user input and allow safe cancellation/retry. Do not expose private model traces or credentials; use concise operational summaries.
Keep presentation decoupled from backend requests and existing contracts. Use semantic updates for screen readers, avoid announcing every token, and provide stable scroll behavior. For agent dashboards distinguish worker health, task progress, actual elapsed time and estimated remaining time.
Reference: https://affectui.com (AI interaction patterns; verify licensing for any component reuse). Do not migrate to React solely for this library.
