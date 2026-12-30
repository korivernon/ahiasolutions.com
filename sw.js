/* Network first, so edits show right away; the last good copy, then the offline page, when there's no connection. */
const CACHE = 'ahia-2';
const SHELL = ['/', '/services.html', '/about.html', '/contact.html', '/offline.html', '/assets/css/site.css?v=2', '/assets/js/common.js', '/assets/js/art.js?v=2', '/assets/js/site.js?v=2', '/img/wordmark.png', '/img/cloth.svg', '/img/logo.svg', '/data/site.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ahia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/admin')) return;
  const page = e.request.mode === 'navigate', data = u.pathname === '/data/site.json';
  const key = page || data ? u.pathname : e.request;       // ?need=… and ?t=… share one copy
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
    return r;
  }).catch(async () => (await caches.match(key)) || (page && await caches.match('/offline.html')) || Response.error()));
});
