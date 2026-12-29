// Behält die Bilder der Startseite. Die Nummer hinter ?v= stammt aus dem Inhalt: neues Bild, neue Nummer, neu geladen.
const LAGER = 'bilder-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.includes('/bilder/') || !u.searchParams.has('v')) return;
  e.respondWith(caches.open(LAGER).then(async lager => {
    const da = await lager.match(u.href);
    if (da) return da;
    const neu = await fetch(e.request);
    if (neu.status === 200) {
      for (const alt of await lager.keys()) if (new URL(alt.url).pathname === u.pathname) await lager.delete(alt);
      await lager.put(u.href, neu.clone());
    }
    return neu;
  }));
});
