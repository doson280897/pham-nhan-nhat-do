/* chơi được khi mất mạng, mở lại nhanh. Code luôn hỏi mạng trước nên không bao giờ kẹt bản cũ;
   ảnh lấy bản đã có ngay rồi âm thầm tải bản mới cho lần sau. Nhạc và lời nói để trình duyệt tự lo. */
const KHO = 'pn-1', GOC = new URL('./', self.location).href;
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pn-') && x !== KHO).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || !u.href.startsWith(GOC) || u.search || q.headers.has('range') || u.pathname.includes('/am/')) return;
  const cat = r => { if (r && r.status === 200 && r.type === 'basic') { const b = r.clone(); caches.open(KHO).then(c => c.put(q.url, b)).catch(() => {}); } return r; };
  if (/\.(webp|jpg|png|woff2)$/.test(u.pathname)) { e.respondWith(caches.open(KHO).then(c => c.match(q.url)).then(o => { const m = fetch(q).then(cat); if (!o) return m; e.waitUntil(m.catch(() => {})); return o; })); return; }
  e.respondWith(fetch(q).then(cat).catch(() => caches.open(KHO).then(c => c.match(q.url)).then(o => o || (q.mode === 'navigate' ? caches.open(KHO).then(c => c.match(GOC)) : null) || Response.error())));
});
