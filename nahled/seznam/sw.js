// Stránka se seznamem se po prvním otevření uloží, takže v obchodě funguje i bez signálu.
// Část odkazu za # (samotný seznam) se sem ani na server nikdy nedostane.
const PAMET = 'ck-seznam-1';
self.addEventListener('install', e => { e.waitUntil(caches.open(PAMET).then(p => p.add('./')).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(o => {
    if (o.ok) { const kopie = o.clone(); e.waitUntil(caches.open(PAMET).then(p => p.put('./', kopie))); }
    return o;
  }).catch(() => caches.match('./')));
});
