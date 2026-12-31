// Mặc gì hiện nấy: mỗi món trang bị là một lớp trong suốt, chồng lên nhau thành một hình rồi giữ lại dùng nhiều lần.
{
const V = window.Ve, M = window.LOP, OK = Object.keys(window.Luat.SETS), wore = new Map();
const no = it => it.b && OK.includes(it.b) ? 5 + OK.indexOf(it.b) : it.r + 1; // 1..4 theo phẩm, 5..12 theo bộ
const lookOf = st => { const e = st.eq, l = { her: st.hero, w: e[0] ? `w${e[0].w}.${no(e[0]) - 1}` : st.hero ? 'w9.0' : '', b: e[1] ? no(e[1]) : 0, h: e[2] ? no(e[2]) : 0, f: e[3] ? no(e[3]) : 0 }; l.key = [l.her, l.w, l.b, l.h, l.f].join('_'); return l; };
const body = new DOMMatrix().translate(0, 52).scale(.93, .8).translate(0, -52), un = body.inverse();
/* F: cạnh khung hình; s: 1 là dáng vung tay */
function wear(l, F = 720, s = 0) {
  const key = l.key + '|' + F + s, old = wore.get(key); if (old) return old;
  const small = F <= 240, need = small ? ['gs'] : ['gb' + l.b, 'gh', 'gf', ...(l.w ? ['gw'] : [])], im = need.map(V.get); if (im.some(i => !i)) return null;
  const a = document.createElement('canvas'); a.width = a.height = F; const c = a.getContext('2d'), u = F / 520; c.imageSmoothingQuality = 'high';
  const n0 = l.her ? 12 : 0, n1 = l.her ? 6 : 0, la = s ? n0 * .3 + 74 : n0, ra = s ? n1 - 14 : n1, lean = s ? -7 : 0;
  const fr = new DOMMatrix().scale(u).translate(200, 150).scale(-1, 1), inv = fr.inverse(), whole = new DOMMatrix().translate(0, 318).rotate(lean).scale(l.her ? .94 : 1, 1).translate(0, -318);
  const arm = (deg, x) => body.multiply(new DOMMatrix().translate(x, 82).rotate(deg).translate(-x, -82)).multiply(un);
  const put = (name, m) => { const f = small ? 'gs' : name[0] === 'b' ? 'gb' + l.b : name[0] === 'w' ? 'gw' : name[0] === 'f' ? 'gf' : 'gh', r = M[f][name]; if (!r) return; c.setTransform(fr.multiply(m ? whole.multiply(m) : whole).multiply(inv)); const z = F / (small ? 240 : 720); c.drawImage(V.get(f), r[0], r[1], r[2], r[3], r[4] * z, r[5] * z, r[2] * z, r[3] * z); };
  const B = 'b' + l.b + '.', K = (l.h ? 'm' : 'k') + l.her, A = arm(la, -36);
  put(B + 'cape'); put(K + '.back'); put(B + 'back'); put('f' + l.f); put(B + 'front'); if (l.w) put(l.w, A); put(B + 'al', A); put(B + 'ar', arm(ra, 38)); put(B + 'top'); put(K + '.face'); if (l.h) put('h' + l.h);
  a.key = key; if (wore.size > 16) wore.delete(wore.keys().next().value); wore.set(key, a); return a;
}
const full = (cv, l) => { const go = () => { const i = wear(l, 720); if (!i || !cv.isConnected) return !!i; cv.width = cv.height = 220; const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(i, -5, 0, 222, 222); return true; }; let n = 0; const f = () => { if (!go() && n++ < 40) setTimeout(f, 150); }; f(); };
V.get('gs'); V.get('mon'); Object.assign(V, { mon: it => it.s === 4 ? it.b && OK.includes(it.b) ? [4 + OK.indexOf(it.b), 7] : [it.r, 7 + (it.k || 0)] : [no(it) - 1, it.s ? it.s + 3 : it.w], lookOf, wear, fullLook: full });
}
