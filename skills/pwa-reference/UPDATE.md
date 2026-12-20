# Default PWA update mechanism

Use this as the default way an installed PWA picks up a new release. Adapt an existing mechanism rather than replace it. When the worker script (or a script it imports) is byte-different for every release, including rollbacks, this mechanism is the network-only update check that [release-engineering](../release-engineering/SKILL.md) requires. Otherwise add the `version.json` check from [README.md](README.md) as well.

Reference implementation: `site/pwa.js`, `scripts/sw.template.js` and `scripts/test_pwa.mjs` in a-tsygankov/recipes (PR #10).

## Behaviour

1. **Register without the HTTP cache.** `navigator.serviceWorker.register("./sw.js", {updateViaCache: "none"})` so the browser always fetches the worker script (and its imports) from the network.
2. **Check for updates often.** Call `registration.update()` at startup, on `visibilitychange` to visible, on `online`, on `pageshow` (bfcache return) and every 15 minutes while visible. Skip the call when offline or hidden, and swallow its errors: a failed check must never block the app; the next trigger retries.
3. **Let the new worker wait.** The worker's `install` handler precaches the release atomically (`cache.addAll`, version-specific cache name) and does **not** call `skipWaiting()`. Open tabs keep running the old release with a consistent cache.
4. **Offer, don't force.** When a worker reaches `installed` *and* `navigator.serviceWorker.controller` exists, show a non-blocking banner: "A new version is available" with **Reload** and **Dismiss**. Also check `registration.waiting` right after registration, so a worker that finished installing in an earlier visit is offered too.
5. **No banner on first install.** Without a controller there is nothing to replace; the first worker activates silently.
6. **Activate only on tap.** Reload posts `{type: "SKIP_WAITING"}` to the waiting worker; the worker's `message` handler calls `self.skipWaiting()`. No other code path activates a waiting worker. If the worker is no longer `installed` (another tab already activated it), just `location.reload()`.
7. **Reload once, in the tab that asked.** Set a `reloading` flag on tap; in `controllerchange` reload only when the flag is set. This prevents reload loops and keeps unsaved work in other tabs. Those tabs show the banner again instead, so the reader decides when to reload.
8. **Clean up on activate.** Delete only this app's older caches (match a scope-specific prefix), then `clients.claim()`.
9. **Respect the UI.** The banner uses `role="status"`, is localized (follow the document `lang`), sits above safe areas (`env(safe-area-inset-bottom)`), stays hidden in print, and never covers primary controls permanently. Dismiss hides it for the current page only.

## Page script

```js
if ("serviceWorker" in navigator) {
  const sw = navigator.serviceWorker;
  let waiting, reloading = false;

  sw.addEventListener("controllerchange", () => {
    if (reloading) location.reload();
    else showBanner(); // another tab activated the release; let this reader choose
  });

  const offer = worker => { waiting = worker; showBanner(); };

  // Wire the banner's Reload button to this.
  function reloadToUpdate() {
    reloading = true;
    if (waiting && waiting.state === "installed") waiting.postMessage({type: "SKIP_WAITING"});
    else location.reload();
  }

  sw.register("./sw.js", {updateViaCache: "none"}).then(registration => {
    const watch = worker => worker.addEventListener("statechange", () => {
      if (worker.state === "installed" && sw.controller) offer(worker);
    });
    if (registration.waiting && sw.controller) offer(registration.waiting);
    if (registration.installing) watch(registration.installing);
    registration.addEventListener("updatefound", () => watch(registration.installing));

    const check = () => {
      if (document.visibilityState === "visible" && navigator.onLine) {
        registration.update().catch(() => {});
      }
    };
    check();
    document.addEventListener("visibilitychange", check);
    window.addEventListener("online", check);
    window.addEventListener("pageshow", check);
    setInterval(check, 15 * 60 * 1000);
  }).catch(error => console.warn("Service worker unavailable", error));
}
```

`showBanner()` creates the banner once, reuses it afterwards, and un-hides it. If the app has unsaved state (drafts, queues, running jobs), the Reload handler asks before calling `reloadToUpdate()`.

## Service worker

```js
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  // No skipWaiting() here: the page offers a reload.
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});
```

Keep the message type `SKIP_WAITING` across apps so the contract is the same everywhere.

## Tests

Cover these with a real browser (Playwright) against two builds of the app served at its real subpath:

- First install takes control with no banner.
- A failed or partial release (precache fails) ends `redundant` and shows no banner.
- A good release ends `installed` and shows the banner; in-page state is intact.
- A second tab opened while the worker waits still runs the old release and shows the banner.
- Dismiss hides the banner; Reload in one tab loads the new release there only.
- The other tab is not reloaded, keeps its state and shows the banner again; its Reload then loads the new release.
- Old caches of this app are removed after activation; other apps' caches remain.
- Offline launch after the update serves the new release.

Also test on iOS Safari and as an installed standalone app, as [release-engineering](../release-engineering/SKILL.md) requires.
