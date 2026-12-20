#!/usr/bin/env node
// Export an Onshape Part Studio as STL or 3MF, once per configuration.
// No dependencies. Node 18+ (global fetch).
//
// Usage:
//   node onshape/export-mesh.mjs <part-studio-url> [out-dir] [--format stl|3mf] [--config "<paramId>=3+mm"]...
//
// STL uses the synchronous export (307 redirect). 3MF uses the asynchronous
// translations endpoint: start, poll until DONE, download the result.
//
// Keys come from ONSHAPE_ACCESS_KEY / ONSHAPE_SECRET_KEY, or from the JSON file in
// ONSHAPE_KEYS_FILE ({"accessKey": "...", "secretKey": "..."}). The keys are never printed.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const API = 'https://cad.onshape.com/api/v6';

async function loadKeys() {
  let { ONSHAPE_ACCESS_KEY: accessKey, ONSHAPE_SECRET_KEY: secretKey, ONSHAPE_KEYS_FILE: file } = process.env;
  if ((!accessKey || !secretKey) && file) {
    ({ accessKey, secretKey } = JSON.parse(await readFile(file, 'utf8')));
  }
  if (!accessKey || !secretKey) {
    throw new Error('Set ONSHAPE_ACCESS_KEY and ONSHAPE_SECRET_KEY, or ONSHAPE_KEYS_FILE.');
  }
  return 'Basic ' + Buffer.from(`${accessKey}:${secretKey}`).toString('base64');
}

// https://cad.onshape.com/documents/<did>/w/<wid>/e/<eid>  (w, v or m)
export function parseUrl(url) {
  const m = /documents\/([0-9a-f]{24})\/([wvm])\/([0-9a-f]{24})\/e\/([0-9a-f]{24})/.exec(url);
  if (!m) throw new Error(`Not an Onshape element URL: ${url}`);
  const [, did, wvm, wvmid, eid] = m;
  return { did, wvm, wvmid, eid };
}

// Synchronous STL export answers 307; the redirect must be followed by hand with auth.
async function getStl(auth, { did, wvm, wvmid, eid }, configuration) {
  const q = new URLSearchParams({ mode: 'binary', grouping: 'true', units: 'millimeter', scale: '1' });
  if (configuration) q.set('configuration', configuration);
  let url = `${API}/partstudios/d/${did}/${wvm}/${wvmid}/e/${eid}/stl?${q}`;
  for (let hop = 0; hop < 3; hop++) {
    const res = await fetch(url, { headers: { Authorization: auth, Accept: '*/*' }, redirect: 'manual' });
    if (res.status === 307 || res.status === 302) { url = res.headers.get('location'); continue; }
    if (!res.ok) throw new Error(`STL export failed: HTTP ${res.status} ${await res.text()}`);
    return Buffer.from(await res.arrayBuffer());
  }
  throw new Error('Too many redirects');
}

async function api(auth, method, path, body) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: auth, Accept: 'application/json', 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path}: HTTP ${res.status} ${await res.text()}`);
  return res;
}

// Async translation. formatName must match GET /translations/translationformats.
async function get3mf(auth, { did, wvm, wvmid, eid }, configuration) {
  const body = { formatName: '3MF', storeInDocument: false, translate: true };
  if (configuration) body.configuration = configuration;
  const start = await (await api(auth, 'POST', `/partstudios/d/${did}/${wvm}/${wvmid}/e/${eid}/translations`, body)).json();
  let t = start;
  for (let wait = 1000; t.requestState === 'ACTIVE'; wait = Math.min(wait * 2, 10000)) {
    await new Promise((r) => setTimeout(r, wait));
    t = await (await api(auth, 'GET', `/translations/${start.id}`)).json();
  }
  if (t.requestState !== 'DONE') {
    throw new Error(`3MF translation ${t.requestState}: ${t.failureReason ?? 'no reason given'}. ` +
      'Check the format name with GET /api/v6/translations/translationformats.');
  }
  const fid = t.resultExternalDataIds?.[0];
  if (!fid) throw new Error('3MF translation finished without a result file');
  const res = await fetch(`${API}/documents/d/${did}/externaldata/${fid}`, { headers: { Authorization: auth, Accept: '*/*' } });
  if (!res.ok) throw new Error(`3MF download failed: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  const args = process.argv.slice(2);
  const configs = [];
  const pos = [];
  let format = 'stl';
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--config') configs.push(args[++i]);
    else if (args[i] === '--format') format = String(args[++i]).toLowerCase();
    else pos.push(args[i]);
  }
  if (!pos[0] || !['stl', '3mf'].includes(format)) {
    console.error('Usage: export-mesh.mjs <part-studio-url> [out-dir] [--format stl|3mf] [--config "<paramId>=value"]...');
    process.exit(2);
  }
  const ids = parseUrl(pos[0]);
  const outDir = pos[1] ?? format;
  const auth = await loadKeys();
  await mkdir(outDir, { recursive: true });
  for (const cfg of configs.length ? configs : [undefined]) {
    const data = format === '3mf' ? await get3mf(auth, ids, cfg) : await getStl(auth, ids, cfg);
    const name = cfg ? cfg.replace(/[^\w.-]+/g, '_') : 'default';
    const file = join(outDir, `${ids.eid}-${name}.${format}`);
    await writeFile(file, data);
    console.log(`${file}  ${data.length} bytes`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => { console.error(e.message); process.exit(1); });
}
