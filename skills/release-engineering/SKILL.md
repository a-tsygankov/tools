---
name: release-engineering
description: Use before changing anything that ships (UI/PWA, API worker, service, firmware, schema, data format) or a CI workflow's triggers, and before any merge or deploy. Covers independent module versions, PWA update checks, CI triggers, safe rollout and deployment evidence.
---
# Precedence
The user's request in the current conversation, then the repository's AGENTS.md and CI gates, then this skill. Where the repository is stricter, it wins; this skill never loosens a local gate. Report a conflict instead of silently picking one.

# 1. Module versions
Before editing, list the deployable modules and the file that is the source of truth for each version (package.json, a version constant, a manifest, a migration folder). Typical modules: UI/PWA, API worker, local service, background worker, shared library, firmware, protocol, model/data format, database schema.

- Version each module independently. Do not synchronize versions merely because modules share a repository.
- Bump each changed module exactly once per release: patch for compatible fixes, minor for compatible features, major for breaking contracts. Schemas follow their existing migration numbering.
- Documentation-only, test-only and CI-only changes do not bump runtime versions.
- Keep package metadata, lockfile root metadata, runtime diagnostics, manifest and generated release metadata consistent within each module.
- Record the commit SHA or build ID alongside module versions.
- Schema version tracks actual migrations, not UI releases. Never fabricate a migration. Additive event fields may follow an established backward-compatible format policy.
- Preserve existing versioning hooks and CI gates; extend them where missing.

# 2. PWA contract
**Applies to** browser-facing UIs intended for repeated use. **Exempt:** native firmware, CLIs, headless workers, one-off pages, and local-only tools (never expose a local tool to the network just to make it installable).

## Installable
Manifest with stable `id`, `start_url`, `scope`, `display`, icons including 192 and 512 (and maskable where suitable); HTTPS or localhost; service worker scoped to the app; offline shell where appropriate; visible UI version somewhere the user can find it (about box, footer, settings).

## Update check (network-only)
Check on every startup, on return to the foreground and on reconnect. Either of these satisfies the check:

1. **Service worker update** ([UPDATE.md](../pwa-reference/UPDATE.md), the default): `register(..., {updateViaCache: "none"})` plus `registration.update()` on those triggers, where the worker script (or a script it imports) is byte-different for every release, including rollbacks. The browser then fetches it from the network and compares it for you.
2. **Version manifest** ([version-check.mjs](../pwa-reference/version-check.mjs)): fetch a same-origin `version.json` with `cache: "no-store"` and compare the bundled UI version/build with the deployed one. Required when there is no service worker, or when the worker script does not change on every release.

Either way: compare the UI version/build, not the API version. The service worker must pass the version manifest and its own script to the network, and hosting must not cache them stale. Rollbacks must be recognized as updates. Offline or failed checks must not block launch or imply success.

## Applying an update
- Show "update available"; do not force a reload. Preserve unsaved work, queues and running jobs: reload at a safe boundary or after explicit confirmation.
- Activate a waiting worker only through the shared `SKIP_WAITING` message contract, reload once in the tab that asked.
- Detect a repeated identical mismatch after a reload and stop offering; show that the update could not be applied (`watchUiVersion` does this).

## Caching
Version-specific cache names; network-first navigation; immutable hashed assets. Never cache authentication, private API responses or writes. Clean up only this app's caches. Publish assets before the version manifest, or deploy atomically. Never forcibly clear localStorage or IndexedDB.

# 3. Validation
Test, and record which were actually run:
- fresh install; old client to new build; rollback
- offline launch; reconnect
- update during unsaved work; multiple tabs; scope isolation from other apps on the origin
- iOS Safari and installed standalone, separately

Emulation is not a device test. Record physical-device limitations as unverified, not as passed.

## CI triggers
A GitHub Actions workflow with both `pull_request` and an unfiltered `push` runs twice for every commit pushed to a branch with an open pull request. Let `pull_request` test branches and limit `push` to the default branch, where it tests the merged result. Keep the same `paths` filter, if any, on both:

```yaml
on:
  pull_request:
    paths: ['app/**']
  push:
    branches: [main]
    paths: ['app/**']
```

Trade-off: a branch without a pull request gets no CI on push. Add `workflow_dispatch` if manual runs are wanted.

# 4. Merge and deploy
- Use the existing CI and branch protections. Do not merge failures or bypass required checks.
- Inspect the diff and reconcile overlapping open branches before merging.
- Merge and deploy only when the owner has asked for it.
- A successful PR build is not evidence of production deployment. After deploy, fetch the live version manifest (or the live worker script) and confirm it shows the new version.

# Release record
Put this in the PR description or release notes:

```
Modules: ui 1.4.2 -> 1.4.3, api 2.1.0 (unchanged)
Build: <sha>
Migrations: none | <number>
Tests: <exact commands> -> <result>
Device checks: <what was run where> / unverified: <what was not>
Deploy: <job link> -> live version confirmed <yes/no, how>
```

# References
ui-design, ui-motion, ui-audit and ui-testing as appropriate; [PWA reference](../pwa-reference/README.md); [SOURCES.md](../SOURCES.md).
