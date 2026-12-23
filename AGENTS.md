# Agent notes

This repository holds independent tools and the shared agent standards that other repositories adopt.

- `skills/`: shared agent skills and release rules. Start at [skills/README.md](skills/README.md); adopting repositories copy the block in [skills/ADOPTING.md](skills/ADOPTING.md).
- `sim-ui/`: the shared interface of device simulators (TypeScript); see its README. Projects copy its built files, so raise its version with every visible change.
- `pr-mermaid-diagrams/`: reusable GitHub workflow; see its README and CHANGELOG.
- `VM-configurator/`, `litellm-gateway/`: local machine setup scripts.

## Changing shared skills
- These rules are read by agents in other repositories. Keep them generic; product-specific details belong in the adopting repository.
- Run `node skills/scripts/check-skills.mjs` and `node --test skills/pwa-reference/version-check.test.mjs` before opening a PR. CI runs both.
- Documentation-only changes need no version bump. `pr-mermaid-diagrams` has its own version and CHANGELOG.
- If the adoption block in ADOPTING.md changes, bump its revision and say in the PR which adopting repositories still need the new block.
- Record upstream references and their review status in skills/SOURCES.md; never vendor or execute third-party code without review.

## Workflow
Work on a branch and open a pull request. Commit, push and merge only when the owner asks.
