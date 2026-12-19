export async function checkUiVersion({current, url, fetcher = globalThis.fetch, onUpdate = () => {}}) {
  let remote;
  try {
    const target = new URL(url, globalThis.location?.href ?? 'https://localhost/');
    target.searchParams.set('_version_check', String(Date.now()));
    const response = await fetcher(target.href, {cache:'no-store', credentials:'same-origin'});
    if (!response.ok) return {status:'unavailable'};
    remote = await response.json();
    if (typeof remote.ui !== 'string' || !remote.ui || typeof current.ui !== 'string') return {status:'unavailable'};
  } catch { return {status:'unavailable'}; }
  const changed = remote.ui !== current.ui || (typeof remote.build === 'string' && typeof current.build === 'string' && remote.build !== current.build);
  if (changed) { onUpdate(remote); return {status:'update', remote}; }
  return {status:'current', remote};
}
