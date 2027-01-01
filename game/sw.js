/* chơi được khi mất mạng, mở lại nhanh. Code luôn hỏi mạng trước nên không bao giờ kẹt bản cũ.
   Ảnh cất kèm dấu của nó trong anh.json (thu/day-len.sh ghi): dấu đổi thì tải bản mới ngay lần đó, không đổi thì khỏi tải lại,
   nên ảnh ghép và tọa độ cắt trong code luôn đi cùng nhau. Nhạc và lời nói cũng cất theo dấu như ảnh. */
const KHO = 'pn-1', GOC = new URL('./', self.location).href, SO = GOC + 'anh.json'; let so = null;
const docSo = () => { const cu = caches.open(KHO).then(c => c.match(SO)).then(r => r ? r.json() : {}).catch(() => ({}));
  const moi = fetch(SO, { cache: 'no-cache' }).then(async r => { if (!r.ok) throw 0; const c = await caches.open(KHO); await c.put(SO, r.clone()); return r.json(); });
  return Promise.race([moi, new Promise((_, x) => setTimeout(x, 4000))]).catch(() => cu); };
const anh = async (q, u) => { const c = await caches.open(KHO), t = decodeURIComponent(u.pathname.slice(new URL(GOC).pathname.length)), d = (await (so = so || docSo()))[t], k = u.href + '?' + (d || 0), o = await c.match(k); if (o && d) return o;
  try { const r = await fetch(u.href, { cache: 'no-cache' }); if (r.status === 200 && r.type === 'basic') { const b = r.clone(); c.keys(u.href, { ignoreSearch: true }).then(async l => { await c.put(k, b); if (d) for (const x of l) if (x.url !== k) c.delete(x); }).catch(() => {}); return r; } return o || r; }
  catch (e) { return o || await c.match(u.href, { ignoreSearch: true }) || Response.error(); } };
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pn-') && x !== KHO).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || !u.href.startsWith(GOC) || u.search && q.mode !== 'navigate' || q.headers.has('range') || u.pathname.endsWith('/tai.json')) return;
  if (q.mode === 'navigate') so = docSo(); // mỗi lần mở game hỏi lại sổ dấu ảnh
  if (/\.(webp|jpg|png|woff2)$/.test(u.pathname) || /\/(am|img)\//.test(u.pathname)) { e.respondWith(anh(q, u)); return; }
  const cat = r => { if (r && r.status === 200 && r.type === 'basic') { const b = r.clone(); caches.open(KHO).then(c => c.put(q.url, b)).catch(() => {}); } return r; };
  // hỏi lại máy chủ từng file code: bộ nhớ tạm của trình duyệt giữ bản cũ 10 phút, trộn file cũ với file mới là hỏng
  e.respondWith((q.mode === 'navigate' ? fetch(u.href, { cache: 'no-cache' }).then(r => r.redirected ? fetch(q) : r) : fetch(q, { cache: 'no-cache' })).then(cat).catch(() => caches.open(KHO).then(c => c.match(q.url, { ignoreSearch: true })).then(o => o || (q.mode === 'navigate' ? caches.open(KHO).then(c => c.match(GOC)) : null) || Response.error())));
});
