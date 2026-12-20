import test from 'node:test';
import assert from 'node:assert/strict';
import {checkUiVersion, compareVersions, watchUiVersion} from './version-check.mjs';

const current = {ui: '1.2.3', build: 'abc'};
const serve = remote => async (url, opts) => {
  assert.equal(opts.cache, 'no-store');
  assert.ok(url.includes('_version_check='));
  return {ok: true, json: async () => remote};
};
const run = remote => checkUiVersion({current, url: 'https://example.test/version.json', fetcher: serve(remote)});

test('same build', async () => assert.equal((await run(current)).status, 'current'));
test('new or rolled back release', async () => {
  assert.deepEqual(await run({ui: '1.2.4'}).then(r => [r.status, r.kind]), ['update', 'newer']);
  assert.deepEqual(await run({ui: '1.2.2'}).then(r => [r.status, r.kind]), ['update', 'rollback']);
  assert.equal((await run({ui: '1.10.0'})).kind, 'newer');
});
test('same version different build', async () => {
  const r = await run({ui: current.ui, build: 'xyz'});
  assert.deepEqual([r.status, r.kind], ['update', 'rebuild']);
});
test('non-numeric versions still compare', async () => assert.equal((await run({ui: '2026-12-20'})).kind, 'changed'));
test('offline', async () => assert.equal((await checkUiVersion({current, url: '/version.json', fetcher: async () => { throw Error('offline'); }})).status, 'unavailable'));
test('http error', async () => assert.equal((await checkUiVersion({current, url: '/version.json', fetcher: async () => ({ok: false})})).status, 'unavailable'));
test('malformed manifest', async () => {
  assert.equal((await run({})).status, 'unavailable');
  assert.equal((await run(null)).status, 'unavailable');
});
test('hanging request times out instead of blocking', async () => {
  const fetcher = (url, {signal}) => new Promise((_, reject) => signal.addEventListener('abort', () => reject(Error('aborted'))));
  const r = await checkUiVersion({current, url: '/version.json', fetcher, timeoutMs: 20});
  assert.equal(r.status, 'unavailable');
});
test('compareVersions', () => {
  assert.equal(compareVersions('1.9.0', '1.10.0'), -1);
  assert.equal(compareVersions('2.0', '2.0.0'), 0);
  assert.equal(compareVersions('1.0.0-beta', '1.0.0'), null);
});

function fakeEnv() {
  const store = new Map();
  const listeners = {};
  const on = (name, fn) => { (listeners[name] ??= new Set()).add(fn); };
  const off = (name, fn) => listeners[name]?.delete(fn);
  return {
    storage: {getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: k => store.delete(k)},
    target: {addEventListener: on, removeEventListener: off},
    doc: {visibilityState: 'visible', addEventListener: on, removeEventListener: off},
    fire: name => [...(listeners[name] ?? [])].forEach(fn => fn()),
    listeners,
  };
}

test('watch: checks on start, foreground and reconnect, one at a time', async () => {
  const env = fakeEnv();
  let calls = 0;
  const fetcher = async () => { calls++; return {ok: true, json: async () => current}; };
  const w = watchUiVersion({current, url: '/version.json', fetcher, ...env, isOnline: () => true});
  env.fire('online'); // joins the in-flight startup check
  await w.check();
  assert.equal(calls, 1);
  env.fire('visibilitychange');
  await w.check();
  assert.equal(calls, 2);
  env.doc.visibilityState = 'hidden';
  assert.equal((await w.check()).status, 'skipped');
  w.stop();
  assert.equal(env.listeners.online.size, 0);
});

test('watch: offline never blocks or offers an update', async () => {
  const env = fakeEnv();
  let offered = 0;
  const w = watchUiVersion({current, url: '/version.json', fetcher: serve({ui: '9.9.9'}), ...env, isOnline: () => false, onUpdate: () => offered++});
  assert.equal((await w.check()).status, 'unavailable');
  assert.equal(offered, 0);
});

test('watch: same mismatch after an update reload is reported as stuck, not looped', async () => {
  const env = fakeEnv();
  const remote = {ui: '1.2.4', build: 'def'};
  const updates = [], stuck = [];
  const opts = {current, url: '/version.json', fetcher: serve(remote), ...env, isOnline: () => true,
    onUpdate: r => updates.push(r), onStuck: r => stuck.push(r)};
  const first = watchUiVersion(opts);
  await first.check();
  assert.equal(updates.length, 1);
  first.markUpdateReload(remote); // app reloads here
  const second = watchUiVersion(opts); // page came back with the old bundle
  assert.equal((await second.check()).status, 'stuck');
  assert.equal(updates.length, 1);
  assert.equal(stuck.length, 1);
});

test('watch: guard clears once the running version matches', async () => {
  const env = fakeEnv();
  env.storage.setItem('ui-update-reload', '1.2.3+abc');
  const w = watchUiVersion({current, url: '/version.json', fetcher: serve(current), ...env, isOnline: () => true});
  assert.equal((await w.check()).status, 'current');
  assert.equal(env.storage.getItem('ui-update-reload'), null);
});
