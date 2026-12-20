# PWA reference
Adapt rather than replace an existing update mechanism.

- **Service worker updates** (default): [UPDATE.md](UPDATE.md) — waiting worker, reload banner, activate on tap.
- **Version manifest check**: [version-check.mjs](version-check.mjs) — use when there is no service worker, or the worker script does not change on every release. See [release-engineering](../release-engineering/SKILL.md) for when each applies.

## version-check.mjs
`checkUiVersion({current, url})` fetches a network-only `version.json` and compares it with the UI version bundled in executable code. It never throws and times out after 5 s; offline, HTTP errors and malformed manifests return `{status: "unavailable"}`. An update result carries `kind`: `newer`, `rollback`, `rebuild` (same version, different build) or `changed` (non-numeric versions).

`watchUiVersion({current, url, onUpdate, onStuck})` runs that check on startup, on return to the foreground, on `pageshow` and on reconnect, one at a time. Call `markUpdateReload(remote)` right before reloading to apply an update; if the page comes back with the same mismatch, `onStuck` is called instead of `onUpdate`, so the app never reloads in a loop.

```js
import {watchUiVersion} from "./version-check.mjs";
const BUNDLED = {ui: "1.2.3", build: "git-sha"}; // injected at build time
const watcher = watchUiVersion({
  current: BUNDLED,
  url: "./version.json",
  onUpdate: remote => showUpdateBanner(remote, () => {
    if (hasUnsavedWork() && !confirm("Reload and lose unsaved changes?")) return;
    watcher.markUpdateReload(remote);
    location.reload();
  }),
  onStuck: () => showNotice("The update could not be applied. Try again later."),
});
```

Example `version.json`: `{"ui":"1.2.3","build":"git-sha"}`

## Rules
- The UI version must be bundled in executable code, not read from the manifest used to check for updates.
- Publish the manifest atomically with the assets; a cache-first service worker must not intercept it.
- Serve the manifest with `Cache-Control: no-store`. Static hosts without header control rely on the cache-busting query the helper adds; verify the actual behaviour.
- Each app supplies its own icons, manifest scope, offline strategy, dirty-state guard and tests. Do not cache private API data.

## Tests
`node --test version-check.test.mjs` from this directory.
