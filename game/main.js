{
const L = window.Luat, T = window.Truyen, V = window.Ve, $ = q => document.querySelector(q);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY = 'daocun1';
let st = L.newState(), tab = 'ai', dt0 = 0, bagTab = 'do', mate = 'nguoi', B = null, acc = 0, sheetDo = null, pills = 0, cloud = null, bak = null, dirty = false, log = '';

/* ---------- lưu ---------- */
let ui = { dmg: 1, seen: {}, vl: { m: 80, s: 80, v: 80 } };
try { const o = JSON.parse(localStorage.getItem(KEY + 'ui')); if (o) ui = { map: Number.isInteger(o.map) ? o.map : null, rs: o.rs ? 1 : 0, fps: o.fps ? 1 : 0, net: Array.isArray(o.net) ? o.net : null, vl: Object.fromEntries(['m', 's', 'v'].map(k => [k, Number.isFinite(o.vl?.[k]) ? Math.min(100, Math.max(0, o.vl[k])) : k === 'v' && o.im ? 0 : 80])), dmg: o.dmg === 0 ? 0 : 1, seen: o.seen && typeof o.seen === 'object' ? o.seen : {}, thu: o.thu ? 1 : 0, tp: o.tp ? 1 : 0, av: Number.isInteger(o.av) ? o.av : 0 }; } catch {}
const saveUi = () => { try { localStorage.setItem(KEY + 'ui', JSON.stringify(ui)); } catch {} };
/* chế độ thử (ui.thu): chơi trên bản lưu riêng KEY+'thu', bản thật nằm yên và không đồng bộ gì cho tới khi quay về */
let fresh = true, real = null; const slot = () => ui.thu ? KEY + 'thu' : KEY;
try { const o = JSON.parse(localStorage.getItem(slot())); if (o) { st = L.clean(o); fresh = false; } else if (ui.thu) { st = L.testSave(); fresh = false; } } catch { try { const o = localStorage.getItem(slot()); if (o) localStorage.setItem(slot() + 'hong', o); } catch {} } // bản lưu đọc không được thì cất riêng, không để bản mới đè mất
/* giờ dùng cho mọi thứ tính theo ngày giờ: không bao giờ lùi; có mạng thì theo giờ mạng nếu máy lệch quá 10 phút */
let lech = 0; const nay = () => L.gio(st, Date.now() + lech);
const gioMang = () => Promise.race([fetch('ban.js?' + Date.now(), { cache: 'no-store' }).then(r => { const t = r.ok && Date.parse(r.headers.get('date')); if (!t) return; const x = t - Date.now(); lech = Math.abs(x) > 6e5 ? x : 0; if (!ui.thu) L.gioThat(st, t, ngay(t)); }).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
function save() { st.t = nay(); if (!ui.thu) { fresh = false; dirty = true; } try { localStorage.setItem(slot(), JSON.stringify(st)); } catch {} }
/* trong trận nhận gì cất ngay: cứ hai giây ghi một lần, trang bị ẩn hay đóng thì ghi ngay. Bản ghi có cộng cả rương còn trên đất */
let luuT = 0;
function luuTran(dt) { if ((luuT += dt) < 2) return; luuT = 0; st.t = nay(); if (!ui.thu) fresh = false; try { localStorage.setItem(slot(), JSON.stringify(B.cat())); } catch {} }
function luuAn() { if (!B || B.hold) return; let t = st.t; try { t = JSON.parse(localStorage.getItem(slot()))?.t ?? t; } catch {} if (t !== st.t) return; st.t = nay(); if (!ui.thu) { fresh = false; dirty = true; } luuT = 2; try { localStorage.setItem(slot(), JSON.stringify(B.cat())); } catch {} } // tab khác đã lưu bản mới hơn thì thôi
addEventListener('pagehide', luuAn);
function enterTest(lv) { if (!ui.thu) { save(); push(); real = JSON.stringify(st); ui.thu = 1; saveUi(); } const pt = st.path; st = L.testSave(lv, st.hero); if (pt > 0) { st.pf = 1; L.setPath(st, pt); st.pf = 0; } st.seen = Object.keys(T.scenes); save(); prevS = null; ui.seen = {}; }
function leaveTest() { let o = null; try { o = JSON.parse(localStorage.getItem(KEY)); } catch {} o ||= real && JSON.parse(real); ui.thu = 0; ui.map = null; saveUi(); fresh = !o; st = o ? L.clean(o) : L.newState(); dirty = false; prevS = null; if (!cloud) sync(); }
let pushing = false;
async function push() {
  if (!cloud || !dirty || pushing || ui.thu) return;
  pushing = true; dirty = false;
  try { await cloud.set(JSON.parse(JSON.stringify(st))); } catch { dirty = true; }
  pushing = false;
}
setInterval(push, 6000);
document.addEventListener('visibilitychange', () => document.hidden && push());
async function sync() { // bản sao trên tài khoản, để đổi máy hay xóa bộ nhớ trình duyệt vẫn còn
  try {
    const [db, user] = await Promise.all([window.claude?.use('db'), window.claude?.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const doc = db.doc('data/users/' + id + '/save'), old = db.doc('data/users/' + id + '/truoc'), s = await doc.get();
    if (ui.thu) return;
    if (s.metadata?.fromCache && !s.exists) return;
    if (s.exists) {
      const o = L.clean(s.data());
      if (!B && (fresh || o.t > st.t || (!st.wins && o.wins && !localStorage.getItem(KEY + 'old')))) { st = o; prevS = null; fresh = false; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} closeSheet(); draw(); if (!st.chosen) chooseSheet(); else if (st.path < 0) pathSheet(); }
      else if (o.t > st.t || o.lv > st.lv) return; // không ghi đè bản tiến xa hơn
    }
    cloud = doc; bak = old; if (s.exists && s.data().wins) bak.set(JSON.parse(JSON.stringify(s.data()))).catch(() => {}); if (!fresh) dirty = true;
  } catch {}
}
if (!ui.thu) sync();

/* ---------- âm thanh ---------- */
V.loi.off = () => !ui.vl.v || st.mute; const say1 = (k, must) => V.loi.moment(st.hero ? 'uyen' : 'han', k, must); V.am.mute = () => st.mute; V.am.im(!!st.mute);
// nhạc theo chỗ đang đứng: sảnh, map, trùm
const tune = () => (V.am.nen(B ? NEN[L.MAPS[B.map].id] : ''), V.am.nhac(!B ? 'sanh' : B.chief?.f.boss && !B.chief.dead ? 'boss' : NHAC[L.MAPS[B.map].id])).catch(() => {});
function beep(f0, f1, d, type = 'triangle', v = .12) {
  const AC = V.am.C; if (st.mute || !AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime;
  o.type = type; o.frequency.setValueAtTime(f0, n); o.frequency.exponentialRampToValueAtTime(f1, n + d);
  g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.001, n + d);
  o.connect(g).connect(V.am.out); o.start(n); o.stop(n + d);
}
const chime = a => a.forEach((x, i) => setTimeout(() => beep(x, x, .35, 'sine', .12), i * 90));

/* ---------- biểu tượng ---------- */
const I = {
  nghi: 'M8 5v14M16 5v14', cho: 'M3 9l2-5h14l2 5M3 9q0 3 3 3t3-3q0 3 3 3t3-3q0 3 3 3t3-3M5 12v8h14v-8M10 20v-5h4v5', can: 'M12 3v17M7 20h10M5 7h14M5 7l-3 6q3 3 6 0zM19 7l-3 6q3 3 6 0z', boc: 'M12 3a9 9 0 1 0 .01 0M12 7l4 5-4 5-4-5z',
  mu: 'M4 16q0-10 8-10t8 10zM2 16h20M12 6V3M8 16v3M16 16v3', giay: 'M8 3v10l-4 3v4h15q1-5-4-6V3zM8 7h7M4 18h15', bvat: 'M12 3l7 6-7 12L5 9zM5 9h14M12 3l-3 6 3 12 3-12z', cung: 'M6 3q13 2 13 9T6 21M6 3v18M3 12h17M17 9l3 3-3 3', giao: 'M4 20L15 9M14 10q0-5 6-6-1 6-6 6zM9 11l4 4',
  quat: 'M12 20L3 9q9-9 18 0zM12 20V5M12 20L7 6M12 20l5-14',
  don2: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  lui: 'M15 4l-8 8 8 8', loc: 'M3 5h18l-7 8v6l-4 2v-8z', nuot: 'M5 11h14l-1 8q-6 3-12 0zM3 11h18M12 9V2M9 6l3 3 3-3M9 17q0-2 3-4 3 2 3 4', tha: 'M9.500 7.500L12 5a4.200 4.200 0 0 1 6 6l-2.500 2.500M14.500 16.500L12 19a4.200 4.200 0 0 1-6-6l2.500-2.500M4 4l3 3M20 20l-3-3M9 3v2M3 9h2M15 21v-2M21 15h-2', lenh: 'M12 2q3 2 6 2v13q-2 4-6 5-4-1-6-5V4q3 0 6-2zM9 9h6M12 7v9M9.500 13h5',
  sen: 'M12 4q4 5 0 12-4-7 0-12zM12 16Q5 15 3 8q6 0 9 8M12 16q7-1 9-8-6 0-9 8M5 20h14', mat: 'M2 12q10-11 20 0-10 11-20 0zM12 9a3 3 0 1 0 .01 0', che: 'M2 12q10-11 20 0-10 11-20 0zM4 4l16 16', the: 'M12 2.500a2.500 2.500 0 1 0 .01 0M8 11q4-3 8 0l3 5M8 11l-3 5M9 11v5M15 11v5M3 20q9-6 18 0-9 2-18 0z', cuon: 'M7 4h12v13M7 4a2 2 0 0 0-2 2v12a3 3 0 0 0 3 3h11a2 2 0 0 0 2-2v-1H10v1a2 2 0 0 1-2 2M10 8h5M10 12h5', guom: 'M21 3l-6 1-8 9 4 4 9-8zM5 12l7 7M8 16l-5 5',
  sanh: 'M12 2v3M4 10q8 0 8-5 0 5 8 5M7 10v4M17 10v4M2 17q10 0 10-4 0 4 10 4M5 17v4h14v-4M10 21v-3h4v3', dong: 'M2 21q0-17 10-17t10 17zM8 21q0-8 4-8t4 8', duong: 'M6 3a3 3 0 1 0 .01 0M18 15a3 3 0 1 0 .01 0M9 6h6a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h7', rang: 'M12 9a3 3 0 1 0 .01 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', cot: 'M5 20V11M12 20V4M19 20v-6M2 20.500h20', len: 'M5 12l7-7 7 7M5 19l7-7 7 7', gop: 'M4 4l8 8 8-8M12 12v9', bo: 'M12 2l4.500 4.500L12 11 7.500 6.500zM6 12l4.500 4.500L6 21l-4.500-4.500zM18 12l4.500 4.500L18 21l-4.500-4.500z', phai: 'M12 2a10 10 0 1 0 .01 0M12 2q6 5 0 10t0 10M12 6.500v.01M12 17.500v.01', dan: 'M12 4a8 8 0 1 0 .01 0M8 12q0-4 4-4', ngoc: 'M6 3h12l4 6-10 12L2 9zM2 9h20M9 9l3 12 3-12', tim: 'M12 21Q2 14 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2q0 6-10 13z', so: 'M4 4h7q1 0 1 2 0-2 1-2h7v15h-7q-1 0-1 2 0-2-1-2H4zM12 6v13M7 8h2M7 12h2M15 8h2', lich: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M8 15l3 3 5-5',
  xong: 'M4 12l6 6L20 6',
  ruong: 'M3 11q0-6 5-6h8q5 0 5 6zM3 11h18v9H3zM10 11v4h4v-4',
  giot: 'M12 3q7 8 7 12a7 7 0 0 1-14 0q0-4 7-12zM9 15q0 3 3 3',
  thap: 'M12 2v2M8 7l4-3 4 3zM9 7v3M15 7v3M6 13l3-3h6l3 3zM8 13v3M16 13v3M4 19l4-3h8l4 3zM6 19v3h12v-3M10.500 22v-2.500h3V22', huy: 'M12 9a6 6 0 1 0 .01 0M12 12l1 2 2.200.3-1.600 1.500.4 2.200-2-1-2 1 .4-2.200-1.600-1.500 2.200-.3zM8 9L5 2h5l2 4 2-4h5l-3 7',
  s0: 'M5 19L17 5l3-1-1 3L7 19zM4 15l5 5M4 20l2-2', s1: 'M8 3L3 7l2 4 2-1v11h10V10l2 1 2-4-5-4q-4 4-8 0zM7 15h10', s2: 'M2 17q10-6 20 0Q15 12 12 4 9 12 2 17z', s4: 'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z', s3: 'M8 3h7v10l6 3v4H7zM8 9h7M7 17h14',
  ai: 'M2 20L9 7l4 7 3-4 6 10zM9 7V2l5 2-5 2', do: 'M8 3L3 7l2 4 2-1v11h10V10l2 1 2-4-5-4q-4 4-8 0z', tu: 'M12 3a3 3 0 1 0 .01 0M12 10q-5 1-5 6l-4 4h18l-4-4q0-5-5-6z', tr: 'M4 4h6q2 0 2 2v15q0-2-2-2H4zM20 4h-6q-2 0-2 2v15q0-2 2-2h6z',
  don: 'M4 20L20 4M14 4h6v6M5 13l6 6', lan: 'M12 2v14M9 13l3 4 3-4M5 6v10M3 14l2 3 2-3M19 6v10M17 14l2 3 2-3M3 21h18', than: 'M12 2l8 3v7q0 7-8 10-8-3-8-10V5zM8 12l3 3 5-6',
  bao: 'M12 3a7 7 0 1 0 .01 0M12 7l1.500 2.500 2.500.5-2 2 .5 3-2.500-1.500-2.500 1.500.5-3-2-2 2.500-.5zM8 20h8',
  nv: 'M12 3a4 4 0 1 0 .01 0M4 21q0-9 8-9t8 9z', tui: 'M7 8q0-5 5-5t5 5M4 8h16l1 13H3zM9 13h6', dh: 'M8 5a3 3 0 1 0 .01 0M17 7a2.500 2.500 0 1 0 .01 0M2 20q0-7 6-7t6 7zM15 14q7-1 7 6h-5',
  one: 'M12 2l3 13h-6zM8 15h8M12 15v7M4 5l3 3M20 5l-3 3', xoay: 'M20 12a8 8 0 1 1-2.500-5.800M20 3v5h-5', set: 'M13 2L5 13h6l-2 9 9-12h-6z', hoa: 'M12 2q6 6 6 12a6 6 0 0 1-12 0q0-3 2-5 1 3 3 3 2-4 1-10z', bang: 'M12 2v20M3 7l18 10M21 7L3 17M9 4l3 3 3-3M9 20l3-3 3 3', loa: 'M4 9v6h4l5 5V4L8 9zM17 8q3 4 0 8M20 5q5 7 0 14', tat: 'M4 9v6h4l5 5V4L8 9zM17 9l5 6M22 9l-5 6',
};
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const BTEN = [0, ' Y', ' Quan', ' Ngoa', ' Bội']; // đồ bộ gọi theo tên bộ: Mặc Giao Kiếm, Mặc Giao Y...
const nm = it => it.b && !it.x ? L.SETS[it.b].name.slice(3) + (it.s ? BTEN[it.s] : ' ' + L.WEAPS[it.w].name) : it.x ? it.w === L.SETS[it.b].w ? L.PLANT[it.b].arm : `${L.PLANT[it.b].name} ${L.WEAPS[it.w].name}` : it.s === 4 ? L.TREAS[it.k].name : it.s ? L.SLOTS[it.s].items[it.r] : L.WEAPS[it.w].items[it.r];
const say2 = t => t.replaceAll('{H}', L.HEROES[0].name).replaceAll('{U}', L.HEROES[1].name);
const nextR = () => st.lv ? L.REALMS[L.realm(st.lv) + 1] : 'Luyện Khí', upV = () => st.lv ? 'Đột phá' : 'Nhập đạo', noBook = () => L.ripe(st) && !L.canBreak(st), kl9 = i => `<i class="mx kl k${i}" style="--i:${7 + i}"></i>`;
const lc = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.'); // lực chiến: hiện đủ từng chữ số
const num = n => n < 1e4 ? String(Math.round(n)) : n < 1e6 ? (n / 1e3).toFixed(1).replace('.', ',') + 'k' : n < 1e9 ? (n / 1e6).toFixed(1).replace('.', ',') + 'tr' : (n / 1e9).toFixed(1).replace('.', ',') + 'tỷ';
const RC5 = ['#e8e2c8', '#62c46b', '#4fb0ea', '#ff7a4d', '#d9a35c'];
const QC = ['#c3cabd', '#5fb4e6', '#bd8cf0', '#ffc53d', '#ff6a55'];
const dec = v => String(Math.round(v * 10) / 10).replace('.', ',');
const pics = r => { r.querySelectorAll('canvas[data-p]').forEach(c => { const i = ['kiem', 'van'].indexOf(c.dataset.p); i < 0 ? V.portrait(c, c.dataset.p) : V.lead.face(c, i); }); r.querySelectorAll('canvas[data-lf]').forEach(c => V.lead.full(c, st.hero, rlm(), c.dataset.lf === 'he' ? '' : undefined)); r.querySelectorAll('canvas[data-s]').forEach(c => c.dataset.s && V.lead.has(st.hero, c.dataset.s) ? V.lead.full(c, st.hero, rlm(), c.dataset.s) : c.dataset.s ? V.full(c, L.HEROES[st.hero].id, c.dataset.s, L.styleOf(st)) : V.fullLook(c, V.lookOf(st))); r.querySelectorAll('canvas[data-pet]').forEach(c => { const [k, m] = c.dataset.pet.split(','); V.petPic(c, L.PETS[k].id, +m); }); r.querySelectorAll('canvas[data-f]').forEach(c => { c.width = c.height = 170; const g = c.getContext('2d'), n9 = (window.QUAI || []).indexOf(c.dataset.f); if (n9 >= 0) return V.when('quai', im => g.drawImage(im, n9 % 6 * 180, (n9 / 6 | 0) * 180, 180, 180, 0, 0, 170, 170)); g.translate(85, 150); g.scale(1.05, 1.05); V.unit(g, c.dataset.f, .3, { swing: 0 }); }); };
const pic = it => { const [x, y] = V.mon(it); return `<i class="ix mo" style="--x:${x};--y:${y}"></i>`; }; // hình món đồ chính là lớp mặc trên người
const pcOf = (b, i, no) => (([x, y]) => `<i class="ix mo ${no || ''}" style="--x:${x};--y:${y}"></i>`)(V.mon({ b, s: i, w: L.setW(st, b), r: 1 }));
const tile = (it, up, a) => `<button class="it q${it.r}${it.tu ? ' tu8' : ''}" ${a ? `data-a="item:${it.id}"` : 'tabindex="-1"'} style="--c:${V.RC[it.r]}" aria-label="${nm(it)}, bậc ${it.lv}, ${L.RARITY[it.r].name} ${L.PHAM[it.p].name}${it.sa ? `, ${it.sa} sao` : ''}${up ? ', mạnh hơn món đang mặc' : ''}">${pic(it)}<small>${it.lv}</small>${phC(it)}${it.b ? `<s style="--b:${L.SETS[it.b].c}"></s>` : ''}${it.x ? '<q></q>' : ''}${up ? '<u></u>' : ''}</button>`;
const phC = it => `<em class="ph${it.p}">${'•'.repeat(it.p + 1)}</em>${it.sa ? `<strong class="sa9">${it.sa}★</strong>` : ''}`; // chấm: phẩm chất, sao: dung luyện
const loaiT = it => `${L.RARITY[it.r].name} · <span class="ph${it.p}">${L.PHAM[it.p].name}</span> · bậc ${it.lv}`;
const statText = (it, c = 0) => {
  const b = L.itemBase(it, c), n = { atk: 'Công', hp: 'Máu', def: 'Thủ', spd: 'Tốc đánh', mv: 'Tốc chạy', pa: 'Công', pd: 'Thủ', ph: 'Máu', crit: 'Chí mạng' };
  return Object.keys(b).map(k => `<li>${n[k]} <b>+${b[k]}${it.s === 4 || k === 'spd' || k === 'mv' ? '%' : ''}</b></li>`).join('') + L.dongPhu(it, c).map(([k, v]) => `<li>${L.AFFIX[k].name} <b>+${dec(v)}%</b></li>`).join('');
};
const diff = v => v === 0 ? '<span class="sub">ngang nhau</span>' : `<span class="${v > 0 ? 'up' : 'down'}">${v > 0 ? '+' : '-'}${num(Math.abs(v))} lực chiến</span>`;

/* ---------- giao diện ---------- */
function draw() { daXem();
  $('#mute').innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path style="stroke-linejoin:round" d="M10.1 5.3L10.1 2.0L13.9 2.0L13.9 5.3L15.5 5.9L17.7 3.6L20.4 6.3L18.1 8.5L18.7 10.1L22.0 10.1L22.0 13.9L18.7 13.9L18.1 15.5L20.4 17.7L17.7 20.4L15.5 18.1L13.9 18.7L13.9 22.0L10.1 22.0L10.1 18.7L8.5 18.1L6.3 20.4L3.6 17.7L5.9 15.5L5.3 13.9L2.0 13.9L2.0 10.1L5.3 10.1L5.9 8.5L3.6 6.3L6.3 3.6L8.5 5.9ZM15.3 12a3.3 3.3 0 1 1-6.6 0a3.3 3.3 0 1 1 6.6 0Z"/></svg>';
  const p = $('#panel'); $('#app').className = B ? 'bat' : 'home t-' + tab; p.className = B ? 'gone' : ''; if (tab !== 'tui' || B) $('#gear').innerHTML = ''; $('#hud').hidden = !B;
  $('#nav').hidden = !!B; $('#nav').style.display = B ? 'none' : '';
  if (B) { prevS = null; chuongVe(); return drawFight(); }
  tune(); V.lead.path = st.path; mac9(); if (tab !== 'tui' || bagTab !== 'phuc') tryK = ''; V.lead.skin = tryK || (st.skin && !st.hide ? st.skin : ''); const s = L.heroStats(st), s0 = tab === 'tui' ? 'nv' : tab, has = opened();
  // chấm sáng: chỉ khi có thứ mới kể từ lần cuối mở mục đó
  const sum = a => a.reduce((x, y) => x + y, 0), sig = { nv: (L.canBreak(st) ? 'b' + st.lv : sum(st.khi) ? 'k' + sum(st.khi) : '') + (m => m && 'i' + m)(st.bag.reduce((m, x) => x.id > m && L.better(st, x) ? x.id : m, 0) || ''), dh: st.lenh || sum(st.egg) ? `l${st.lenh}e${sum(st.egg)}` : '', dp: (L.gardenOpen(st) && gardenHot() ? 'g' : '') + (kyHot() ? 'k' + Object.values(st.ky).reduce((a, b) => a + b, 0) : ''), tr: (dayHot() ? 'd' + dstr() : '') + (ddHot() ? 'n' + dstr() : '') + (L.tuanCo(st, nay()) ? 'y' + L.tuanSo(nay()) : '') + (L.tuuHot(st) ? 't' : ''), pt: L.marketOpen(st) ? dstr() : '' }, dot = {};
  if (s0 in sig && ui.seen[s0] !== sig[s0]) { ui.seen[s0] = sig[s0]; saveUi(); }
  for (const k in sig) dot[k] = sig[k] && sig[k] !== ui.seen[k];
  $('#nav').innerHTML = [['nv', 'Nhân vật', 'nv'], ['dh', 'Đội', 'dh'], ['pt', 'Phường thị', 'cho'], ['ai', 'Sảnh', 'sanh'], ['dp', 'Động phủ', 'dong'], ['tr', 'Hành trình', 'duong']].map(([k, n, i]) => has[k] ? `<button data-a="tab:${k}" class="${s0 === k ? 'on' : ''}" ${s0 === k ? 'aria-current="page"' : ''}>${ic(i)}<span>${n}</span>${dot[k] ? '<b></b>' : ''}</button>` : '<span></span>').join('') + `<button data-a="setting">${$('#mute').innerHTML}<span>Cài đặt</span></button>`; // sảnh ở giữa, mỗi bên ba mục
  const full = L.canBreak(st);
  $('#who').innerHTML = `${avI()}<span class="g"><b>${L.HEROES[st.hero].name}</b><small>${L.lvName(st.lv)}</small><i class="xp ${full ? 'full' : ''}"><i style="width:${Math.min(1, st.xp / L.xpNeed(st.lv)) * 100}%"></i></i></span><span class="pw"><b>${lc(s.power)}</b><small>lực chiến</small></span>`;
  if (ui.thu) $('#who').insertAdjacentHTML('beforeend', '<button class="thu" data-a="thu">Chế độ thử</button>');
  const top = p.scrollTop, bx = p.querySelector('.box')?.scrollTop;
  p.innerHTML = { ai: vAi, nv: vNv, tui: vTui, dh: vDh, dp: vDp, tr: vTr, pt: vPt }[tab](s); if (tab === 'tui') { $('#gear').innerHTML = gearCols(s); pics($('#gear')); }
  if (tab !== 'ai' && tab !== 'nv' && tab !== 'tui' && tab !== 'pt') V.loi.hush(); p.scrollTop = top; if (bx) { const e = p.querySelector('.box'); if (e) e.scrollTop = bx; } pics(p); fitBox(); veVien(); veQuay(); if (prevS) gained(doneMsg); else prevS = snap(); doneMsg = ''; chuongVe();
}
/* tính năng nào chưa tới thì ẩn hẳn, tới cảnh giới mới hiện */
const opened = () => ({ ai: 1, nv: 1, dh: st.lv || st.lenh || st.comp.length || st.pets.length || st.egg.some(Boolean), dp: st.lv || L.gardenOpen(st), tr: st.wins || st.lv || st.seen.length, pt: L.marketOpen(st) });
const rlm = () => st.lv ? Math.min(4, L.realm(st.lv)) : -1, subq = () => { const r = rlm(); return r < 0 ? 0 : r ? ((st.lv - 14) % 4) / 3 : (st.lv - 1) / 12; }, auC = () => rlm() < 0 ? '#8d97a3' : V.aura.AU[rlm() + (st.hero ? 5 : 0)][0];
const sw2 = (a, cur, list) => `<div class="sw">${list.map(([k, n, d]) => `<button data-a="${a}:${k}" class="${cur === k ? 'on' : ''}" aria-pressed="${cur === k}">${n}${d ? '<b></b>' : ''}</button>`).join('')}</div>`;
const can3 = () => L.ghepDuoc(st);
const bar2 = (name, right, v, full) => `<div class="row"><b class="g">${name}</b><span class="sub">${right}</span></div><div class="bar ${full ? 'full' : ''}"><i style="width:${v * 100}%"></i></div>`;
const kl9s = () => `<div class="kls">${L.KIEP.map((n, i) => `<span class="c10 ${st.kl[i] ? '' : 'thieu'}" role="button" data-a="tim:kl.${i}_1"><var class="h10">${kl9(i)}</var><var class="s10"><b>${st.kl[i]}</b>/1</var><small>${n}</small></span>`).join('')}</div>`;
const fBar = () => bar2('Chiến đấu cấp ' + st.cl, `Kinh nghiệm ${num(st.cx)}/${num(L.cNeed(st.cl))}`, st.cx / L.cNeed(st.cl));
const purse = (...ks) => { const N = { stone: ['Linh thạch', st.stone], herb: ['Linh thảo', st.herb], meat: ['Linh nhục', st.meat], lenh: ['Chiêu Hiền Lệnh', st.lenh], egg: ['Trứng', st.egg.reduce((a, b) => a + b, 0)] }; return `<p class="purse">${ks.map(k => `<span>${N[k][0]} <b>${num(N[k][1])}</b></span>`).join('')}</p>`; };
const LOCK = '<svg class="lk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5zM12 15v2"/></svg>';
const TEASE = ['Chưa đủ trình, cày đi nhé!', 'Cảnh giới này vào là nằm đó. Cày tiếp đi!', 'Quái ở đây thở nhẹ là bạn bay rồi. Cày thêm nhé!', 'Từ từ đạo hữu, đan còn chưa uống đủ mà!'];
let teaseN = 0;
function say(box, s) { // báo điều còn thiếu, hiện ngay dưới khung vừa bấm
  box.querySelector('.tease')?.remove(); const e = document.createElement('p'); e.className = 'tease say'; e.setAttribute('role', 'status'); e.textContent = s; box.append(e); beep(260, 180, .16);
}
function tease(box) { // câu đùa chỉ dành cho map đang khóa
  box.querySelector('.tease')?.remove(); const e = document.createElement('p'); e.className = 'tease'; e.setAttribute('role', 'status'); e.textContent = TEASE[teaseN++ % TEASE.length]; box.append(e); beep(260, 180, .16); }
const lastMap = () => ui.map != null && L.mapOpen(st, ui.map) ? ui.map : L.MAPS.findLastIndex((_, i) => L.mapOpen(st, i));
/* khung sáng của người đồng hành: vòng xoay theo số linh căn, ngọc linh căn đính trên vành */
const fr = c => { const n = c.roots.length; return `<span class="fr f${n}" style="--c:${QC[n - 1]}"><canvas data-p="${c.look}"></canvas>${c.roots.map((r, i) => `<i style="--a:${(i - (n - 1) / 2) * -27}deg;--r:${RC5[r]}"></i>`).join('')}</span>`; };
const mx = i => `<i class="mx" style="--i:${i}"></i>`, sachI = k => { const i = Object.keys(L.ARTBOOK).indexOf(k); return `<i class="mx sa9" style="--x:${i % 5};--y:${i / 5 | 0}"></i>`; };
function vAi(s, part) {
  if (!part) return '' + '<button class="go" data-a="go"><span>Xuất trận</span></button>' + hint();
  const M = L.MAPS[dt0], O = L.dropAt(M.tier), R = L.rarityAt(M.tier), Q = L.rarityAt(M.tier, 1), q = a => a.map((v, i) => v ? `<i style="color:${V.RC[i]}">${dec(v)}%</i>` : '').join('');
  return `<h2>Tỉ lệ rớt</h2><div class="tiers wrap">${L.MAPS.map((m, i) => { const op = L.mapOpen(st, i); return `<button data-a="dt:${i}" class="${i === dt0 ? 'on' : ''} ${op ? '' : 'shut'}" ${op ? '' : `aria-label="${m.name}, đang khóa"`}>${m.name}${op ? '' : LOCK}</button>`; }).join('')}</div>
  <ul class="srcs"><li>Trang bị, quái thường<b>${dec(L.DROP.mob * 100)}%</b></li><li>Trang bị, tinh anh<b>${dec(L.DROP.elite * 100)}%</b></li><li>Trang bị, thủ lĩnh và trùm<b>chắc chắn</b></li><li>Phẩm từ quái<b class="rq">${q(R)}</b></li><li>Phẩm từ trùm<b class="rq">${q(Q)}</b></li><li>Tụ Linh Đan, thủ lĩnh<b>${dec(O.khi / 3)}-${dec(O.khi)}%</b></li><li>Phá Cảnh Đan, trùm<b>${dec(O.dot)}%</b></li><li>Trứng, trùm<b>${dec(O.egg)}%</b></li><li>Công pháp, thủ lĩnh / trùm<b>${dec(O.book / 3)}% / 60%</b></li><li>Trang phục, quái / trùm<b>${String(L.DROP.skin.mob * 100).replace('.', ',')}% / ${dec(L.DROP.skin.boss * 100)}%</b></li></ul>
  <p class="sub">Trang phục hoàn toàn hên xui, không có lượt chắc chắn.</p><button class="big" style="margin-top:10px" data-a="close">Đóng</button>`;
}
function hint() { // dòng nhỏ dưới nút Xuất trận: còn bao xa tới bậc sau. Việc làm được ngay thì nằm ở chuông
  const v = Math.min(1, st.xp / L.xpNeed(st.lv)), c = L.canBreak(st);
  return `<button class="hint" data-a="${c ? 'up:canh' : 'tab:nv'}"><span>${c ? `Đã có thể ${upV().toLowerCase()} ${nextR()}` : noBook() ? st.lv ? 'Đủ dược lực, còn thiếu vật liệu độ kiếp' : 'Tìm một công pháp để nhập đạo' : st.lv >= L.MAXLV ? 'Hạ giới viên mãn' : `Còn ${Math.ceil((1 - v) * 100)}% tới ${L.lvName(st.lv + 1)}`}</span></button>`;
}
/* chuông đề xuất ở góc phải Sảnh: chỉ kể việc làm được ngay (cùng điều kiện với nút thật), bấm thì nhảy tới đúng chỗ, không tự nâng gì */
const HUY9 = { canh: [0, 0], than: [1, 0], phap: [2, 0], the: [3, 0], do: [4, 3], cuonggo: [4, 0], moi: [3, 2], nguoi: [2, 3], thu: [4, 2], bao: [1, 3], ky: [2, 2], dd: [0, 2], daily: [0, 3], tuu: [1, 2], garden: [4, 2] };
let chuongMo = 0, chuongL = [];
function dexuat() {
  const a = todo(), D = tday(), add = (id, name, rank, den) => a.push({ id, name, rank, den }), co = new Set();
  if (ddHot()) add('dd', 'Điểm danh nhận quà', 2e9, ['dd', '']);
  if (dayHot()) { const i = D.t.findIndex(t => !t.got && t.n >= L.TASKS[t.k].n); add('daily', 'Nhận thưởng nhiệm vụ', 7.8e8, ['daily', 'claim:' + (i < 0 ? 3 : i)]); }
  const tt = Object.keys(L.TTUU).find(k => L.tuu(st, k).ok); if (tt) add('tuu', `Nhận thưởng ${L.TTUU[tt].name}`, 7.7e8, ['tuu', 'tuuk:' + tt]);
  if (L.gardenOpen(st) && gardenHot()) add('garden', 'Chăm dược viên', 5.2e8, ['garden', '']);
  return a.sort((x, y) => y.rank - x.rank).filter(x => { const k = x.id + x.den.at(-1).split(':')[0]; return !co.has(k) && co.add(k); }).slice(0, 6);
}
function chuongVe() {
  let e = $('#chuong'); if (B || tab !== 'ai' || !st.chosen || st.path < 0) { chuongMo = 0; e?.remove(); return; }
  if (!e) { e = document.createElement('div'); e.id = 'chuong'; $('#app').insertBefore(e, $('#gain')); }
  chuongL = dexuat(); const n = chuongL.length;
  e.innerHTML = `${chuongMo ? '<button class="cgn" data-a="chuong" aria-label="Đóng đề xuất"></button>' : ''}<button class="cgb" data-a="chuong" aria-expanded="${!!chuongMo}" aria-label="Đề xuất, ${n} việc"><i class="cgi"></i>${n ? `<b>${n}</b>` : ''}</button>${chuongMo ? `<div class="cgl" role="menu">${chuongL.map((x, i) => { const [X, Y] = HUY9[x.den.at(-1)] || HUY9[x.id] || [3, 3]; return `<button data-a="den:${i}" role="menuitem"><i style="--x:${X};--y:${Y}"></i><span>${x.name}</span></button>`; }).join('') || '<p>Chưa có gì để nâng. Xuất trận thôi!</p>'}</div>` : ''}`;
}
function denCho(x) { // mở từng bước rồi làm sáng nút cần bấm
  const d = x.den, nut = d.at(-1); chuongMo = 0; closeSheet(); for (const b of d.slice(0, -1)) { const [a, v] = b.split(':'); act[a](v); }
  if (nut) setTimeout(() => { const e = [...document.querySelectorAll(`[data-a="${nut}"],[data-a^="${nut}:"]`)].find(e => (e.offsetWidth || e.firstElementChild?.offsetWidth) && !e.disabled); if (!e) return; e.classList.add('chi9'); setTimeout(() => e.classList.remove('chi9'), 3600); }, 420);
}
const SN = { cm: 'Lực chí mạng', bs: 'Đánh trùm', dh: 'Sức đồng hành', atk: 'Công', crit: 'Chí mạng', spd: 'Tốc đánh', cdr: 'Hồi chiêu', hp: 'Máu', def: 'Thủ', ls: 'Hút máu', mv: 'Tốc chạy', mag: 'Tầm hút' }, PCT = ['cm', 'bs', 'dh', 'crit', 'spd', 'cdr', 'ls', 'mv', 'mag'];
const bookReady = () => Object.keys(st.book).some(k => st.book[k].lv < L.ALV && st.book[k].n >= L.bookNeed(st.book[k].lv));
/* Mọi việc có thể làm ngay để mạnh hơn. Lợi nhất đứng đầu: việc miễn phí trước, rồi tới chỗ một linh thạch đem lại nhiều lực chiến nhất. */
const powOf = o => L.heroStats({ ...st, ...o }).power;
function todo() {
  const p0 = powOf({}), a = [], T0 = L.team(st), pt = L.petOf(st), add = (id, name, note, run, rank, den) => a.push({ id, name, note, run, rank, den }); // den: [các bước mở, nút cần làm sáng]
  if (L.canBreak(st)) add('canh', `${upV()} ${nextR()}`, st.lv ? 'Đủ vật liệu, lên đỉnh núi đón lôi kiếp' : 'Đã có công pháp và đủ dược lực', null, 1e9, ['up:canh', 'kiep']);
  else if (st.khi.some(Boolean) && st.lv < L.MAXLV && !L.ripe(st)) add('canh', 'Uống Tụ Linh Đan', `Đang có ${st.khi.reduce((x, y) => x + y, 0)} viên`, () => { while (!L.ripe(st)) { let t = 12; while (t >= 0 && !st.khi[t]) t--; if (t < 0 || !L.takePill(st, t)) break; } }, 9e8, ['up:canh', 'eatbest']);
  if (st.bag.some(x => L.better(st, x, p0))) add('do', 'Mặc đồ tốt hơn', 'Có món trong túi mạnh hơn món đang mặc', () => L.equipBest(st), 8e8, ['baggo:do', 'best']);
  const bk = Object.keys(st.book).find(k => st.book[k].lv < L.ALV && st.book[k].n >= L.bookNeed(st.book[k].lv)); if (bk) add('phap', `Lên tầng ${L.ARTBOOK[bk].name}`, `Đủ tàn quyển cho tầng ${st.book[bk].lv + 1}`, () => L.upBook(st, bk), 7e8, ['up:phap', 'sach:' + bk, 'bookup:' + bk]);
  if (cuCho()) add('do', 'Cường hóa trang bị', `Có ${num(st.thiet)} Huyền Thiết, những cấp đầu chắc chắn thành công`, cuNhanh, 6.5e8, ['cuong:' + st.eq.findIndex((x, i) => x && L.cuOk(st, i) && L.cuGia(st, i).tl === 100), 'cuonggo']);
  if (can3()) add('do', 'Ghép trang bị', 'Ba món cùng loại, cùng phẩm thành một món phẩm cao hơn', () => L.mergeAll(st), 6e8, ['baggo:do', 'mergeall']);
  if (avMo() > (ui.av || 0)) add('av', 'Khung avatar mới', 'Vào xem và chọn', null, 1e7, ['avatar']);
  for (const k in L.BAO) if (L.baoOk(st, k)) add('bao', `Luyện ${L.BAO[k].name}`, 'Đủ mảnh để lên một bậc', () => L.luyenBao(st, k), 55e7, ['up:bao', 'luyenbao:' + k]);
  if (st.lenh) add('moi', 'Chiêu mộ miễn phí', `Đang có ${st.lenh} Chiêu Hiền Lệnh`, null, 5e8, ['mategoto:nguoi', 'trieu']);
  if (st.egg.some(Boolean) && st.pets.length < L.PETCAP) add('thu', 'Ấp trứng', `Đang có ${st.egg.reduce((x, y) => x + y, 0)} trứng`, null, 4e8, ['mategoto:thu', 'hatch']);
  { const g = st.pets.find(p => !p.mut && L.petDong(st, p).length >= L.GOP); if (g) add('thu', `Gộp ${L.PETS[g.k].name}`, `Đủ ${L.GOP} con để lên ${g.tr ? 'dị bản' : 'bậc trung'}`, null, 42e7, ['mategoto:thu', 'petgop:' + g.id]); }
  if (pt && pt.lv < L.PLV && st.meat >= L.feedCost(pt)) add('thu', `Cho ${L.petName(pt)} ăn`, `Lên cấp ${pt.lv + 1}, tốn ${num(L.feedCost(pt))} linh nhục`, () => L.feed(st, pt), 3e8, ['mategoto:thu', 'chonp:' + pt.id, 'vfeed:' + pt.id]);
  for (const k of ['the', 'than']) { const q = L.artCost(st[k]); if (L.artOk(st, k)) { const g = powOf({ [k]: st[k] + 1 }) - p0; add(k, `${L.ARTS[k].name} tầng ${st[k] + 1}`, `+${lc(g)} lực chiến, tốn ${num(q)} linh thạch`, () => L.train(st, k), g / q * 1e3, ['up:' + k, 'train:' + k]); } }
  for (const c of st.comp) if (L.saoOk(c)) add('nguoi', `${c.name} lên ${L.sao(c) + 1} sao`, 'Đủ người trùng để nâng sao', () => L.saoUp(c), 65e7, ['mategoto:nguoi', 'chonc:' + c.id, 'vsao:' + c.id]);
  for (const c of T0) { const q = L.compCost(c); if (L.compOk(st, c)) { const g = powOf({ comp: st.comp.map(x => x === c ? { ...c, lv: c.lv + 1 } : x) }) - p0; add('nguoi', `${c.name} lên cấp ${c.lv + 1}`, `+${lc(g)} lực chiến, tốn ${num(q)} linh thạch`, () => L.trainComp(st, c), g / q * 1e3, ['mategoto:nguoi', 'chonc:' + c.id, 'vlv:' + c.id]); } }
  const ky = Object.keys(L.KY).filter(k => L.kyOk(st, k)).sort((x, y) => st.ky[x] - st.ky[y])[0]; if (ky) add('ky', `${L.KY[ky].name} bậc ${st.ky[ky] + 1}`, `+${dec(KYN[ky][0])}% ${KYN[ky][1]}`, () => L.kyUp(st, ky), 5.4e8, ['ky', 'kyup:' + ky]);
  return a.sort((x, y) => y.rank - x.rank);
}
/* các điểm sáng quanh người: chỗ đứng tính theo tỉ lệ màn hình, dây linh khí vẽ trên nền dùng chung số này */
const BAOC = { kiem: '#8fffc9', si: '#a9b8ff', dinh: '#7fd0ff' }, baoI = k => `<var class="bao b-${k}"></var>`;
const NODE = { bao: [.14, .7], than: [.86, .25], canh: [.14, .25], phap: [.13, .415], chieu: [.87, .415], the: [.14, .58], do: [.86, .58] };
function vNv(s) {
  NODE.canh[1] = L.baoMo(st) ? .22 : .25; NODE.phap[1] = L.baoMo(st) ? .37 : .415; NODE.the[1] = L.baoMo(st) ? .52 : .58; NODE.bao[1] = .67;
  const a = todo(), can = new Set(a.map(x => x.id)), nb = Object.keys(st.book).length, x = Math.min(1, st.xp / L.xpNeed(st.lv)), up = a.some(x => x.run), spent = Object.values(L.spent(st)).some(Boolean);
  const N = [['canh', 'Cảnh giới', 'sen', x, L.canBreak(st) ? upV() : Math.floor(x * 100) + '%'], ['than', 'Thần thức', 'mat', st.than / 30, st.than], ['phap', 'Công pháp', 'cuon', nb / Object.keys(L.ARTBOOK).length, nb], ['chieu', 'Chiêu thức', 'guom', L.SKN(st.lv) / 7, L.SKN(st.lv) + '/7'], ['the', 'Luyện thể', 'the', st.the / 30, st.the], ['do', 'Trang bị', 's1', st.eq.filter(Boolean).length / 5, st.eq.filter(Boolean).length + '/5']].concat(L.baoMo(st) ? [['bao', 'Chí bảo', 'lan', Object.values(st.bao).reduce((a, x) => a + x[0], 0) / 18, Object.values(st.bao).reduce((a, x) => a + x[0], 0) + '/18']] : []).filter(([k]) => st.lv || !['than', 'the'].includes(k) || st.stone >= L.artCost(0) || st[k]);
  return sw2('tab', 'nv', [['nv', 'Tu luyện'], ['tui', 'Túi đồ', st.bag.some(x => L.better(st, x))]]) + N.map(([k, n, i, v, t]) => `<button class="node ${can.has(k) ? 'can' : ''}" style="left:${NODE[k][0] * 100}%;top:${NODE[k][1] * 100}%;--v:${Math.min(1, v) * 360}deg" data-a="up:${k}" aria-label="${n}, ${t}"><i>${ic(i)}</i><b>${n}</b><small>${t}</small></button>`).join('')
    + `<div class="low"><button class="line3" data-a="allstat" aria-label="Xem mọi chỉ số">${[['guom', s.atk, 'Công'], ['tim', s.hp, 'Máu'], ['than', s.def, 'Thủ']].map(([i, v, t]) => `<span aria-label="${t}">${ic(i)}${num(v)}</span>`).join('')}</button>
  <div class="act1"><button class="ib" data-a="respec" ${spent ? '' : 'disabled'}>${ic('can')}Reset</button><button class="go ${up ? '' : 'off'}" data-a="doall">Nâng nhanh hết</button><button class="ib" data-a="allstat">${ic('cot')}Chỉ số</button></div></div>`;
}
let upk = ''; const canKhi = () => Math.max(1, Math.ceil((L.xpNeed(st.lv) - st.xp) / L.pillXp(Math.max(0, L.realm(st.lv))))); // còn mấy viên Tụ Linh Đan nữa thì đầy
function upSheet(k) { // mỗi ô nâng cấp mở ra một bảng ngắn, bấm nâng liên tục được
  upk = k; const s = L.heroStats(st), rl = L.realm(st.lv), end = '<button class="big alt" style="margin-top:12px" data-a="close">Đóng</button>';
  if (k === 'phap') { closeSheet(); return act.baggo('phap'); } if (k === 'do') { closeSheet(); return act.baggo('do'); }
  if (k === 'canh') { // cả màn: đài độ kiếp dưới xoáy sét, vòng hạt là dược lực, dưới là đồ độ kiếp
    const c = L.canBreak(st), next = nextR(), G = L.isGate(st.lv), n9 = L.xpNeed(st.lv), p9 = Math.min(1, st.xp / n9), tot = st.khi.reduce((a, b) => a + b, 0), an = tot && !noBook(), book = Object.keys(st.book).length; pills = Math.min(pills, st.dot[rl], 3);
    const what = st.lv < 1 ? 'Thêm hai chiêu để rút trong trận.' : rl < 2 ? 'Thêm một chiêu để rút, thêm một người đi theo.' : `Thêm một chiêu lớn, mọi chiêu mạnh thêm 8%${rl < 4 ? ', thêm một người đi theo' : ''}.`, thieu = !st.lv && !book ? 'Còn thiếu một công pháp: hạ thủ lĩnh đợt 2 ở Thiên Nam.' : G && st.lv && !c ? 'Vật liệu độ kiếp rớt từ trùm, và thủ lĩnh từ đợt 3.' : tot ? '' : 'Tụ Linh Đan rớt từ thủ lĩnh, hoặc luyện từ linh thảo.';
    return canh9('canh', L.lvName(st.lv), c ? `${st.lv ? 'Bình cảnh, có thể độ kiếp lên' : 'Có thể bước vào'} ${next}` : 'Uống đan để tích dược lực',
      `<ol class="cg9">${['Phàm Nhân', ...L.REALMS.slice(0, Math.max(5, rl + 1))].map((r, i) => `<li class="${i === (st.lv ? rl + 1 : 0) ? 'on' : i < (st.lv ? rl + 1 : 0) ? 'won' : ''}"><i></i>${r}</li>`).join('')}</ol><div class="vh9">${Array.from({ length: 30 }, (_, i) => `<i class="${i < Math.round(p9 * 30) ? 'f' : ''}" style="--a:${i * 12}deg"></i>`).join('')}<b class="pt">${Math.floor(p9 * 100)}%</b><small>dược lực</small></div>${st.lv && G ? `<div class="kc9">${kl9s()}</div>` : ''}`,
      `<p class="hns">${c ? what + (st.lv ? ' Né hết lôi kiếp là qua, hỏng chỉ mất vật liệu.' : '') : thieu || `${num(Math.min(st.xp, n9))}/${num(n9)} dược lực.`}</p>${!c && p9 < 1 && st.lv < L.MAXLV ? `<p class="gia7">${can9('khi', canKhi())}</p>` : ''}<div class="hnb">${c && st.lv ? vongN(st.dot[rl] ? 'pill' : 'tim:dot_1', pills / 3, st.dot[rl], ic('than'), 'Khiên', `${pills}/${Math.min(3, st.dot[rl])} đan`) : c ? '<span></span>' : vongN(tot ? 'eatbest' : 'tim:khi_' + canKhi(), 0, an, ic('dan'), 'Uống', 'một viên')}<button class="go ${c || an ? '' : 'off'}" data-a="${c ? 'break' : an ? 'eatmax' : !st.lv && !book && p9 >= 1 ? 'tim:sach_1' : G && p9 >= 1 ? thieu9(['kl.0', 1], ['kl.1', 1], ['kl.2', 1]) || 'tim:khi' : 'tim:khi_' + canKhi()}">${c ? st.lv ? 'Độ kiếp' : upV() : `Uống hết${tot ? ` ${num(tot)} viên` : ''}`}</button>${vongN('up:dan', 0, 1, ic('hoa'), 'Luyện đan', '')}</div>`, '#c7a6ff');
  }
  if (k === 'dan') return danSheet();
  if (k === 'bao') return baoSheet();
  if (k === 'the' || k === 'than') {
return luyenSheet(k);
  }
  if (k === 'do') { const up = st.bag.some(x => L.better(st, x)), can = can3(); return openSheet(`<h2>Trang bị</h2><p class="sub">Đồ rớt từ quái và thủ lĩnh. Ba món cùng loại, cùng phẩm ghép thành một món phẩm cao hơn, tối đa Pháp bảo. Linh bảo chỉ nhặt được.</p><div class="gear" style="margin-top:12px">${st.eq.map((it, i) => `<div>${it ? tile(it, 0, 1) : `<div class="it">${ic('s' + i)}</div>`}<small>${L.SLOTS[i].name}</small></div>`).join('')}</div><div class="pair"><button class="btn ${up ? 'hot' : ''}" data-a="best" ${up ? '' : 'disabled'}>${up ? 'Mặc đồ tốt nhất' : 'Đang mặc tốt nhất'}</button><button class="btn ${can ? 'hot' : ''}" data-a="mergeall" ${can ? '' : 'disabled'}>Ghép tất cả</button></div><button class="btn" style="width:100%;margin-top:8px" data-a="baggo:do">Mở túi đồ</button>${end}`); }
  if (k === 'nguoi') { const T0 = L.team(st); return openSheet(`<h2>Đội đồng hành</h2>${purse('stone', 'lenh')}<div class="arts">${T0.map(c => { const q = L.compCost(c), mx = c.lv >= L.CLV; return `<div><canvas class="mini1" data-p="${c.look}"></canvas><div class="g"><b>${c.name}, cấp ${c.lv}</b><span class="sub">${c.roots.map(i => `${L.ROOTS[i].label} +${dec(L.ROOTS[i].v * L.cPow(c))}%`).join(', ')}</span></div><button class="btn ${L.compOk(st, c) ? 'hot' : ''}" data-a="lvt:${c.id}" ${L.compOk(st, c) ? '' : 'disabled'}>${mx ? 'Tối đa' : can9('dan', L.nlComp(c), 1) + can9('stone', q, 1)}</button></div>`; }).join('') || '<p>Chưa có ai đi theo.</p>'}</div><button class="btn ${st.lenh ? 'hot' : ''}" style="width:100%;margin-top:10px" data-a="mategoto:nguoi">Chiêu mộ, đổi đội hình</button>${end}`); }
  if (k === 'thu') { const p = L.petOf(st), q = p && L.feedCost(p), mx = p && p.lv >= L.PLV; return openSheet(`<h2>Linh thú</h2>${purse('meat', 'egg')}${p ? `<div class="arts"><div><canvas class="mini1" data-pet="${p.k},${+p.mut}"></canvas><div class="g"><b>${L.petName(p)}, cấp ${p.lv}</b><span class="sub">${L.PETS[p.k].label} +${dec(L.PETS[p.k].v * L.pPow(p))}%</span></div><button class="btn hot" data-a="feedt:${p.id}" ${mx || st.meat < q ? 'disabled' : ''}>${mx ? 'Tối đa' : can9('meat', q, 1)}</button></div></div>` : '<p>Chưa có con nào. Trứng rớt từ trùm của mỗi map.</p>'}<button class="btn ${st.egg.some(Boolean) ? 'hot' : ''}" style="width:100%;margin-top:10px" data-a="mategoto:thu">Ấp trứng, đổi linh thú</button>${end}`); }
  const H = L.HEROES[st.hero], n = L.SKN(st.lv); canh9('chieu', 'Chiêu thức', 'Lên cấp trong trận để rút những chiêu này', `<div class="ng9 cu9 bay7">${H.skills.map((x, i) => `<div class="${i % 2 ? 'r' : ''} ${i < n ? '' : 'khoa'}"><i>${i < n ? cIc(i) : LOCK}</i><span><b>${x.name}</b><small>${i < n ? `${x.note}, chờ ${dec(x.cd)} giây` : `Mở khi ${i < 3 ? 'Luyện Khí' : L.REALMS[i - 2]}`}</small></span></div>`).join('')}</div>`, `<p class="hns">Đang rút được ${n}/7 chiêu.</p>`, '#8fd8c4');
}
/* cảnh cả màn có chữ và nút, dùng cho luyện thể, thần thức, nhiệm vụ, sổ, cốt truyện. Đang mở đúng cảnh đó thì chỉ thay chữ */
const canh9 = (loai, ten, sub, than, day, c = '#8fd8c4') => {
  let moi = 0, e = $('#sheet .cs9'); if ($('#veil').hidden || !e || e.dataset.l !== loai) { openSheet(`<div class="hn9 cs9 n-${loai}" data-l="${loai}"><div class="hnd"></div><div class="cst"></div><div class="hnf"></div></div>`); $('#veil').classList.add('hnv'); e = $('#sheet .cs9'); moi = 1; }
  e.style.setProperty('--c', c); e.querySelector('.hnd').innerHTML = `<button class="hnl" data-a="close" aria-label="Quay lại">${ic('lui')}</button><h2>${ten}</h2><p>${sub}</p>`; e.querySelector('.cst').innerHTML = than; e.querySelector('.hnf').innerHTML = day; pics(e);
  if (moi) mo9();
};
function baoSheet() { // ba chí bảo bay trên ba bệ đá; chạm món nào đủ mảnh thì luyện lên một bậc
  canh9('bao', 'Chí bảo', 'Mảnh rơi ở Loạn Tinh Hải và Mộ Lan', `<div class="bb9">${Object.entries(L.BAO).map(([k, x], i) => { const [n, m] = st.bao[k], max = n >= L.BAOMAX, q = max ? 1 : L.baoCan(n), ok = L.baoOk(st, k); return `<button data-a="luyenbao:${k}" class="${ok ? 'ok' : ''} ${n ? '' : 'chua'}" style="--t:${[28.5, 52.8, 77][i]}%;--m:${BAOC[k]};--p:${Math.round(Math.min(1, max ? 1 : m / q) * 360)}deg" ${ok ? '' : 'aria-disabled="true"'}><i>${baoI(k)}</i><span><b>${x.name}</b><em>${'<u></u>'.repeat(n)}${'<u class="k"></u>'.repeat(L.BAOMAX - n)}</em><small class="don8">${x.note(Math.max(1, n)).replace(/\d+% công|đóng băng quái/, m => (m[0] === 'đ' ? m + ', nổ ' : '') + `<b>${num(L.baoDon(st, k))}</b>`)}</small><strong>${max ? 'Đã luyện tới đỉnh' : can9('bao.' + k, q, 1) + can9('stone', L.baoGia(st, k), 1)}</strong></span></button>`; }).join('')}</div>`, `<p class="hns">${mx(0)} <b>${num(st.stone)}</b></p>`, '#8fffc9');
}
/* nhận thưởng: làm việc nhận rồi so trước với sau, món nào tăng thì hình và dòng chữ của nó bay lên giữa màn hình rồi tan */
const QUA9 = [['Linh thạch', () => mx(0), s => s.stone], ['Hoàng Long Đan', () => nlI('dan'), s => s.nl.dan], ['Tụ Linh Đan', () => '<i class="pill" style="--c:#5fc9a4"></i>', s => s.khi.reduce((a, b) => a + b, 0)], ['Chiêu Hiền Lệnh', () => mx(3), s => s.lenh], ['Canh Tinh', () => ctI, s => s.ct], ['Trứng linh thú', () => mx(4), s => s.egg.reduce((a, b) => a + b, 0)], ['Lục dịch', () => vu(15), s => Math.floor(s.dew)]];
function bayQua(nhan) {
  const a = QUA9.map(q => q[2](st)), ok = nhan(); if (!ok) return ok;
  const d = QUA9.map((q, i) => [q[0], q[1](), q[2](st) - a[i]]).filter(x => x[2] > 0); $('#app>.nq9')?.remove(); if (!d.length) return ok;
  const e = document.createElement('div'); e.className = 'nq9'; e.setAttribute('role', 'status'); e.innerHTML = d.map(([n, i, v], k) => `<p style="--i:${k}">${i}<b>+${num(v)} ${n}</b></p>`).join(''); $('#app').append(e); setTimeout(() => e.remove(), 2300 + d.length * 140); return ok;
}
let tuuN = '';
function thapSheet() { // tháp cao dần từ dưới lên: năm tầng của khu đang leo, trên cùng là trùm
  const F = st.thap + 1, b = Math.floor((F - 1) / 5) * 5, M = L.MAPS[L.thapMap(F)], qua = f => { const q = L.thapQua(st, f); return `<span>${mx(0)}<b>${num(q.stone)}</b></span>${q.khi ? '<span><i class="pill" style="--c:#5fc9a4"></i><b>1</b></span>' : ''}${q.lenh ? `<span>${mx(3)}<b>${q.lenh}</b></span><span>${ctI}<b>${q.ct}</b></span>` : ''}${q.manh ? `<span>${baoI('dinh')}<b>${q.manh}</b></span>` : ''}`; };
  canh9('thap', 'Trấn Yêu Tháp', `Khu ${M.name}, tầng ${b + 1} tới ${b + 5}`, `<div class="th9">${[5, 4, 3, 2, 1].map(j => { const f = b + j; return `<div class="${f < F ? 'qua' : f === F ? 'nay' : ''} ${j === 5 ? 'trum' : ''}" style="--x:${j === 5 ? 0 : j % 2 ? -1 : 1}"><i><canvas data-f="${j === 5 ? M.boss : M.foes[(j - 1) % 2]}"></canvas>${f < F ? ic('xong') : ''}</i><b>${f}</b></div>`; }).join('')}</div>`, `<p class="hns tq9">${qua(F)}</p><button class="go" data-a="leo">Leo tầng ${F}</button><p class="hns">Ngã ở tầng nào, lần sau leo lại từ tầng đó.</p>`, '#ffcf7a');
}
/* Đại yêu: trùm của tuần. Giữa là hình trùm, dưới là luật, thưởng và tám dấu ấn */
function tuanSheet() {
  const T = L.tuanNay(nay()), M = L.MAPS[T.map], F = L.FOES[M.boss], co = L.tuanCo(st, nay()), con = 7 - (new Date(nay()).getDay() + 6) % 7;
  canh9('tuan', 'Đại yêu', `Còn ${con} ngày thì đổi trùm khác`, `<div class="ty9"><img src="${D9('b_' + (M.id))}" alt=""><h3>${F.name}</h3><p><b>${T.name}</b>${T.note}</p><div class="da9" aria-label="Dấu ấn đã có ${st.dau.length}/8">${L.MAPS.map(m => `<i class="${st.dau.includes(m.id) ? 'co' : ''} ${m.id === M.id ? 'nay' : ''}"><canvas data-f="${m.boss}"></canvas></i>`).join('')}</div></div>`,
    `<p class="hns tq9">${co ? `<span>${ic('do')}<b>Pháp bảo, dấu tuần</b></span><span>${ctI}<b>5</b></span>` : `<span>${ic('xong')}<b>Đã nhận thưởng tuần này</b></span>`}</p><button class="go" data-a="danhtuan">Khiêu chiến</button><p class="hns">Hạ trong ba phút, đừng đứng yên lâu. Thua không mất gì, đánh lại tùy ý.</p>`, '#ff9a7a');
}
function tuuSheet() { // mỗi hàng một việc: hình, việc cần làm kèm tiến độ, phần thưởng. Nhận được lên đầu, xong hết xuống cuối
  const H = { kill: '<canvas data-f="soi"></canvas>', boss: '<canvas data-f="loi"></canvas>', lien: '<i class="ch8" style="--i:3;--h:0"></i>', xa: '<i class="dat9"></i>', canh: `<canvas data-p="${L.HEROES[st.hero].id}"></canvas>`, ban: '<canvas data-p="linh"></canvas>', bo: pcOf('hs', 1), cay: mx(1) };
  const A = Object.keys(L.TTUU).map(k => [k, L.tuu(st, k)]).sort((a, b) => b[1].ok - a[1].ok || a[1].xong - b[1].xong), cho = A.filter(x => x[1].ok).length, cap = n => n < 1 ? 'Phàm nhân' : L.REALMS[L.realm(n)], so = n => n.toLocaleString('vi-VN');
  canh9('tuu', 'Thành tựu', cho ? `${cho} phần thưởng chờ nhận` : 'Làm đủ việc thì về đây nhận thưởng', `<div class="tt7">${A.map(([k, x]) => `<div class="${x.ok ? 'ok' : ''} ${x.xong ? 'xong' : ''}"><span class="h7">${H[k]}</span><span class="v7"><b>${x.note.replace(/\d{4,}/, m => so(+m))}</b><s style="--p:${x.xong ? 100 : Math.min(100, x.n / x.at * 100)}%"></s><small>${k === 'canh' ? `Đang ở ${cap(x.n)}` : `${so(x.xong ? x.n : Math.min(x.n, x.at))}/${so(x.at)}`}<em>Bậc ${Math.min(5, x.b + 1)}/5</em></small></span>${x.ok ? `<button class="q7 nhan9" data-a="tuuk:${k}"><span>${mx(0)}${num(x.thach)}</span>${x.lenh ? `<span>${mx(3)}${x.lenh}</span>` : ''}<em>Nhận</em></button>` : `<span class="q7">${x.xong ? ic('xong') : `<span>${mx(0)}${num(x.thach)}</span>${x.lenh ? `<span>${mx(3)}${x.lenh}</span>` : ''}`}</span>`}</div>`).join('')}</div>`, tuuN ? `<p class="hns up">${tuuN}</p>` : '', '#ffd98a'); tuuN = '';
}
function luyenSheet(k) { // vòng ba mươi hạt là ba mươi tầng
  const s = L.heroStats(st), v = st[k], q = L.artCost(v), F = k === 'the' ? [['Máu', 'hp'], ['Thủ', 'def']] : [['Công', 'atk'], ['Tầm hút', 'mag']], b = L.heroStats({ ...st, [k]: Math.min(30, v + 1) }), M = L.artMax(st), max = v >= 30, tran = v >= M, u = x => x === 'mag' ? '%' : ''; const nk = k === 'the' ? 'cot' : 'hon'; let n = 0, sum = 0, sn = 0; while (v + n < M && sum + L.artCost(v + n) <= st.stone && sn + L.nlArt(v + n) <= st.nl[nk]) { sum += L.artCost(v + n); sn += L.nlArt(v + n++); }
  canh9(k, L.ARTS[k].name, k === 'the' ? 'Rèn thân thể dưới thác, thêm máu và thủ' : 'Tĩnh tọa giữa biển thức, thêm công và tầm hút',
    `<div class="vh9">${Array.from({ length: 30 }, (_, i) => `<i class="${i < v ? 'f' : i >= M ? 'x' : i === v ? 'n' : ''}" style="--a:${i * 12}deg"></i>`).join('')}<b>${v}</b><small>tầng${max ? ' cao nhất' : ' / ' + M}</small></div><div class="cc9">${F.map(([t, x]) => `<p><small>${t}</small><b>${num(s[x])}${u(x)}</b>${max ? '' : `<em>${ic('len')}${num(b[x])}${u(x)}</em>`}</p>`).join('')}</div>`,
    max ? '<p class="hns">Đã luyện tới tầng cao nhất.</p>' : tran ? `<p class="hns">${st.lv < 14 ? 'Tới Trúc Cơ' : 'Lên tiểu cảnh giới kế'} là luyện tiếp được.</p>` : `<p class="hns">${L.NL[nk].name} rơi từ ${L.NL[nk].at}</p><p class="gia7">${can9(nk, L.nlArt(v))}${can9('stone', q)}</p><div class="hnb"><span></span><button class="go ${n ? '' : 'off'}" data-a="${n ? 'train:' + k : thieu9([nk, L.nlArt(v)], ['stone', q])}">Luyện</button>${n > 1 ? vongN('trainmax:' + k, 1, true, ic('len'), 'Luyện hết', `${n} tầng`) : '<span></span>'}</div>`, k === 'the' ? '#ff9a6a' : '#8fb8ff');
}
const again = () => { save(); draw(); upk && !$('#veil').hidden && upSheet(upk); };
/* avatar và khung: hình ở images/generated/avatar.webp (hàng trên Hàn Lập, hàng dưới Nam Cung Uyển) và images/generated/khung-avatar.webp (sáu khung cảnh giới, tám khung thành tựu) */
const avO = (a, k) => `<i class="a" style="--x:${a};--y:${st.hero ? 1 : 0}"></i>${k ? `<i class="k" style="--x:${L.KHUNG.indexOf(k) % 7};--y:${L.KHUNG.indexOf(k) / 7 | 0}"></i>` : ''}`;
const avI = () => { const v = L.avDang(st); return `<button class="av9" data-a="avatar" ${B ? 'tabindex="-1"' : ''} aria-label="Đổi avatar và khung">${avO(v.a, v.k)}</button>`; };
const AVC = ['Phàm Nhân', ...L.REALMS.slice(0, 5)], avMo = () => L.KHUNG.filter(k => L.khungCo(st, k)).length; let avN = '';
function avSheet() {
  const v = L.avDang(st), b = L.bacAv(st), ten = k => k[0] === 'c' && k.length === 2 ? AVC[+k[1]] : L.TTUU[k].name; ui.av = avMo(); saveUi();
  canh9('av', 'Avatar và khung', 'Lên cảnh giới và làm trọn thành tựu để có thêm', `<div class="avt7"><div class="av9 to">${avO(v.a, v.k)}</div><div class="avl6">${AVC.map((n, i) => `<button class="av9 ${i === v.a ? 'on' : ''} ${i > b ? 'khoa' : ''}" data-a="avchon:a${i}" aria-pressed="${i === v.a}" aria-label="Avatar ${n}${i > b ? ', chưa mở' : ''}">${avO(i)}</button>`).join('')}</div><div class="avl7">${L.KHUNG.map(k => `<button class="av9 ${k === v.k ? 'on' : ''} ${L.khungCo(st, k) ? '' : 'khoa'}" data-a="avchon:k${k}" aria-pressed="${k === v.k}" aria-label="Khung ${ten(k)}${L.khungCo(st, k) ? '' : ', chưa mở'}">${avO(v.a, k)}</button>`).join('')}</div></div>`,
    `<p class="hns">${avN || `Khung ${ten(v.k)}`}</p>`, '#ffd98a'); avN = '';
}
/* bảng chỉ số: chạm con số nào thì số đó sáng và bên dưới kể nó được cộng từ đâu */
let csK = 'atk';
const csDi = g => ({ canh: 'up:canh', the: 'up:the', than: 'up:than', ky: 'ky', phap: 'baggo:phap', nguoi: 'mategoto:nguoi', thu: 'mategoto:thu' })[g] || (/^do/.test(g) ? 'slot:' + g[2] : '');
function allStat() {
  const s = L.heroStats(st), o = k => `<button data-a="stat:${k}" class="${k === csK ? 'on' : ''}" aria-pressed="${k === csK}">${SN[k]}<b>${val(k, s[k])}</b></button>`;
  const { a } = L.chiTiet(st, csK), N = innerHeight < 620 ? 5 : 7, co = a.filter(x => x.id !== 'qua'), qua = a.find(x => x.id === 'qua'), hien = co.length > N ? co.slice(0, N - 1) : co, du = co.slice(hien.length), so = v => (v < 0 ? '−' : '+') + val(csK, Math.abs(v));
  const dong = (n, v, p, di) => `<li${di ? ` data-a="${di}"` : ''}><span>${n}${p ? `<small>+${num(p)}%</small>` : ''}</span><b>${so(v)}</b></li>`;
  openSheet(`<h2>Chỉ số</h2>${fBar()}<div class="stats cs7 n4">${['atk', 'crit', 'spd', 'cdr'].map(o).join('')}</div><div class="stats cs7 n5">${['hp', 'def', 'ls', 'mv', 'mag'].map(o).join('')}</div>
  <h3>${SN[csK]} ${val(csK, s[csK])} cộng từ</h3><ul class="srcs cs8" style="min-height:${N * 31}px">${hien.map(x => dong(x.name, x.v, x.phan, csDi(x.id))).join('')}${du.length ? dong(`${du.length} nguồn nhỏ khác`, du.reduce((n, x) => n + x.v, 0)) : ''}${qua ? dong('Vượt mức, bị giảm', qua.v) : ''}${a.length ? '' : '<li><span>Chưa có gì cộng vào đây.</span></li>'}</ul>`);
}
const cIc = i => `<var class="ch8" style="--i:${i};--h:${st.hero}"></var>`; // hình chiêu của nhân vật chính (ve/that/chieu.py)
/* nửa trên của túi: trang bị bên trái, nhân vật đứng giữa (vẽ trên canvas), ngoại trang bên phải */
function gearCols(s) {
  const up = i => st.bag.some(x => x.s === i && L.better(st, x)), one = i => { const it = st.eq[i]; return `<button class="it ${it ? 'q' + it.r : ''}" data-a="slot:${i}" style="${it ? `--c:${V.RC[it.r]}` : ''}" aria-label="${L.SLOTS[i].name}${it ? ': ' + nm(it) : ': trống'}">${it ? pic(it) + (it.b ? `<s style="--b:${L.SETS[it.b].c}"></s>` : '') : ic('s' + i)}${it && st.cu[i] ? `<strong class="cu9">+${st.cu[i]}</strong>` : ''}${up(i) ? '<u></u>' : ''}</button>`; };
  return `<div class="col">${[0, 1, 2].map(one).join('')}</div><div class="col r">${[3, 4].map(one).join('')}<button class="ot ${st.skin ? 'on' : ''}" data-a="bag:phuc" aria-label="Trang phục${st.skin ? ': ' + L.SKINS[st.skin] : ''}">${st.skin ? `<canvas data-s="${st.skin}"></canvas>` : ic('do')}</button></div>`;
}
let tryK = ''; // đang mặc thử trên người, chưa có thật
function skinSheet(k) { // bộ chưa có: chỉ nói nơi rớt
  const f = L.SKINFROM[k], top = `<div class="risen lock"><canvas data-s="${k}"></canvas></div><h2 class="mid">${L.SKINS[k]}</h2>`, end = '<button class="big" style="margin-top:12px" data-a="close">Đóng</button>';
  if (f.soon) return openSheet(`${top}<p class="mid">Sẽ rớt ở map ${f.soon}, map này chưa mở.</p>${end}`);
  const F = L.FOES[f.foe], G = L.MAPS.find(m => m.id === f.map);
  if (!L.mapOpen(st, L.MAPS.indexOf(G))) return openSheet(`${top}<p class="mid">Rớt ở ${G.name}. Con nào rớt thì mở map rồi biết.</p>${end}`);
  openSheet(`${top}<ul class="srcs"><li>Map<b>${G.name}</b></li><li>${F.boss ? 'Trùm' : 'Quái'}<b>${F.name}</b></li></ul><p class="sub">Tỉ lệ rất thấp, hoàn toàn hên xui.${F.boss ? '' : ' Con tinh anh hoặc thủ lĩnh cùng loài dễ rớt hơn con thường.'} Chỗ khác không rớt bộ này.</p>${end}`);
}
/* nhiệm vụ ngày */
const dstr = () => ngay(nay()); function ngay(t) { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
const tday = () => B ? st.day : (L.homNay(st, dstr()), L.today(st, dstr())), dayHot = () => { const D = tday(); return D.t.some(t => !t.got && t.n >= L.TASKS[t.k].n) || (!D.all && D.t.every(t => t.got)); };
function dailySheet() { // cả màn: ba việc treo so le, rương lớn ở dưới cho ngày làm trọn
  const D = tday(), done = D.t.filter(t => t.got).length, IC = { kill: 'guom', zone: 'duong', boss: 'don', meet: 'bao', brew: 'dan', water: 'giot', gear: 'do' }, M = L.MAPS.find(m => m.id === D.map);
  const vong = (i, ten, sub, p, ok, got, k, cl) => `<button data-a="claim:${i}" class="${cl} ${ok ? 'ok' : ''} ${got ? 'got' : ''}" style="--p:${Math.round(p * 360)}deg" ${ok ? '' : 'disabled'} aria-label="${ten}, ${got ? 'đã nhận' : sub}"><i>${ic(got ? 'xong' : I[k] ? k : 'lich')}</i><span><b>${ten}</b><small>${got ? 'Đã nhận' : ok ? 'Nhận' : sub}</small></span></button>`;
  canh9('ngay', 'Nhiệm vụ ngày', `Hôm nay ${M.name} rớt đồ gấp ${dec(L.DAYDROP)}`, `<div class="ng9">${D.t.map((t, i) => { const n = L.TASKS[t.k].n; return vong(i, L.TASKS[t.k].name, `${Math.min(t.n, n)}/${n}`, Math.min(1, t.n / n), !t.got && t.n >= n, t.got, IC[t.k], i % 2 ? 'r' : ''); }).join('')}${vong(3, 'Xong cả ba', `${done}/3`, done / 3, !D.all && done === 3, D.all, 'ruong', 'to')}</div>`,
    `<p class="hns">Mỗi việc ${num(L.dayPay(st))} linh thạch, ${L.nlNgay(st)} Hoàng Long Đan.<br>Xong cả ba thêm Tụ Linh Đan, Chiêu Hiền Lệnh${L.gardenOpen(st) ? ', 3 giọt lục dịch' : ''}.</p>`, '#ffd98a');
}
/* điểm danh: bảy chặng trên dòng sông, nhận xong thì chặng sáng lên */
function ddSheet() {
  const ok = L.ddOk(st, dstr()), at = ok ? st.dd.n % 7 : (st.dd.n + 6) % 7, r = Math.max(0, L.realm(st.lv)), N = { stone: ['Linh thạch', mx(0)], khi: ['Tụ Linh Đan', '<i class="pill" style="--c:#5fc9a4"></i>'], lenh: ['Chiêu Hiền Lệnh', mx(3)], ct: ['Canh Tinh', ctI], egg: ['Trứng linh thú', mx(4)] };
  const P = [0, 1, 2, 3, 4, 5, 6].map(i => [i === 6 ? 50 : i % 2 ? 73 : 27, 91 - i * 14.2]), d = P.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = P[i - 1], m = (b + y) / 2; return `C${a} ${m} ${x} ${m} ${x} ${y}`; }).join('');
  canh9('dd', 'Điểm danh', 'Nghỉ ngày nào cũng không mất chuỗi', `<div class="tr9 dd9"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>${P.map(([x, y], i) => { const [k, n] = L.ddQua(st, i), got = i < at || i === at && !ok; return `<button class="${got ? 'got' : ''} ${i === at && ok ? 'nay' : ''} ${i === 6 ? 'to' : ''}" style="left:${x}%;top:${y}%" ${i === at && ok ? 'data-a="ddnhan"' : 'disabled'} aria-label="Ngày ${i + 1}: ${N[k][0]} ${num(n)}${got ? ', đã nhận' : ''}"><var class="o9">${N[k][1]}${got ? `<u>${ic('xong')}</u>` : ''}</var><b>${num(n)} ${N[k][0]}</b>${i === at && ok ? '<em>Nhận</em>' : ''}</button>`; }).join('')}</div>`,
    ok ? '' : '<p class="hns">Mai lại ghé nhận tiếp nhé.</p>', '#ffd98a');
}
/* sổ sưu tập */
let albK = 'bo';
function albumSheet() {
  L.jot(st); const A = L.ALBUM[albK], P = L.page(st, albK), have = k => A.has(st, k), cut = '???';
  const cell = (k, img, name, co = have(k)) => `<div class="${co ? '' : 'no'}">${img}<small>${co ? name : cut}</small></div>`, an = k => st.dau.includes(L.MAPS.find(m => m.boss === k)?.id);
  const body = albK === 'bo' ? L.MAPS.map((m, i) => { const op = L.mapOpen(st, i); return `<div class="srow ${op ? '' : 'shut'}"><b style="color:${op ? L.SETS[m.id].c : '#8f89a8'}">${op ? L.SETS[m.id].name : cut + LOCK}</b><span>${[0, 1, 2, 3, 4].map(s => pcOf(m.id, s, have(m.id + s) ? '' : 'no')).join('')}</span></div>`; }).join('')
    : `<div class="acol">${A.all().map(k => albK === 'thu' ? cell(k, `<canvas data-pet="${k[1]},${k[0] === 'm' ? 1 : 0}"></canvas>`, k[0] === 'm' ? L.PETS[k[1]].di : L.PETS[k[1]].name) : albK === 'phap' ? cell(k, sachI(k), L.ARTBOOK[k].name) : albK === 'trum' ? cell(k, `<canvas data-f="${k}"></canvas>${an(k) ? '<u class="an8" aria-label="Dấu ấn Đại yêu"></u>' : ''}`, L.FOES[k].name, have(k) || an(k)) : cell(k, `<canvas data-s="${k}"></canvas>`, L.SKINS[k])).join('')}</div>`;
  canh9('so', 'Sổ sưu tập', `${A.label} +${A.v * P.tier}%, ${P.tier < 3 ? `gom ${P.at[P.tier]} để lên +${A.v * (P.tier + 1)}%` : 'đã đủ trang này'}`, `<div class="so9 album k-${albK}">${body}</div>`,
    `<div class="so8">${Object.entries(L.ALBUM).map(([k, a]) => { const p = L.page(st, k); return `<button data-a="alb:${k}" class="${k === albK ? 'on' : ''}" style="--p:${Math.round(p.n / p.all * 360)}deg"><i>${p.n}</i><b>${a.name}</b></button>`; }).join('')}</div>`, '#ffd98a');
}
/* dược viên */
const vu = i => `<i class="vu" style="--x:${i % 5};--y:${i / 5 | 0}"></i>`, seedI = k => 16 + L.PLANT[k].i, matI = k => 20 + L.PLANT[k].i, plantI = p => L.PLANT[p.k].i * 3 + (p.y >= 1000 ? 2 : p.y >= 100 ? 1 : 0);
const pName = p => p.k === 'lt' && p.y >= 10000 ? L.PLANT.lt.old : L.PLANT[p.k].name, years = y => y >= 10000 ? 'Vạn năm' : num(Math.floor(y)) + ' năm', canReap = p => L.ageOf(p.y) >= (p.k === 'thao' ? 1 : 2);
const gardenHot = () => { L.grow(st, nay()); const n = L.plots(st); return st.plot.slice(0, n).some(p => p && L.ageOf(p.y) === 3) || (st.plot.slice(0, n).includes(null) && Object.values(st.seed).some(Boolean)); };
/* ba phòng trong động phủ: tranh cả màn vẽ ở phong.js, ở đây chỉ có chữ và nút. Dựng một lần, sau đó chỉ thay phần chữ để hoạt cảnh chạy liền */
const phong9 = (loai, ten, sub, than, day, data) => {
  let e = $('#sheet .ph9'); if ($('#veil').hidden || !e || e.dataset.l !== loai) {
    openSheet(`<div class="hn9 ph9" data-l="${loai}"><canvas class="hnh"></canvas><div class="hnd"></div><div class="pht"></div><div class="hnf"></div></div>`); $('#veil').classList.add('hnv'); e = $('#sheet .ph9'); V.phong.play(e.querySelector('.hnh'), { loai, calm, ...data });
  }
  e.querySelector('.hnd').innerHTML = `<button class="hnl" data-a="close" aria-label="Quay lại">${ic('lui')}</button><h2${ten.length > 18 ? ' style="font-size:21px"' : ''}>${ten}</h2><p>${sub}</p>`; e.querySelector('.pht').innerHTML = than; e.querySelector('.hnf').innerHTML = day; if (loai === 'vuon' && !e.dataset.k) { e.dataset.k = 1; keoHat(e); } return e;
};
const bao9 = (e, t) => { e?.querySelector('.tease')?.remove(); const p = document.createElement('p'); p.className = 'tease ok'; p.setAttribute('role', 'status'); p.textContent = t; e?.append(p); };
const gio9 = m => m >= 90 ? `${Math.round(m / 60)} giờ` : `${Math.max(1, Math.ceil(m))} phút`, svg9 = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
/* nhấc hạt lên rồi lướt ngón tay: đi qua luống trống nào thì gieo luống đó, hết hạt thì thôi */
function keoHat(e) {
  let k = '', g = null, x0 = 0, y0 = 0, px = 0, py = 0, n = 0, bo = 0;
  const trong = (x, y) => { const r = e.getBoundingClientRect(), W = r.width, H = r.height, w = Math.min(W * .4, H * .212); return V.phong.LUONG.findIndex(([a, b, s], i) => i < L.plots(st) && !st.plot[i] && Math.hypot((x - r.left - a * W) / (w * s * .5), (y - r.top - b * H) / (w * s * .4)) < 1); };
  const thu = (x, y) => { const i = trong(x, y); if (i < 0 || !st.seed[k] || !L.plant(st, i, k)) return; plotSel = i; n++; V.phong.gieo(i); beep(300 + n * 60, 500 + n * 60, .15); save(); if (g) g.querySelector('em').textContent = st.seed[k]; };
  e.addEventListener('pointerdown', v => { const b = v.target.closest('.hat9 button'); if (!b) return; k = b.dataset.a.slice(4); x0 = px = v.clientX; y0 = py = v.clientY; n = 0; g = null; try { e.setPointerCapture(v.pointerId); } catch {} bo = 0; });
  e.addEventListener('pointermove', v => {
    if (!k) return; const x = v.clientX, y = v.clientY - (v.pointerType === 'touch' ? 34 : 0); // nâng hạt lên trên ngón tay cho dễ thấy
    if (!g) { if (Math.hypot(v.clientX - x0, v.clientY - y0) < 8) return; g = document.createElement('div'); g.className = 'keo9'; g.innerHTML = `${vu(seedI(k))}<em>${st.seed[k]}</em>`; e.append(g); e.classList.add('dang'); px = x; py = y; }
    const r = e.getBoundingClientRect(); g.style.transform = `translate(${x - r.left - 30}px,${y - r.top - 32}px)`; const m = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) / 14)); for (let j = 1; j <= m; j++) thu(px + (x - px) * j / m, py + (y - py) * j / m); px = x; py = y; g.classList.toggle('het', !st.seed[k]);
  });
  const tha = v => { if (!k) return; const h = k, keo = g; k = ''; g?.remove(); g = null; e.classList.remove('dang'); if (v.type === 'pointercancel') return gardenSheet(); if (!keo) { act.sow(h); return; } if (st.plot[plotSel] && Object.values(st.seed).some(Boolean)) { const i = st.plot.findIndex((p, j) => !p && j < L.plots(st)); if (i >= 0) plotSel = i; } gardenSheet(); };
  e.addEventListener('pointerup', tha); e.addEventListener('pointercancel', tha); e.addEventListener('click', v => { if (v.detail && v.target.closest('.hat9 button')) { v.stopPropagation(); v.preventDefault(); } }, true);
}
let plotSel = 0, lonT = 0;
const vuonQ = () => { if (performance.now() - lonT > 1000) { lonT = performance.now(); L.grow(st, nay()); } const n = L.plots(st); return { chon: plotSel, o: st.plot.map((p, i) => i >= n ? { khoa: L.REALMS[i - 2] } : p ? { k: p.k, gia: L.ageOf(p.y), tuoi: plantI(p) % 3 + 1, con: years(p.y), hai: canReap(p), phan: p.y >= 10000 ? 1 : (p.y - L.AGES[L.ageOf(p.y)]) / (L.AGES[L.ageOf(p.y) + 1] - L.AGES[L.ageOf(p.y)]) } : {}) }; };
function gardenSheet() {
  L.grow(st, nay());
  const n = L.plots(st), p = st.plot[plotSel], dew = Math.floor(st.dew), seeds = Object.keys(L.PLANT).filter(k => st.seed[k]), w = p && p.k !== 'thao', g = p ? L.ageOf(p.y) : 0, nx = p && L.AGES[g + 1], can = p && canReap(p), cho = p && !can ? (L.AGES[w ? 2 : 1] - p.y) / 4 : 0;
  const nut = st.plot.map((q, i) => { const [x, y, k] = V.phong.LUONG[i]; return `<button style="left:${x * 100}%;top:${y * 100}%" data-a="${i >= n ? 'why:plots_' + i : 'plot:' + i}" aria-label="${i >= n ? 'Luống khóa, mở khi tới ' + L.REALMS[i - 2] : q ? pName(q) + ', ' + years(q.y) : 'Luống trống'}"></button>`; }).join('');
  phong9('vuon', 'Dược viên', `${num(st.herb)} linh thảo · ${num(st.van)} linh dược vạn năm`, `<div class="lu9 plots">${nut}</div>`,
    p ? `<p class="hns"><b>${pName(p)}, ${L.AGEN[g]}</b><br>${w ? g > 2 ? 'Hái được gỗ vạn năm, rèn Linh bảo.' : g > 1 ? 'Hái được gỗ ngàn năm, rèn Pháp bảo. Để vạn năm thì rèn Linh bảo.' : 'Đủ ngàn năm mới dùng rèn vũ khí được.' : g ? `Hái được ${L.HERB[g]} linh thảo${g > 2 ? ' và 1 linh dược vạn năm' : `, ${L.AGEN[g + 1]} được ${L.HERB[g + 1]}`}.` : `Đủ trăm năm thì hái được ${L.HERB[1]} linh thảo.`}</p><div class="hnb">${vongN(dew || !nx ? 'water' : 'tim:dew_1', st.dew / L.DEWMAX, dew && nx, svg9(GEM[1]), nx ? 'Nhỏ lục dịch' : 'Đã vạn năm', `còn ${dew} giọt`)}<button class="go ${can ? '' : 'off'}" data-a="reap" ${can ? '' : 'disabled'}>${can ? 'Thu hoạch' : `Còn ${gio9(cho)}`}</button><span></span></div>`
      : seeds.length ? `<p class="hns"><b>Luống trống</b><br>Kéo hạt lướt qua các luống để gieo.</p><div class="hat9">${seeds.map(k => `<button data-a="sow:${k}">${vu(seedI(k))}<em>${st.seed[k]}</em><b>${L.PLANT[k].name}</b></button>`).join('')}</div>`
        : '<p class="hns"><b>Luống trống</b><br>Chưa có hạt hay gốc cây. Tinh anh, thủ lĩnh và trùm hay làm rớt.</p>', { st: vuonQ });
}
let armSel = '', armT = 0;
const armO = k => L.mapOpen(st, L.MAPS.findIndex(m => m.id === k)), armK = Object.keys(L.PLANT).filter(k => k !== 'thao');
function forgeSheet() {
  if (!armSel) armSel = armK.find(k => armO(k) && st.wood[k][0] + st.wood[k][1]) || armK.find(armO) || armK[0];
  const k = armSel, P = L.PLANT[k], mo = armO(k), a = armT, c = L.forgeCost(st, a), far = a && L.realm(st.lv) < 3, ok = mo && !far && st.wood[k][a] && st.mat[k] >= c.mat && st.stone >= c.stone, T = L.temperCost(st), own = [...st.eq, ...st.bag].filter(x => x?.x && x.b === k), low = own.find(x => x.lv < L.gearCap(st.lv)), tok = low && st.mat[k] >= T.mat && st.stone >= T.stone;
  const dat = L.MAPS.find(m => m.id === k).name;
  const e = phong9('ren', mo ? nm({ x: 1, b: k, w: L.setW(st, k) }) : '???', mo ? `Vũ khí bản mệnh · hệ ${L.WEAPS[L.setW(st, k)].name} · ${L.SETS[k].name}` : `Mở khi tới ${dat}`,
    `${mo ? `<ul class="hng n3">${gem9(`go${a}.${k}`, 1)}${gem9('mat.' + k, c.mat)}${gem9('stone', c.stone)}</ul>` : ''}${[-1, 1].map(d => `<button class="hnq ${d > 0 ? 'r' : ''}" data-a="arm:${armK[(armK.indexOf(k) + d + armK.length) % armK.length]}" aria-label="Vũ khí ${d > 0 ? 'sau' : 'trước'}">${ic('lui')}</button>`).join('')}`,
    `<div class="bac8">${[0, 1].map(i => `<button data-a="armt:${i}" class="${i === a ? 'on' : ''}" style="--c:${V.RC[2 + i]}">${L.RARITY[2 + i].name}</button>`).join('')}</div><p class="hns">${far ? 'Linh bảo cần cảnh giới Nguyên Anh.' : 'Dòng phụ luôn cao nhất. Gỗ trồng trong dược viên.'}</p><div class="hnb">${low ? vongN(tok ? 'temper:' + low.id : thieu9(['mat.' + k, T.mat], ['stone', T.stone]), st.mat[k] / T.mat, tok, ic('len'), 'Tế luyện', `lên bậc ${L.gearCap(st.lv)}`) : '<span></span>'}<button class="go ${ok ? '' : 'off'}" data-a="${ok ? 'mk:' + a : mo && !far && thieu9([`go${a}.${k}`, 1], ['mat.' + k, c.mat], ['stone', c.stone])}" ${ok || mo && !far ? '' : 'disabled'}>Rèn</button>${st.eq.some(Boolean) ? vongN('cuong:0', 0, 1, ic('guom'), 'Cường hóa', 'đồ đang mặc') : '<span></span>'}</div>`,
    { st: () => ({ vk: V.phong.vk(armSel, L.setW(st, armSel), L.SETS[armSel].w), mau: V.RC[2 + armT], mo: armO(armSel) }) });
  if (!e.dataset.v) { e.dataset.v = 1; vuotPhong(e); }
}
function vuotPhong(e) { let x0 = null; e.addEventListener('pointerdown', v => { x0 = v.target.closest('button') ? null : v.clientX; }); e.addEventListener('pointerup', v => { if (x0 === null) return; const d = v.clientX - x0; x0 = null; if (Math.abs(d) > 42) e.querySelectorAll('.hnq')[d < 0 ? 1 : 0]?.click(); }); }
/* phòng đan */
let danSel = 'khi';
function danSheet() {
  const rl = L.realm(st.lv), k = danSel, q = L.brewCost(st, k), khi = k === 'khi', cao = khi || L.REALMS[rl + 1], n = Math.min(99, Math.floor(st.herb / q.herb), q.stone ? Math.floor(st.stone / q.stone) : 99), ok = n > 0 && cao;
  phong9('dan', L.PILLS[k].name, `Dùng cho cảnh giới ${L.REALMS[rl]} · đang có ${num(khi ? st.khi[rl] : st.dot[rl])}`,
    `<ul class="hng n3 dan">${gem9('herb', q.herb)}${q.stone ? gem9('stone', q.stone) : ''}</ul>`,
    `<div class="bac8">${Object.keys(L.PILLS).map(x => `<button data-a="dansel:${x}" class="${x === k ? 'on' : ''}" style="--c:${x === 'khi' ? '#7fe0b8' : '#ff9a6a'}">${L.PILLS[x].name}</button>`).join('')}</div><p class="hns">${khi ? `Mỗi viên thêm ${num(L.pillXp(rl))} tu vi.` : cao ? 'Mỗi viên thêm một lớp khiên lúc độ kiếp.' : 'Đã tới cảnh giới cao nhất.'}</p><div class="hnb"><span></span><button class="go ${ok ? '' : 'off'}" data-a="${ok || !cao ? 'brew:1' : thieu9(['herb', q.herb], ['stone', q.stone])}" ${cao ? '' : 'disabled'}>Luyện 1 viên</button>${n > 1 && cao ? vongN('brew:' + n, 1, 1, ic('len'), 'Luyện hết', n + ' viên') : '<span></span>'}</div>`,
    { st: () => ({ dan: 'ph_d' + danSel, mau: danSel === 'khi' ? '#6fe0b4' : '#ff8a5a', mieng: MIENG, bung: BUNG }) });
}
const MIENG = [.5, .45], BUNG = [.5, .715]; // miệng và bụng lò trên tranh ph_dan
/* Đệ Nhị Nguyên Anh */
const phuI = k => `<i class="ph4" style="--i:${Object.keys(L.PHU).indexOf(k)}"></i>`;
const KYV = { kim: [50, 41.5], moc: [17.5, 50.5], hoa: [83, 50.5], thuy: [26, 66.5], tho: [74.5, 66.5] }, KYN = { kim: [1, 'công'], moc: [1, 'máu'], thuy: [1, 'tốc đánh'], hoa: [2, 'lực chí mạng'], tho: [2, 'thủ'] }, KYC = { kim: '#fff0c0', moc: '#7dffb4', thuy: '#7fc4ff', hoa: '#ff8a66', tho: '#f0c070' };
const kyNac = () => Math.floor(Math.min(...Object.values(st.ky)) / 6); // cả năm lá cùng đạt bậc 6, 12, 18, 24 thì vòng trận đổi một nấc
let kyM = '', kyS = '';
function kySheet() { // trận kỳ: năm lá cắm quanh vòng trận, chạm lá nào nâng lá đó
  const T = L.kyTran(st), n = kyNac(), K = Object.keys(KYV);
  canh9('ky', 'Trận kỳ', n ? `Vòng trận nấc ${n}/4` : 'Năm lá cùng bậc 6 thì vòng trận sáng thêm', `<div class="kyb">${K.map((k, i) => { const b = st.ky[k], [x, y] = KYV[k], full = b >= L.KYMAX, g = L.kyGia(st, k), ok = L.kyOk(st, k); return `<button data-a="kyup:${k}" class="${ok ? 'ok' : ''} ${x > 60 ? 'ph' : x < 40 ? 'tr' : ''} ${kyM === k ? 'moi' : ''}" style="left:${x}%;top:${y}%;--c:${KYC[k]};--i:${Object.keys(L.KY).indexOf(k)}" aria-label="${L.KY[k].name} bậc ${b}"><i></i><span><b>${L.KY[k].name} ${b}<small>/${T}</small></b><em>+${dec(KYN[k][0] * b)}% ${KYN[k][1]}</em>${full || b >= T ? '' : `${can9('stone', g.stone, 2)}${can9('ct', g.ct, 2)}`}</span></button>`; }).join('')}</div>`,
    `<p class="hns ${kyS ? 'up' : ''}">${kyS || (K.every(k => st.ky[k] >= T) ? T < L.KYMAX ? 'Vào Hóa Thần mới nâng tiếp được.' : 'Cả năm lá đã tới đỉnh.' : K.some(k => L.kyOk(st, k)) ? 'Chạm lá cờ để nâng.' : 'Canh Tinh rơi từ thủ lĩnh và trùm.')}</p><p class="gia7"><span>${mx(0)}<b>${num(st.stone)}</b></span><span>${ctI}<b>${num(st.ct)}</b></span></p>`, '#9ff0cf');
  $('#sheet .n-ky').style.setProperty('--n', n); kyM = kyS = '';
}
function soulSheet(len) {
  const rdy = L.soulReady(st), c = L.soulCost(st), n = st.na, b = st.rec.ml?.b || 0, ok = rdy && n < L.SOULMAX && st.van >= c.van && st.stone >= c.stone;
  const cot9 = '#b79cff', dk = (i, t, v, y) => gem(GEM[i], y ? '#8fd8b0' : '#66727c', t, v), G = n >= L.SOULMAX ? [gem(GEM[4], cot9, 'Tầng cao nhất', `Đứng dậy với ${L.soulHp(n)}% máu`)] : [...(n ? [] : [dk(3, 'Cảnh giới', 'Nguyên Anh', L.realm(st.lv) >= 3), dk(0, 'Hạ Trọng Thần Sư', `${Math.min(b, L.SOULB)}/${L.SOULB} lần`, b >= L.SOULB)]), gem9('van', c.van), gem9('stone', c.stone)];
  hinhSheet({ thu: 1, mo: !n, im: 'na' + st.hero, col: cot9, cols: ['#c9b6ff', '#8fb4ff'], n: 3, s: Math.max(1, Math.min(5, n)), bung: len, name: 'Đệ Nhị Nguyên Anh', sub: n ? `Tầng ${n}/${L.SOULMAX} · đứng dậy với ${L.soulHp(n)}% máu` : 'Chưa ngưng tụ', di: [], on: !ok, gem: G,
    say: `Ngã xuống trong trận thì nguyên anh thứ hai đứng lên thay, mỗi lượt một lần.${n < L.SOULMAX ? ` Tầng ${n + 1}: ${L.soulHp(n + 1)}% máu, bất tử ${dec(1.8 + .3 * (n + 1))} giây.` : ''}`,
    trai: '<span></span>', go: [!ok && rdy && n < L.SOULMAX ? thieu9(['van', c.van], ['stone', c.stone]) : 'soulup', n >= L.SOULMAX ? 'Đã tối đa' : n ? 'Luyện lên tầng ' + (n + 1) : 'Ngưng tụ', !ok && (!rdy || n >= L.SOULMAX)], phai: '<span></span>' });
}
/* bộ trang bị và lưu phái */

function setBox(b, more) {
  const S = L.SETS[b], M = L.MAPS.find(m => m.id === b), n = L.setCount(st.eq)[b] || 0, has = i => st.eq[i]?.b === b ? 2 : st.bag.some(x => x.s === i && x.b === b) ? 1 : 0, miss = L.SLOTS.filter((_, i) => !has(i)).map(x => x.name.toLowerCase());
  return `<div class="set" style="--b:${S.c}"><p class="sh"><b>${S.name}</b><span>đang mặc ${n}/5</span></p><div class="pcs">${L.SLOTS.map((s, i) => `<span class="p${has(i)}">${pcOf(b, i)}${i ? s.name : L.WEAPS[L.setW(st, b)].name}</span>`).join('')}</div>
  <ul class="bon">${[[2, S.two[0]], [3, S.three[0]], [5, S.five]].map(([k, t]) => `<li class="${n >= k ? 'on' : ''}"><b>${k}</b>${t}</li>`).join('')}</ul>${more ? `<p class="sub">${miss.length ? `Còn thiếu ${miss.join(', ')}. ` : 'Đã đủ bộ. '}Chỉ rớt ở ${M.name}, trùm dễ rớt nhất (${dec(L.SETDROP.boss * 100)}% mỗi món).</p>` : ''}</div>`;
}
let setSel = '', sachK = '';
function setSheet() {
  const c = L.setCount(st.eq);
  if (!setSel) setSel = Object.keys(c).sort((a, b) => c[b] - c[a])[0] || L.MAPS[lastMap()].id;
  openSheet(`<h2>Bộ trang bị</h2><div class="tiers wrap">${L.MAPS.map((m, i) => { const op = L.mapOpen(st, i); return `<button data-a="${op ? 'set:' + m.id : 'why:set'}" class="${m.id === setSel ? 'on' : ''} ${op ? '' : 'shut'}">${op ? `${L.SETS[m.id].name}<small>${c[m.id] || 0}/5</small>` : m.name + LOCK}</button>`; }).join('')}</div>${setBox(setSel, 1)}<button class="big" style="margin-top:10px" data-a="close">Đóng</button>`);
}
let schSel = '';
function schoolSheet() {
  const A = L.schools(st), best = A.reduce((a, b) => b.n > a.n ? b : a); if (!schSel) schSel = best.id; const x = A.find(a => a.id === schSel), shut = t => !t[1] && t[2] && !L.mapOpen(st, L.MAPS.findIndex(m => m.id === t[2]));
  openSheet(`<h2>Lưu phái</h2><p class="sub">Gom dấu ấn cùng phái để đổi cách đánh. Đủ 2 dấu là mở, 4 dấu là mạnh nhất.</p><div class="tiers wrap" style="margin-top:8px">${A.map(a => `<button data-a="sch:${a.id}" class="${a.id === schSel ? 'on' : ''}">${a.name}<small class="dots">${[0, 1, 2, 3].map(i => `<i style="${i < a.n ? `background:${a.c}` : ''}"></i>`).join('')}</small></button>`).join('')}</div>
  <div class="set" style="--b:${x.c}"><p class="sh"><b>${x.name}</b><span>${x.lvl ? 'cấp ' + x.lvl : 'chưa mở'}</span></p><ul class="bon tag">${x.tags.map(t => `<li class="${t[1] ? 'on' : ''}"><b>${t[1] ? '✓' : ''}</b>${shut(t) ? 'Dấu ấn ở vùng đất chưa mở' : t[0]}</li>`).join('')}</ul><ul class="bon">${[1, 2, 3].map(n => `<li class="${x.lvl >= n ? 'on' : ''}"><b>${n + 1}</b>${x.fx(n)}</li>`).join('')}</ul></div><button class="big" style="margin-top:10px" data-a="close">Đóng</button>`);
}
/* dọn túi: chọn phẩm muốn đổi, chạm từng món để giữ lại. Đồ mạnh hơn món đang mặc và vũ khí tự luyện không bao giờ tự chọn */
let cl = null;
const clPick = (p9 = L.heroStats(st).power) => st.bag.filter(x => cl.yes.has(x.id) || !cl.no.has(x.id) && cl.q[x.r] && !x.x && !x.tu && (cl.set || !x.b) && !L.better(st, x, p9));
function cleanSheet() {
  cl ||= { q: [1, 1, 0, 0], set: 0, no: new Set(), yes: new Set() }; const a = clPick(), n = Math.min(L.hanCon(st, 'stone'), a.reduce((s, x) => s + L.price(x), 0)), top = $('#sheet .clb')?.scrollTop, all = st.bag.slice().sort((p, q) => p.r - q.r || L.price(p) - L.price(q)), p9 = L.heroStats(st).power;
  openSheet(`${choBack ? `<div class="cho9"><h2>Bán đồ</h2>${coin(st.stone)}</div>` : '<h2>Dọn túi</h2>'}<div class="clq">${L.RARITY.map((r, i) => `<button data-a="clq:${i}" class="${cl.q[i] ? 'on' : ''}" aria-pressed="${!!cl.q[i]}" style="--c:${V.RC[i]}"><i></i>${r.name}<small>${st.bag.filter(x => x.r === i).length}</small></button>`).join('')}<button data-a="cls" class="${cl.set ? 'on' : ''}" aria-pressed="${!!cl.set}" style="--c:#7fe8c8"><i></i>Đồ bộ<small>${st.bag.filter(x => x.b).length}</small></button></div>
  <div class="clb">${all.map(x => { const on = a.includes(x); return `<button class="it q${x.r} ${on ? 'on' : ''}" data-a="cli:${x.id}" aria-pressed="${on}" style="--c:${V.RC[x.r]}" aria-label="${nm(x)}, bậc ${x.lv}, đổi ${L.price(x)} linh thạch">${pic(x)}<small>${x.lv}</small>${x.b ? `<s style="--b:${L.SETS[x.b].c}"></s>` : ''}${L.better(st, x, p9) ? '<u></u>' : ''}<em>${num(L.price(x))}</em></button>`; }).join('')}</div>
  <button class="big nguy" style="margin-top:12px" data-a="clgo" ${a.length ? '' : 'disabled'}>${a.length ? `Đổi ${a.length} món lấy ${num(n)} ${mx(0)} ${num(a.reduce((s, x) => s + L.thietOf(x), 0))} ${thI}` : 'Chạm món muốn đổi'}</button><button class="big alt" style="margin-top:8px" data-a="close">${choBack ? 'Quay lại' : 'Đóng'}</button>`); if (top) $('#sheet .clb').scrollTop = top;
}
/* cường hóa: món đồ lơ lửng trên đài, mười hai hạt quanh là mười hai cấp. Chạm món khác ở hàng dưới để đổi ô */
const cuCho = () => st.eq.some((x, i) => x && L.cuOk(st, i) && L.cuGia(st, i).tl === 100);
function cuNhanh() { let n = 0; for (let k = 0; k < 80; k++) { const s = [0, 1, 2, 3, 4].filter(i => L.cuOk(st, i) && L.cuGia(st, i).tl === 100).sort((a, b) => st.cu[a] - st.cu[b])[0]; if (s === undefined) break; L.cuongHoa(st, s); n++; } return n; }
let cuS = 0, cuN = '', cuX = 0; // cuX: món quý đang chờ chạm lần hai để nuốt
function cuongSheet(s = cuS) {
  if (!st.eq[s]) s = st.eq.findIndex(Boolean); if (s < 0) return; cuS = s; const it = st.eq[s], c = st.cu[s], g = L.cuGia(st, s), M = L.cuMax(st), lock = g && c >= M, ok = L.cuOk(st, s), a = L.heroStats(st), b = L.heroStats({ ...st, cu: st.cu.map((v, i) => i === s ? Math.min(L.CUONG, v + 1) : v) }), ch = g ? moved(a, b).slice(0, 3) : [];
  const m = L.moi(st, it), can = L.DSN[it.sa || 0], day = (it.sa || 0) >= L.DSAO;
  canh9('cuong', `${nm(it)}${c ? ` +${c}` : ''}`, loaiT(it), `<div class="cu7" style="--q:${V.RC[it.r]}"><svg viewBox="0 0 200 200" aria-hidden="true">${Array.from({ length: L.CUONG }, (_, i) => { const r = (i / L.CUONG * 360 - 90) * Math.PI / 180, t = (i + 1) % 4 === 0; return `<circle cx="${100 + 86 * Math.cos(r)}" cy="${100 + 86 * Math.sin(r)}" r="${t ? 6 : 3.6}" class="${i < c ? 'on' : i < M ? '' : 'khoa'} ${i === c && ok ? 'ke' : ''}"/>`; }).join('')}</svg><div class="vat">${pic(it)}</div>${it.r > 1 ? `<p class="saoh" aria-label="${it.sa || 0} sao">${'<u></u>'.repeat(it.sa || 0)}${'<u class="k"></u>'.repeat(L.DSAO - (it.sa || 0))}</p>` : ''}</div>
    <ul class="ten7">${ch.map(([k, t]) => `<li>${t} <b>${val(k, a[k])}</b> <em>+${val(k, b[k] - a[k])}</em></li>`).join('')}</ul><div class="o7">${st.eq.map((x, i) => x ? `<button class="${i === s ? 'on' : ''}" data-a="cuong:${i}" style="--c:${V.RC[x.r]}" aria-label="${nm(x)}, cường hóa ${st.cu[i]}">${pic(x)}<b>+${st.cu[i]}</b>${L.cuOk(st, i) ? '<u></u>' : ''}</button>` : `<button class="trong" disabled>${ic('s' + i)}</button>`).join('')}</div>`,
    `<p class="hns ${cuN ? 'up' : ''}">${cuN || (!g ? 'Ô này đã cường hóa tới đỉnh.' : lock ? `Lên ${L.REALMS[L.realm(st.lv) + 1]} mới cường hóa tiếp được.` : `Thành công <b>${g.tl}%</b>${(c + 1) % 4 ? '' : ', dòng phụ mạnh thêm 10%'}${g.tl < 100 ? '. Hụt thì lần sau dễ hơn.' : '. Đổi món khác vẫn giữ cấp.'}`)}</p>${g && !lock ? `<p class="gia7">${can9('thiet', g.thiet)}${can9('stone', g.stone)}</p>` : ''}
    <div class="hnb">${it.r > 1 ? vongN(m.length ? 'dung' : day ? 'dung' : `tim:dung.${s}_1`, day ? 1 : (it.sn || 0) / can, m.length, ic('nuot'), 'Dung luyện', day ? m.length ? 'nhận bậc cao' : 'đủ 5 sao' : `${it.sn || 0}/${can}, có ${m.length}`, 1) : '<span></span>'}<button class="go ${ok ? '' : 'off'}" data-a="${!ok && g && !lock && thieu9(['thiet', g.thiet], ['stone', g.stone]) || 'cuonggo'}" ${ok || g && !lock ? '' : 'disabled'}>Cường hóa</button>${vongN('cuall', cuCho() ? 1 : 0, cuCho(), ic('tu') || ic('len'), 'Nhanh', 'mọi món')}</div>`, V.RC[it.r]); cuN = '';
}
function slotSheet(i) { // bấm một ô: thấy món đang mặc và mọi món thay được
  const it = st.eq[i], list = st.bag.filter(x => x.s === i && L.fits(st, x)).sort((a, b) => L.gain(st, b) - L.gain(st, a)).slice(0, 6), row = (x, on) => `<div><button class="it q${x.r}" data-a="item:${x.id}" style="--c:${V.RC[x.r]}">${pic(x)}<small>${x.lv}</small></button><div class="g"><b>${nm(x)}${on && st.cu[i] ? ` <i class="cu9">+${st.cu[i]}</i>` : ''}</b><span class="sub">${on ? loaiT(x) : `${diff(L.gain(st, x))} · <span class="ph${x.p}">${L.PHAM[x.p].name}</span>${x.sa ? ` ${x.sa}★` : ''}`}</span></div>${on ? `<button class="btn hot" data-a="cuong:${i}">Cường hóa</button>` : `<button class="btn ${L.gain(st, x) > 0 ? 'hot' : ''}" data-a="wear:${x.id}">Mặc</button>`}</div>`;
  openSheet(`<h2>${L.SLOTS[i].name}</h2>${i === 0 && st.path >= 0 ? `<button class="heb" data-a="path">${ic(['guom', 'cung', 'giao', 'quat'][st.path])}Hệ ${L.WEAPS[st.path].name}<span>Đổi hệ</span></button>` : ''}<div class="arts tight">${it ? row(it, 1) : '<p>Ô này đang trống.</p>'}${list.map(x => row(x)).join('')}</div>${list.length ? '' : '<p class="sub" style="margin-top:8px">Trong túi không có món nào khác cùng loại.</p>'}<div class="pair" style="margin-top:12px">${st.eq.some(Boolean) ? '<button class="big alt" data-a="offall">Gỡ hết</button>' : ''}<button class="big alt" data-a="close">Đóng</button></div>`);
}
/* lọc túi: loại đồ, loại vũ khí, phẩm, bậc */
let bf = { s: -1, w: -1, q: 0, lv: 0 }, bfMo = false;
addEventListener('change', e => { if (e.target.id === 'bflv') { bf.lv = +e.target.value; draw(); } });
const filt = a => a.filter(x => (bf.s < 0 || x.s === bf.s) && (bf.w < 0 || x.s === 0 && x.w === bf.w) && (!bf.q || bf.q >> x.r & 1) && (!bf.lv || x.lv === bf.lv));
function vLoc(n) {
  const b = (a, i, on, c, name, col) => `<button data-a="${a}:${i}" class="${on ? 'on' : ''}" aria-pressed="${on}" aria-label="${name}" ${col ? `style="--c:${col}"` : ''}>${c}</button>`, lv = [...new Set(st.bag.map(x => x.lv))].sort((p, q) => q - p);
  return `<div class="loc">${['guom', 's1', 'mu', 'giay', 'bvat'].map((k, i) => b('bfs', i, bf.s === i, ic(k), L.SLOTS[i].name)).join('')}<s></s>${L.RARITY.map((r, i) => b('bfq', i, !!(bf.q >> i & 1), '<i></i>', r.name, V.RC[i])).join('')}<label class="${bf.lv ? 'on' : ''}"><select id="bflv" aria-label="Lọc theo bậc"><option value="0">Bậc</option>${lv.map(v => `<option value="${v}" ${bf.lv === v ? 'selected' : ''}>Bậc ${v}</option>`).join('')}</select></label></div>${bf.s === 0 ? `<div class="loc w">${['guom', 'cung', 'giao', 'quat'].map((k, i) => b('bfw', i, bf.w === i, ic(k) + L.WEAPS[i].name, L.WEAPS[i].name)).join('')}</div>` : ''}`;
}
function vTui() {
  const up = st.bag.some(x => L.better(st, x)), can = can3(), head = sw2('tab', 'tui', [['nv', 'Tu luyện', L.canBreak(st)], ['tui', 'Túi đồ']]) + `<div class="cats">${[['do', 'Trang bị', 'guom', up || can], ['phuc', 'Trang phục', 's1'], ['phap', 'Công pháp', 'cuon', bookReady()], ['dan', 'Đan dược', 'dan'], ['vat', 'Vật liệu', 'ngoc']].map(([k, n, i, d]) => `<button data-a="bag:${k}" class="${bagTab === k ? 'on' : ''}" aria-pressed="${bagTab === k}">${ic(i)}<span>${n}</span>${d ? '<b></b>' : ''}</button>`).join('')}</div>`;
  if (bagTab === 'phuc') return head + (tryK ? `<p class="thu9">Đang mặc thử <b>${L.SKINS[tryK]}</b>${V.lead.has(st.hero, tryK) ? '' : ', áo đang vẽ'}</p>` : st.skin ? `<div class="mini4"><button class="${st.hide ? '' : 'hot'}" data-a="hide" aria-pressed="${!st.hide}">${ic(st.hide ? 'che' : 'mat')}${st.hide ? 'Đang ẩn trang phục' : 'Đang hiện trang phục'}</button></div>` : '') + '<div class="box">' + `<div class="skins">${[['', 'Áo theo hệ'], ...Object.entries(L.SKINS)].sort((a, b) => (st.skins.includes(b[0]) || !b[0]) - (st.skins.includes(a[0]) || !a[0])).map(([k, n]) => { const own = !k || st.skins.includes(k); return `<button data-a="skin:${k}" class="${(tryK || st.skin) === k ? 'on' : ''} ${own ? '' : 'lock'}"><canvas ${k ? `data-s="${k}"` : 'data-lf="he"'}></canvas><b>${n}</b>${own ? '' : `<small>${L.SKINFROM[k].soon || L.MAPS.find(m => m.id === L.SKINFROM[k].map).name}</small>`}</button>`; }).join('')}</div><p class="sub">Bấm để mặc thử, bấm lần nữa xem con nào rớt.</p>`;
  if (bagTab === 'phap') {
    const ks = Object.keys(L.ARTBOOK), n = L.bookSeats(st), dang = st.bookOn.slice(0, n), MAU = { moc: '#86dc7a', hoa: '#ff8a4a', thuy: '#6ab8ff', kim: '#f0c24a', tho: '#d2a56a', phong: '#7fe6cc', linh: '#c7a6ff', loi: '#b496ff', huyet: '#ff6a70', tam: '#ffb0dc' }; if (!st.book[sachK]) sachK = dang[0] || ks.find(k => st.book[k]) || '';
    const b = st.book[sachK], on = dang.includes(sachK), q = b && L.bookNeed(b.lv), full = b && b.lv >= L.ALV, up = b && !full && b.n >= q;
    return head + `<div class="box ph7"><div class="ke7">${ks.map(k => { const x = st.book[k]; return `<button ${x ? `data-a="sach:${k}"` : 'disabled'} class="${x ? '' : 'no'} ${dang.includes(k) ? 'van' : ''} ${k === sachK ? 'on' : ''}" style="--c:${MAU[k]}" aria-label="${x ? L.ARTBOOK[k].name + ', tầng ' + x.lv : 'Chưa tìm thấy'}">${sachI(k)}<b>${x ? x.lv : ''}</b>${x && x.lv < L.ALV && x.n >= L.bookNeed(x.lv) ? '<u></u>' : ''}</button>`; }).join('')}</div>${b ? `<div class="xem7" style="--c:${MAU[sachK]}"><h3>${L.ARTBOOK[sachK].name}</h3><p>${L.ARTBOOK[sachK].note(b.lv)}</p><small>${full ? 'Đã tới tầng cao nhất' : `Tầng ${b.lv} ${can9('sach.' + sachK, q)}`} · đang vận ${dang.length}/${n} cuốn</small><div class="pair">${up ? `<button class="btn hot" data-a="bookup:${sachK}">Lên tầng ${b.lv + 1}</button>` : ''}<button class="btn" data-a="bookon:${sachK}">${on ? 'Ngừng vận' : 'Vận công'}</button></div></div>` : '<p class="mid">Chưa có công pháp. Hạ thủ lĩnh đợt 2 chắc chắn rớt cuốn đầu tiên.</p>'}</div>`;
  }
  if (bagTab === 'dan') {
    const cell = (c, r, n, note) => ocV(oV('up:canh', c, hh(`<i class="pill" style="--c:${c}"></i>`), `${note} ${r}: ${n} viên`, { goc: n }), `<span class="ten11">${note}<br></span>${r}`), has = L.REALMS.flatMap((r, i) => [st.khi[i] ? cell('#5fc9a4', r, st.khi[i], 'Tụ Linh Đan') : '', st.dot[i] ? cell('#ff8a5c', r, st.dot[i], 'Phá Cảnh Đan') : '']).join('');
    return head + '<div class="box">' + (has ? `<div class="luoi9 dan9">${has}</div>` : '<p>Chưa có đan. Hạ thủ lĩnh, hoặc luyện từ linh thảo.</p>') + `<div class="pair" style="margin-top:12px"><button class="btn" data-a="up:dan">Luyện đan</button><button class="btn ${has ? 'hot' : ''}" data-a="up:canh">Uống, đột phá</button></div>`;
  }
  const vatK = ['stone', 'herb', 'meat', 'lenh', 'ct', 'thiet', ...NLK, ...(st.lv > 7 ? L.KIEP.map((_, i) => 'kl.' + i) : []), 'egg', 'van', ...(L.gardenOpen(st) ? Object.keys(L.PHU).map(k => 'phu.' + k) : []), ...Object.keys(st.mat).filter(k => st.mat[k]).map(k => 'mat.' + k)];
  if (bagTab === 'vat') return head + `<div class="box"><div class="luoi9 vat5">${vatK.map(k => { const v = VL(k); return oV('tim:' + k, '#b9a06c', hh(v.hinh), `${v.ten}: ${num(v.co)}`, { goc: num(v.co) }).replace('class="oo', v.co ? 'class="oo' : 'class="oo het'); }).join('')}</div><p class="sub mid">Chạm một ô để xem tên, công dụng và chỗ tìm.</p></div>`;
  const bag = st.bag.slice().sort((a, b) => b.r - a.r || b.lv - a.lv || a.s - b.s);
  const show = filt(bag), any = bf.s >= 0 || bf.q || bf.lv;
  const locN = `<button class="${any || bfMo ? 'hot' : ''}" data-a="bfmo" aria-expanded="${bfMo}" ${bag.length ? '' : 'disabled'}>${ic('loc')}Lọc${any ? ' ' + show.length : ''}</button>`;
  if (bag.length && bfMo) return head + `<div class="mini4">${locN}<button data-a="sets">${ic('bo')}Bộ</button><button data-a="schools">${ic('phai')}Lưu phái</button>${any ? '<button data-a="bf0">Bỏ lọc</button>' : ''}</div>${vLoc()}<div class="box"><div class="bag">${show.map(x => tile(x, L.fits(st, x) && L.gain(st, x) > 0, 1)).join('')}</div>${show.length ? '' : '<p class="empty">Không có món nào khớp</p>'}</div>`;
  return head + `<div class="mini4"><button class="${up ? 'hot' : ''}" data-a="best" ${up ? '' : 'disabled'}>${ic('len')}Mặc tốt nhất</button><button class="${can ? 'hot' : ''}" data-a="mergeall" ${can ? '' : 'disabled'}>${ic('gop')}Ghép</button><button class="${st.bag.length >= L.BAG - 8 ? 'hot' : ''}" data-a="clean" ${bag.length ? '' : 'disabled'}>${ic('don2')}Dọn ${st.bag.length}/${L.BAG}</button>${locN}</div>
  <div class="box">${bag.length ? `<div class="bag">${show.map(x => tile(x, L.fits(st, x) && L.gain(st, x) > 0, 1)).join('')}</div>${show.length ? '' : '<p class="empty">Không có món nào khớp</p>'}` : '<p class="empty">Thủ lĩnh luôn rớt một món</p>'}</div>`;
}
const slots = () => [0, 1, 2, 3, 4, 5].map((_, i) => i < L.seats(st) ? st.comp.find(c => c.id === st.team[i]) || null : undefined);
const teamHot = () => L.bestTeam(st).some((id, i) => i < L.seats(st) && id !== (st.team[i] || 0));
/* Đồng Hành Các và Linh Thú Viên chung một khung: bên trái là tất cả những gì đang có, mỗi thứ một ô; bên phải là thứ đang chọn, mặc định là thứ đang mang theo */
let chonP = 0, chonC = 0, doiC = 0; // linh thú, đồng hành đang xem; đồng hành đang chờ chọn chỗ đứng
const oV = (a, col, hinh, n, { on, tren = '', goc = '', ra, cham } = {}) => `<button class="oo ${on ? 'on' : ''} ${ra ? 'ra' : ''}" data-a="${a}" style="--c:${col}" aria-label="${n}" aria-pressed="${!!on}">${hinh}${tren !== '' ? `<small>${tren}</small>` : ''}${goc !== '' ? `<em>${goc}</em>` : ''}${ra ? '<s></s>' : ''}${cham ? '<u></u>' : ''}</button>`;
const hh = x => `<var class="hh">${x}</var>`, ocV = (o, ten) => `<div class="oc9">${o}<small>${ten}</small></div>`; // hh: hình vật liệu vừa khít ô; ocV: ô kèm tên ở dưới
const nutV = (a, t, c = '', sub = '') => `<button class="nv9 ${c}" data-a="${a}">${t}${sub ? `<span>${sub}</span>` : ''}</button>`;
function vDh() {
  const eggs = st.egg.reduce((a, b) => a + b, 0), coT = eggs || st.pets.length; if (mate === 'thu' && !coT) mate = 'nguoi';
  const head = sw2('mate', mate, [['nguoi', 'Đồng Hành Các', st.lenh > 0], ...(coT ? [['thu', 'Linh Thú Viên', eggs]] : [])]);
  if (mate === 'thu') {
    const P = L.petOf(st), du = p => !p.mut && L.petDong(st, p).length >= L.GOP, A = st.pets.slice().sort((a, b) => (b === P) - (a === P) || L.pPow(b) * (1 + L.PETS[b.k].v / 1e4) - L.pPow(a) * (1 + L.PETS[a.k].v / 1e4) || a.k - b.k), x = A.find(p => p.id === chonP) || P || A[0], nhom = new Map();
    for (const p of A) { const k = p === P ? 'mang' : [p.k, L.petBac(p), p.lv].join(), g = nhom.get(k); if (g) g.push(p); else nhom.set(k, [p]); } // giống hệt nhau (loài, bậc, cấp) thì chung một ô
    const o = [...nhom.values()].map(g => { const p = g.includes(x) ? x : g[0]; return oV('chonp:' + p.id, petC(p), `<canvas data-pet="${p.k},${+p.mut}"></canvas>`, `${L.petName(p)}${BACT[L.petBac(p)]}, cấp ${p.lv}${g.length > 1 ? `, có ${g.length} con` : ''}${p === P ? ', đang mang theo' : ''}`, { on: p === x, tren: p.lv, goc: g.length > 1 ? 'x' + g.length : '', ra: p === P, cham: du(p) }); }).join('');
    let ben = '<p class="empty">Ấp trứng để có linh thú đầu tiên</p>';
    if (x) {
      const K = L.PETS[x.k], k = L.pPow(x), q = L.feedCost(x), mx9 = x.lv >= L.PLV, n = L.petDong(st, x).length, on = x === P;
      ben = `<p class="dau9">${on ? 'Đang mang theo' : P ? `<button data-a="chonp:${P.id}">Đang mang: ${L.petName(P)}</button>` : 'Chưa mang con nào'}</p><button class="hv9" data-a="pet:${x.id}" aria-label="Xem lớn ${L.petName(x)}"><canvas class="hnh9"></canvas></button><div class="gt9"><h3 style="color:${petC(x)}">${L.petName(x)}</h3><p class="phu9"><span>${K.kind}${BACT[L.petBac(x)]}</span> <span>Cấp ${x.lv}</span></p>
      <ul class="tt9"><li><b>${K.label} +${dec(K.v * k)}%</b></li><li>${K.cd} giây một lần, tự ${K.note}</li><li>Cắn ${Math.round(22 * k * L.thuDon(x))}% công</li></ul></div>
      <div class="nh9">${on ? nutV('thaop', 'Tháo ra', 'to') : nutV('mangp:' + x.id, 'Mang theo', 'to ngoc')}${nutV(mx9 ? 'petinfo' : 'vfeed:' + x.id, mx9 ? 'Cấp tối đa' : 'Cho ăn', mx9 ? 'mo' : 'doc', mx9 ? '' : can9('meat', q, 1))}${x.mut ? '' : nutV(n >= L.GOP ? 'petgop:' + x.id : 'petinfo', 'Gộp', n >= L.GOP ? 'sang doc' : 'mo doc', `${n}/${L.GOP}`)}${nutV('free:' + x.id, 'Thả', 'do')}</div>`;
    }
    return head + `<div class="vien9 thu11"><section class="kh9 tt10">${ben}</section><section class="kh9 ds9"><div class="dau9"><span>${st.pets.length}/${L.PETCAP} con</span><button data-a="petinfo" aria-label="Các bậc linh thú">${ic('ngoc')}Bậc</button>${nutV('hatch', 'Ấp trứng', eggs && st.pets.length < L.PETCAP ? 'ngoc' : 'mo', mx(4) + num(eggs))}</div><div class="luoi9">${o}</div></section></div>`;
  }
  const S6 = slots(), A = compAll(), x = A.find(c => c.id === chonC) || A[0], dat = doiC && st.comp.find(c => c.id === doiC), sc = st.lenh || st.stone >= L.rollCost(st); if (!dat) doiC = 0;
  const cho = S6.map((c, i) => c ? oV('choc:' + i, QC[c.roots.length - 1], `<canvas data-p="${c.look}"></canvas>`, dat ? `Thay ${c.name}` : `Chỗ ${i + 1}: ${c.name}`, { on: c === x && !dat, goc: c.lv }) : `<button class="oo ${c === null ? 'trong' : 'khoa'}" data-a="${c === null ? 'choc:' + i : 'khoa:' + i}" aria-label="${c === null ? 'Chỗ trống' : 'Chỗ khóa, mở khi tới ' + L.SEATAT[i]}"><i>${c === null ? '+' : LOCK}</i></button>`).join('');
  const o = A.map(c => oV('chonc:' + c.id, QC[c.roots.length - 1], `<canvas data-p="${c.look}"></canvas>`, `${c.name}, cấp ${c.lv}, ${L.sao(c)} sao${S6.includes(c) ? ', đang ra trận' : ''}`, { on: c === x, tren: c.lv, goc: L.sao(c) + SV, ra: S6.includes(c), cham: L.saoOk(c) })).join('');
  let ben = '<p class="empty">Chiêu mộ để có người đi cùng</p>';
  if (x) {
    const on = S6.includes(x), k = L.cPow(x), q = L.compCost(x), mx9 = x.lv >= L.CLV, z = L.saoCan(x), col = QC[x.roots.length - 1];
    ben = `<button class="hv9" data-a="comp:${x.id}" aria-label="Xem lớn ${x.name}"><canvas class="hnh9"></canvas></button><h3 style="color:${col}">${x.name}</h3><p class="phu9"><span>${L.QUAL[x.roots.length - 1]}</span> <span>Cấp ${x.lv} · ${L.sao(x)}${SV}</span></p>
    <ul class="tt9 re9">${x.roots.map(i => `<li style="--r:${RC5[i]}"><i class="goc" style="--x:${i}"></i>${L.ROOTS[i].label} <b>+${dec(L.ROOTS[i].v * k)}%</b></li>`).join('')}</ul>
    <div class="nh9">${dat ? nutV('boc', 'Thôi, không đổi', 'to') : on ? nutV('nghic:' + x.id, 'Cho nghỉ', 'to') : nutV('rac:' + x.id, 'Ra trận', 'to ngoc')}${nutV(mx9 ? 'comp:' + x.id : 'vlv:' + x.id, mx9 ? 'Cấp tối đa' : 'Lên cấp', mx9 ? 'mo' : 'dai doc', mx9 ? '' : can9('dan', L.nlComp(x), 2) + can9('stone', q, 2))}${nutV(z && !L.saoOk(x) ? `tim:sao.${x.id}_${z.q}` : z ? 'vsao:' + x.id : 'comp:' + x.id, z ? 'Nâng sao' : 'Đủ sao', L.saoOk(x) ? 'sang dai' : 'mo dai', z ? `${Math.min(z.n, z.q)}/${z.q} người` : '')}</div>`;
  }
  return head + `<div class="vien9 dh9 ${dat ? "xep11" : ""}"><section class="kh9 cho11"><p class="dau9">${dat ? 'Chạm chỗ muốn đổi' : `Ra trận ${S6.filter(Boolean).length}/${L.seats(st)}`}</p><div class="sau9">${cho}</div></section><section class="kh9 ds9"><p class="dau9">${st.comp.length} người${teamHot() ? `<button class="can" data-a="nhanh">${ic('len')}Ra trận nhanh</button>` : ''}</p><div class="luoi9">${o}</div><div class="nh9">${nutV('trieu', 'Chiêu mộ', sc ? 'to ngoc' : 'to mo', ic('lenh') + num(st.lenh))}</div></section><section class="kh9 tt10">${ben}</section></div>`;
}
let hv9 = ''; // hình đang đứng bên phải, vẽ lại cùng một hình thì không mờ dần từ đầu
function veVien() {
  const g = $('#panel .vien9'); if (!g) { hv9 = ''; return; } const D9l = g.querySelector('.luoi9'), c = g.querySelector('.hnh9');
  if (D9l.scrollHeight > D9l.clientHeight + 2) paged(D9l, D9l.clientHeight - (innerHeight > 660 ? 34 : 28), 'vien' + mate);
  if (!c) return; const p = mate === 'thu' && (st.pets.find(p => p.id === +c.parentNode.dataset.a.slice(4))), m = !p && st.comp.find(p => p.id === +c.parentNode.dataset.a.slice(5)), im = p ? 'c_' + L.PETS[p.k].id + (p.mut ? 1 : 0) : (V.that.has(m.look) ? 'c_' : 'm_') + m.look;
  V.hinh.play(c, p ? { thu: 1, n: 2 + L.petBac(p), sao: Math.min(5, 1 + Math.floor(p.lv * 4 / L.PLV)), im, col: petC(p), calm, gon: 1, san: hv9 === im } : { n: m.roots.length, sao: L.sao(m), cols: m.roots.map(i => RC5[i]), im, col: QC[m.roots.length - 1], calm, gon: 1, san: hv9 === im }); hv9 = im;
}
/* động phủ: bấm thẳng vào lò, vườn, đe, đài sen trong hang */
const CAVE = [['up:dan', 'Luyện đan', 78, 481, 116, 128, () => 1], ['garden', 'Dược viên', 203, 610, 164, 94, () => L.gardenOpen(st)], ['forge', 'Luyện khí', 312, 482, 136, 126, () => L.gardenOpen(st)], ['soul', 'Đệ Nhị Nguyên Anh', 195, 314, 150, 180, () => 1], ['ky', 'Trận kỳ', 327, 630, 76, 78, () => L.kyMo(st)]];
const kyHot = () => Object.keys(L.KY).some(k => L.kyOk(st, k));
const caveT = () => V.san.dp(!!L.kyMo?.(st)); // chỗ đứng từng vật tính từ khoảng trống thật, xem san.js
function vDp() {
  const t = caveT(), hot = { ky: kyHot(), garden: L.gardenOpen(st) && gardenHot(), 'up:dan': st.herb >= L.brewCost(st, 'khi').herb, soul: L.realm(st.lv) >= 3 && L.soulReady(st) && st.na < L.SOULMAX && st.van >= L.soulCost(st).van };
  return CAVE.filter(c => c[6]()).map(([a, n]) => { const [x, y, w] = t.v[a].r; return `<button class="spot cave" style="left:${x + w / 2}px;top:${y}px;width:${w}px;height:${t.v[a].chu + t.cl - y}px;--f:${t.f}px" data-a="${a}"><span class="${hot[a] ? 'hot' : ''}">${n}</span></button>`; }).join('');
}
// tim dòng sông trong tranh bgh, theo phần của tranh, từ dưới lên trên; tranh phủ kín màn nên phải đổi ra tọa độ màn
const SONG = [[.44, .98], [.5, .92], [.47, .855], [.56, .79], [.5, .73], [.41, .685], [.5, .63], [.61, .57], [.52, .51], [.58, .455], [.47, .405], [.58, .35], [.51, .32], [.55, .28], [.52, .22], [.54, .13]], songXY = (x, y, W, H) => { const s = Math.max(Math.min(W / 390, H / 507), H / 760), oy = Math.min(0, Math.max(H - 760 * s, H * .77 - 585 * s)); return [(W - 390 * s) / 2 + x * 390 * s, oy + y * 760 * s]; };
const ddHot = () => !!(st.chosen && st.wins && L.ddOk(st, dstr()));
const TRAIL = [['dd', 'Điểm danh', 'lich', .7, .06], ['daily', 'Nhiệm vụ ngày', 'lich', .3, .79], ['tuu', 'Thành tựu', 'huy', .7, .655], ['album', 'Sổ sưu tập', 'so', .3, .5], ['tales', 'Cốt truyện', 'cuon', .69, .345], ['thap', 'Trấn Yêu Tháp', 'thap', .3, .2], ['tuan', 'Đại yêu', 'don', .3, .01]];
/* cảnh chiêu mộ: tính kết quả và lưu xong mới diễn, thoát giữa chừng cũng không mất */
const canRoll = () => st.lenh + Math.floor(st.stone / L.rollCost(st));
const rollTag = n => { const a = Math.min(n, st.lenh), b = n - a; return [a && `${ic('lenh')}${a}`, b && `${mx(0)}${num(b * L.rollCost(st))}`].filter(Boolean).join(' '); };
function openTrieu() {
  L.men(st).forEach(k => V.bigImg(k));
  V.trieu.open({
    roots: L.ROOTS.map(r => r.name), snd: tsnd, pics, done: () => V.trieu.ui(),
    html: () => { const can = canRoll(); return `<div class="tt"><button class="ib" data-a="thoat" aria-label="Quay lại">${ic('lui')}</button><span class="g"></span><span class="pu">${ic('lenh')}${num(st.lenh)}</span><span class="pu">${mx(0)}${num(st.stone)}</span><button class="ib" data-a="odds" aria-label="Tỉ lệ chiêu mộ">${ic('phai')}</button></div><p class="tp" aria-label="Còn ${L.PITY - st.pity} lượt nữa chắc chắn ra ngũ linh căn"><span class="rd">${RC5.map(c => `<i style="background:${c}"></i>`).join('')}</span>còn ${L.PITY - st.pity}</p><div class="tb">${[1, 10].map(n => `<button class="go ${can < n ? 'off' : ''}" data-a="${can < n ? 'tim:stone_' + (n - st.lenh) * L.rollCost(st) : 'roll:' + n}">${n} lượt<small class="${can < n ? 'do10' : ''}">${rollTag(n)}</small></button>`).join('')}</div>`; },
    card: it => (V.loi.mate(it.look, 'gap', 1), 0) || `<b>${it.name}</b><span class="rd">${it.on.map(i => `<i style="background:${RC5[i]}"></i>`).join('')}</span><p>${it.line}</p><em>${it.tag}</em>`,
    cell: it => `<button data-a="comp:${it.id}" style="--c:${it.cols[it.n - 1]}">${fr({ look: it.look, roots: it.on })}<b>${it.name}</b>${it.neu ? '<em>Mới</em>' : it.ok ? '<em>Nâng sao</em>' : ''}</button>`,
  });
}
function roll(n) {
  if (V.trieu.busy || canRoll() < n) return; const out = [];
  for (let i = 0; i < n; i++) { const r = L.roll(st), c = r?.c; if (!c) break; out.push({ n: c.roots.length, on: c.roots, cols: QC, name: c.name, look: c.look, id: c.id, neu: r.neu, line: L.MEN[c.look].say, ok: L.saoOk(c), tag: lapV(c, r), draw: g => { const im = V.bigImg(c.look); if (im) g.drawImage(im, -107, -252, 280, 280); } }); }
  if (!out.length) return; save(); V.trieu.on || openTrieu(); V.trieu.ui(); V.trieu.play(out);
}
/* âm thanh cảnh chiêu mộ: tiếng gió dồn dần, ngọc ngân cao dần, nổ trầm */
function noise(d, f0, f1, v, up) { const AC = V.am.C; if (st.mute || !AC) return; const n = AC.currentTime, b = AC.createBuffer(1, AC.sampleRate * d | 0, AC.sampleRate), a = b.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(f0, n); f.frequency.exponentialRampToValueAtTime(f1, n + d); g.gain.setValueAtTime(up ? .001 : v, n); if (up) g.gain.exponentialRampToValueAtTime(v, n + d * .9); g.gain.exponentialRampToValueAtTime(.001, n + d); s.connect(f).connect(g).connect(V.am.out); s.start(n); }
const TNOTE = [392, 494, 587, 740, 988];
const tsnd = (k, i = 0) => ({ len: () => { beep(160, 480, .6, 'sine', .1); noise(.6, 300, 1600, .06, 1); }, chay: () => { noise(.9, 2400, 500, .1); beep(110, 220, .9, 'sine', .1); }, ngoc: () => { beep(TNOTE[i], TNOTE[i], .9, 'sine', .15); beep(TNOTE[i] * 2.01, TNOTE[i] * 2, .6, 'sine', .06); beep(70 + i * 14, 110 + i * 22, .4, 'triangle', .1); }, nin: () => beep(60, 44, .7, 'sine', .22), rung: () => { noise(.9, 200, 4200, .2, 1); beep(80, 640, .85, 'sawtooth', .05); }, cot: () => noise(.45, 400, 3200, .06 + i * .03, 1), no: () => { beep(120, 38, .5 + i * .12, 'sine', .22 + i * .04); noise(.4 + i * .12, 1800, 180, .08 + i * .03); if (i > 0) chime([[523, 784], [523, 659, 784], [523, 659, 784, 1047], [523, 659, 784, 1047, 1319], [523, 659, 784, 1047, 1319, 1568, 2093]][i - 1]); } }[k]?.());
/* sao của đồng hành, và lời báo khi gặp lại người đã có */
const SV = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6l-5.2 2.9L6 11.7l-4.4-4 5.9-.7z"/></svg>';
const saoV = c => `<span class="sao9" role="img" aria-label="${L.sao(c)} sao">${Array.from({ length: L.SAOM }, (_, i) => i < L.sao(c) ? SV : SV.replace('<svg', '<svg class="o"')).join('')}</span>`, saoN = c => `<span class="sao9 n" role="img" aria-label="${L.sao(c)} sao">${SV.repeat(L.sao(c))}</span>`;
const PAYN = { thiet: 'Huyền Thiết', herb: 'linh thảo', khi: 'Tụ Linh Đan', egg: 'trứng', ct: 'Canh Tinh' };
const lapV = (c, r) => { if (r.neu) return 'Người mới'; if (r.pay) return `Đã đủ sao, đổi ra ${num(r.pay)} linh thạch, ${r.n} ${PAYN[r.k]}`; const x = L.saoCan(c); return !x ? 'Đã đủ sao' : x.n >= x.q ? `Đủ người để lên ${L.sao(c) + 1} sao` : `Góp nâng sao ${x.n}/${x.q}`; };
/* chọn người: ô i đang mở, hoặc -1 là xem cả đội */
let doiI = -1;
function doiSheet() {
  const S6 = slots(), cur = S6[doiI], all = st.comp.slice().sort((a, b) => S6.includes(b) - S6.includes(a) || b.roots.length - a.roots.length || L.cPow(b) - L.cPow(a));
  openSheet(`<h2 class="mid">${doiI < 0 ? 'Đồng hành' : `Chọn người cho ô ${doiI + 1}`}</h2><div class="nguoi9 ch10">${all.map(c => `<button data-a="${doiI < 0 ? 'comp' : 'ngoi'}:${c.id}" class="${c === cur ? 'on' : ''}" style="--c:${QC[c.roots.length - 1]}" aria-label="${c.name}, cấp ${c.lv}${S6.includes(c) ? ', đang ra trận' : ''}">${V.doi.mat(c, QC[c.roots.length - 1])}<b>${c.name}</b><small class="${S6.includes(c) ? 'ra' : ''}">${S6.includes(c) ? 'Ra trận' : 'Cấp ' + c.lv}<em>${L.sao(c)}${SV}</em></small>${L.saoOk(c) ? '<u></u>' : ''}</button>`).join('') || '<p class="empty">Chưa có ai. Chiêu mộ trước đã.</p>'}</div><div class="pair" style="margin-top:10px">${cur ? `<button class="big alt" data-a="team:${cur.id}">Cho nghỉ</button>` : st.comp.length ? '' : '<button class="big" data-a="trieu">Chiêu mộ</button>'}<button class="big alt" data-a="close">Đóng</button></div>`);
}
/* cho ra trận: hiện sáu chỗ đứng đúng như màn Đội, chạm chỗ nào vào chỗ đó, có người thì người đó nghỉ */
let vaoId = 0;
function vaoSheet(c) {
  const S6 = slots(); vaoId = c.id;
  openSheet(`<h2 class="mid">${c.name} đứng chỗ nào?</h2><div class="cho6">${[4, 3, 5, 1, 0, 2].map(i => { const o = S6[i]; return o === undefined ? `<button class="shut" data-a="khoa:${i}" aria-label="Chỗ khóa, mở khi tới ${L.SEATAT[i]}"><i>${LOCK}</i><small>${L.SEATAT[i]}</small></button>` : `<button data-a="vaoo:${i}" aria-label="${o ? 'Thay ' + o.name : 'Chỗ trống'}">${o ? V.doi.mat(o, QC[o.roots.length - 1]) : '<i>+</i>'}<b>${o ? o.name : 'Trống'}</b>${o ? `<small>Cấp ${o.lv}</small>` : ''}</button>`; }).join('')}</div><button class="dong9" data-a="comp:${c.id}">Quay lại</button>`);
}
/* màn thông tin chung cho đồng hành và linh thú: nguyên hình đứng giữa, năng lực là các viên ngọc nổi, ba nút ở đáy */
const GEM = ['M12 3l3 5v8h-6V8zM7 16h10M12 16v5', 'M12 21C5 17 5 9 12 3c7 6 7 14 0 18zM12 8v13', 'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z', 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 3-5 0 2 1 3 2 3 1-3-1-5 1-9z', 'M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z'];
const gem = (d, col, t, s, g) => `<li style="--r:${col}">${g >= 0 ? `<i class="goc" style="--x:${g}"></i>` : `<i><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></i>`}<span><b>${t}</b><small>${s}</small></span></li>`;
const vongN = (a, p, ok, icon, t, sub, nguy) => `<button class="vg9 ${ok ? 'on' : ''} ${nguy ? 'nguy' : ''}" data-a="${a}" style="--p:${Math.round(Math.min(1, p) * 360)}deg" ${ok ? '' : 'aria-disabled="true"'}><i>${icon}</i><b>${t}</b><small>${sub}</small></button>`;
/* vuốt ngang trên màn tràn: hình đi theo ngón tay, thả ra thì lật sang người bên cạnh */
let huong = 0;
function vuot() {
  const e = $('#sheet .hn9'), h = e?.querySelector('.hnh'), Q = e?.querySelectorAll('.hnq'); if (!e || !Q.length) return; let x0 = null, y0 = 0, dx = 0;
  if (huong && !calm) { h.animate([{ transform: `translateX(${huong * 42}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 230, easing: 'cubic-bezier(.2,.8,.3,1)' }); } huong = 0;
  Q.forEach((b, i) => b.addEventListener('click', () => { huong = i ? 1 : -1; }, true));
  e.addEventListener('pointerdown', v => { if (v.target.closest('button')) return; x0 = v.clientX; y0 = v.clientY; dx = 0; try { e.setPointerCapture(v.pointerId); } catch {} });
  e.addEventListener('pointermove', v => { if (x0 === null) return; dx = v.clientX - x0; if (Math.abs(dx) < 6 || Math.abs(v.clientY - y0) > Math.abs(dx) * 1.6) return; h.style.transform = `translateX(${dx * .75}px)`; h.style.opacity = Math.max(.25, 1 - Math.abs(dx) / 330); });
  const tha = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 42) return Q[dx < 0 ? 1 : 0].click(); h.style.transition = 'transform .18s,opacity .18s'; h.style.transform = ''; h.style.opacity = ''; setTimeout(() => { h.style.transition = ''; }, 200); };
  e.addEventListener('pointerup', tha); e.addEventListener('pointercancel', tha);
}
function hinhSheet(o) {
  openSheet(`<div class="hn9" style="--c:${o.col}"><div class="hnd"><button class="hnl" data-a="close" aria-label="Quay lại">${ic('lui')}</button><h2>${o.name}</h2><p>${o.sub}</p>${o.sao || ''}${o.note ? `<p class="up">${o.note}</p>` : ''}</div>
  <canvas class="hnh" role="img" aria-label="${o.name}"></canvas><ul class="hng n${o.gem.length}">${o.gem.join('')}</ul>
  ${o.di.length > 1 ? o.di.map((x, i) => `<button class="hnq ${i ? 'r' : ''}" data-a="${x}" aria-label="${i ? 'Người sau' : 'Người trước'}">${ic('lui')}</button>`).join('') : ''}
  <div class="hnf"><p class="hns">${o.say}</p><div class="hnb">${o.trai}<button class="go ${o.on ? 'off' : ''}" data-a="${o.go[0]}" ${o.go[2] ? 'disabled' : ''}>${o.go[1]}</button>${o.phai}</div></div></div>`);
  $('#veil').classList.add('hnv'); V.hinh.play($('#sheet .hnh'), { ...o, sao: o.s, calm }); vuot(); o.ke?.forEach(V.hinh.pic);
}
const quanh = (A, x, a) => { const i = A.indexOf(x), n = A.length; return n > 1 ? [`${a}:${A[(i + n - 1) % n].id}`, `${a}:${A[(i + 1) % n].id}`] : []; };
const compAll = () => { const S6 = slots(); return st.comp.slice().sort((a, b) => S6.includes(b) - S6.includes(a) || b.roots.length - a.roots.length || L.cPow(b) - L.cPow(a) || a.id - b.id); };
let compO = []; // thứ tự lật xem giữ nguyên trong lúc nâng cấp
function compSheet(c, isNew) {
  const on = L.team(st).includes(c), k = L.cPow(c), cost = L.compCost(c), x = L.saoCan(c), mx9 = c.lv >= L.CLV; if (compO.length !== st.comp.length || !compO.includes(c)) compO = compAll();
  hinhSheet({ im: (V.that.has(c.look) ? 'c_' : 'm_') + c.look, col: QC[c.roots.length - 1], name: c.name, sub: `${L.QUAL[c.roots.length - 1]} · cấp ${c.lv}`, sao: saoV(c), s: L.sao(c), n: c.roots.length, cols: c.roots.map(i => RC5[i]), bung: isNew?.sao, say: L.MEN[c.look].say, di: quanh(compO, c, 'comp'), ke: [-1, 1].map(d => compO[(compO.indexOf(c) + d + compO.length) % compO.length]).map(x => (V.that.has(x.look) ? 'c_' : 'm_') + x.look), on,
    note: isNew && (isNew.sao ? `Lên ${L.sao(c)} sao, mạnh thêm ${Math.round((L.SAOK[L.sao(c) - 1] / L.SAOK[L.sao(c) - 2] - 1) * 100)}%` : lapV(c, isNew)),
    gem: c.roots.map(i => { const R = L.ROOTS[i]; return gem(0, RC5[i], `${R.label} +${dec(R.v * k)}%`, `${R.sk}: ${R.note}`, i); }),
    trai: vongN(x && !L.saoOk(c) ? `tim:sao.${c.id}_${x.q}` : 'nsao:' + c.id, x ? x.n / x.q : 1, L.saoOk(c), SV, x ? 'Nâng sao' : 'Đủ 5 sao', x ? `<var class="c10 ${x.n < x.q ? 'thieu' : ''}"><var class="s10"><b>${Math.min(x.n, x.q)}</b>/${x.q} người</var></var>` : 'Tối đa'),
    go: on ? [`doi:${st.team.indexOf(c.id)}`, 'Đổi người'] : [`vao:${c.id}`, 'Cho ra trận'],
    phai: vongN('lvc:' + c.id, mx9 ? 1 : Math.min(st.stone / cost, st.nl.dan / L.nlComp(c)), L.compOk(st, c), ic('len'), mx9 ? 'Cấp tối đa' : 'Lên cấp', mx9 ? c.lv : can9('dan', L.nlComp(c), 1) + can9('stone', cost, 1)) });
}
const dec2 = v => String(Math.round(v * 100) / 100).replace('.', ','), petC = p => p.mut ? '#ffc53d' : p.tr ? '#c79bff' : '#7fc8ff', BACT = ['', ' bậc trung', ' dị bản'], nhom9 = ps => ps.filter((p, i) => ps.findIndex(x => x.k === p.k && L.petBac(x) === L.petBac(p)) === i); // mỗi loại mỗi bậc một ô
function petSheet(p, note) {
  const P = L.PETS[p.k], k = L.pPow(p), cost = L.feedCost(p), on = p.id === st.pet, mx9 = p.lv >= L.PLV;
  hinhSheet({ thu: 1, n: 2 + L.petBac(p), s: Math.min(5, 1 + Math.floor(p.lv * 4 / L.PLV)), im: 'c_' + P.id + (p.mut ? 1 : 0), col: petC(p), name: L.petName(p), sub: `${P.kind}${BACT[L.petBac(p)]} · cấp ${p.lv}`, say: p.mut ? 'Vào trận tự chạy đi nhặt rương, cõng về cho chủ nhân.' : (() => { const n = L.petDong(st, p).length, du = n >= L.GOP; return `<button class="gop9 ${du ? 'on' : ''}" data-a="${du ? 'petgop:' + p.id : 'petinfo'}">${ic('gop')}Gộp lên ${p.tr ? 'dị bản' : 'bậc trung'}<b>${n}/${L.GOP} con</b></button>`; })(), di: quanh(st.pets, p, 'pet'), on, note,
    gem: [gem(GEM[4], petC(p), `${P.label} +${dec(P.v * k)}%`, 'Luôn có khi đi cùng'), gem(GEM[0], '#e8e2c8', `Mỗi ${P.cd} giây`, 'Tự ' + P.note), gem(GEM[2], '#ff9a6a', `Cắn ${Math.round(22 * k * L.thuDon(p))}% công`, `Mỗi cú ${num(L.thuCan(st, p))}, lên cấp đau hơn`)],
    trai: vongN('free:' + p.id, 0, 1, ic('tha'), 'Thả đi', 'mất hẳn', 1), go: [`petgo:${p.id}`, on ? 'Đang ra trận' : 'Cho ra trận', on],
    phai: vongN(!mx9 && st.meat < cost ? `tim:meat_${cost}` : 'feed:' + p.id, mx9 ? 1 : st.meat / cost, !mx9 && st.meat >= cost, ic('len'), mx9 ? 'Cấp tối đa' : 'Cho ăn', mx9 ? p.lv : can9('meat', cost, 1)) });
}
/* chọn hệ vũ khí: bốn dáng cầm bốn món, chạm để xem đòn đánh */
const NLK = Object.keys(L.NL), nlI = k => `<i class="mx nl9" style="--x:${NLK.indexOf(k)}"></i>`;
/* mọi thứ cần để nâng cấp: tên, hình, đang có, dùng làm gì, kiếm ở đâu. Chỗ nào có giá cũng gọi can9, thiếu thì viền đỏ, chạm vào thì act.tim nói tìm ở đâu */
function VL(id) {
  const [k, x] = id.split('.'), m = k => L.MAPS.find(m => m.id === k)?.name, v = (ten, hinh, co, dung, o) => ({ ten, hinh: hinh.replace(/<(\/?)i\b/g, '<$1var'), co, dung, o }), N = L.NL[k]; if (N) return v(N.name, nlI(k), st.nl[k], N.use, N.at);
  switch (k) {
    case 'stone': return v('Linh thạch', mx(0), st.stone, 'Mọi nâng cấp', 'mọi quái, bán đồ thừa, nhiệm vụ ngày, thành tựu');
    case 'herb': return v('Linh thảo', mx(1), st.herb, 'Luyện đan', 'mọi quái và dược viên');
    case 'meat': return v('Linh nhục', mx(2), st.meat, 'Nuôi linh thú', 'mọi quái, nhiều nhất ở đợt có trùm');
    case 'lenh': return v('Chiêu Hiền Lệnh', mx(3), st.lenh, 'Chiêu mộ miễn phí', 'thủ lĩnh, nhiệm vụ ngày, thành tựu');
    case 'egg': return v('Trứng', mx(4), st.egg.reduce((a, b) => a + b, 0), 'Ấp linh thú', 'trùm ở mọi vùng');
    case 'ct': return v('Canh Tinh', ctI, st.ct, 'Nâng trận kỳ, đổi hệ vũ khí', 'thủ lĩnh và trùm');
    case 'thiet': return v('Huyền Thiết', thI, st.thiet, 'Cường hóa trang bị', 'thủ lĩnh, trùm và bán đồ thừa');
    case 'khi': return v('Tụ Linh Đan', '<i class="pill" style="--c:#5fc9a4"></i>', st.khi.reduce((a, b) => a + b, 0), 'Uống để tích dược lực', 'thủ lĩnh, hoặc luyện từ linh thảo ở Phòng đan');
    case 'dot': return v('Phá Cảnh Đan', '<i class="pill" style="--c:#ff9a6a"></i>', st.dot[Math.max(0, L.realm(st.lv))], 'Thêm lớp khiên lúc độ kiếp', 'trùm, hoặc luyện ở Phòng đan');
    case 'kl': return v(L.KIEP[x], kl9(+x), st.kl[x], 'Độ kiếp', 'trùm, và thủ lĩnh từ đợt 3');
    case 'van': return v('Linh dược vạn năm', vu(2), st.van, 'Đệ Nhị Nguyên Anh', 'Huyết Linh Thảo vạn năm trong dược viên');
    case 'phu': return v(L.PHU[x].name, `<i class="mx pv9">${phuI(x)}</i>`, st.phu[x], L.PHU[x].note + `, mỗi trận ${L.PHUDUNG} tấm`, `trùm và thủ lĩnh, giữ tối đa ${L.PHUMAX} tấm`);
    case 'dew': return v('Lục dịch', vu(15), Math.floor(st.dew), 'Tưới dược viên', 'trùm, kỳ ngộ và nhiệm vụ ngày');
    case 'mat': return v(L.PLANT[x].mat, vu(matI(x)), st.mat[x], 'Luyện vũ khí bản mệnh', `trùm ở ${m(x)}`);
    case 'go0': case 'go1': return v(`${L.PLANT[x].name} ${k === 'go1' ? 'vạn' : 'ngàn'} năm`, vu(L.PLANT[x].i * 3 + 2), st.wood[x][+k[2]], 'Luyện vũ khí bản mệnh', `dược viên: trồng ${L.PLANT[x].seed.toLowerCase().replace(L.PLANT[x].name.toLowerCase(), L.PLANT[x].name)}, gốc rơi ở ${m(x)}`);
    case 'bao': return v(`Mảnh ${L.BAO[x].name}`, `<i class="bm10">${baoI(x)}</i>`, st.bao[x][1], 'Luyện chí bảo', `thủ lĩnh và trùm ở ${m(L.BAO[x].map)}`);
    case 'sach': return x ? v(`Tàn quyển ${L.ARTBOOK[x].name}`, sachI(x), st.book[x]?.n || 0, 'Lên tầng công pháp', `thủ lĩnh và trùm ở ${L.MAPS.filter(m => m.books.includes(x)).map(m => m.name).join(', ')}`) : v('Một công pháp', sachI('moc'), Object.keys(st.book).length, 'Nhập đạo', 'thủ lĩnh đợt 2 ở Thiên Nam');
    case 'sao': { const c = st.comp.find(c => c.id === +x); return v(c.name, `<i class="bm10"><canvas data-p="${c.look}"></canvas></i>`, L.saoCan(c)?.n || 0, 'Nâng sao', `chiêu mộ trùng ${c.name}`); }
    case 'dung': { const it = st.eq[x]; return v(`${L.SLOTS[x].name} ${L.RARITY[it.r].name}`, pic(it), L.moi(st, it).length, 'Dung luyện', 'nhặt thêm món cùng loại, cùng phẩm trong trận'); }
  }
}
const thieu9 = (...a) => { const x = a.find(([k, n]) => VL(k).co < n); return x ? `tim:${x[0]}_${x[1]}` : ''; }; // món đầu tiên còn thiếu, làm lệnh cho nút
const can9 = (id, n, trong) => { const v = VL(id), du = v.co >= n; return `<var class="c10 ${du ? '' : 'thieu'}" ${trong && du ? '' : `role="button" data-a="tim:${id}_${n}"`} aria-label="${v.ten}: có ${num(v.co)}, cần ${num(n)}"><var class="h10">${v.hinh}</var><var class="s10">${trong > 1 ? `<b>${num(n)}</b>` : `<b>${num(v.co)}</b>/${num(n)}`}</var></var>`; }; // trong: nằm trong một nút, đủ thì để nút tự nhận chạm; 2: chật chỗ, chỉ ghi số cần
const gem9 = (id, n) => { const v = VL(id); return `<li class="c10 ${v.co >= n ? '' : 'thieu'}" role="button" data-a="tim:${id}_${n}"><var class="h10">${v.hinh}</var><span><b>${v.ten}</b><small><b>${num(v.co)}</b>/${num(n)}</small></span></li>`; };
const thI = '<i class="mx thi9"></i>'; let pSel = -1; const ctI = '<i class="mx ct" style="--i:6"></i>', PA = [[2, 4, 4], [5, 2, 3], [3, 2, 5], [2, 5, 3]]; // mỗi hệ tổng 10
function pathSheet() {
  if (pSel < 0) pSel = st.path >= 0 ? st.path : st.eq[0]?.w ?? 0; const W = L.WEAPS[pSel], now = st.path === pSel, free = st.path < 0, ok = free || st.pf || st.ct >= L.PATHCOST;
  canh9('he', free ? 'Chọn hệ vũ khí' : 'Hệ vũ khí', W.note, '<div class="he9"><canvas data-w="460" data-z="2"></canvas></div>',
    `<ul class="hbar">${['Tầm đánh', 'Quét rộng', 'Lực đòn'].map((n, i) => `<li>${n}<span><i style="width:${PA[pSel][i] * 20}%"></i></span></li>`).join('')}</ul><div class="so8 hc9">${L.WEAPS.map((w, i) => `<button data-a="pick:${i}" class="${pSel === i ? 'on' : ''}" aria-pressed="${pSel === i}"><i>${ic(['guom', 'cung', 'giao', 'quat'][i])}</i><b>${w.name}</b></button>`).join('')}</div>${free ? '' : `<p class="hns">Vũ khí đang cầm tự luyện lại thành hệ mới.</p>${st.pf ? '' : `<p class="gia7">${can9('ct', L.PATHCOST)}</p>`}`}<button class="go ${now || !ok ? 'off' : ''}" data-a="${ok ? 'pathgo' : 'tim:ct_' + L.PATHCOST}" ${now ? 'disabled' : ''}>${now ? 'Đang theo hệ này' : free ? `Theo hệ ${W.name}` : `Đổi sang ${W.name}${st.pf ? ' · miễn phí lần này' : ''}`}</button>`, '#8fd8c4');
  sheetDo = free ? 'hold' : null; if (free) $('#sheet .hnl').dataset.a = 'choose';
  { const cv = $('#sheet .he9 canvas'), i = pSel; V.lead.still(cv, st.hero, i, g => { g.save(); g.shadowColor = '#000a'; g.shadowBlur = 12; g.translate(i === 3 ? 62 : 74, i === 3 ? 470 : i ? 410 : 330); g.rotate(i === 3 ? -1.2 : i ? .1 : 1.75); arm(g, i, i === 3 ? 1.25 : 1.35); g.restore(); }); }
}
function chooseSheet() { // hai người đứng cạnh nhau, đúng ảnh ngoài sảnh; chạm ai là theo người đó
  const old = st.chosen && st.path >= 0;
  canh9('chon', 'Chọn nhân vật', old ? 'Hai người dùng chung tu vi và đồ đạc' : 'Ai sẽ bước lên con đường này?', `<div class="ch9 ${old ? 'cu' : ''}">${L.HEROES.map((h, i) => `<button class="${old && st.hero === i ? 'on' : ''}" data-a="hero:${i}" aria-label="${h.name}, ${i ? 'nữ' : 'nam'}. ${h.say}"><canvas data-n="1200"></canvas><b>${h.name}</b><small>${h.say}</small></button>`).join('')}</div>`, '', '#ffe9bf');
  sheetDo = old ? null : 'hold'; $('#sheet .hnl').hidden = !old;
  $('#sheet').querySelectorAll('.ch9 canvas').forEach((cv, i) => V.lead.full(cv, i, rlm()));
}
function vTr() {
  const D = tday(), A = Object.keys(L.ALBUM).map(k => L.page(st, k)), n = A.reduce((a, p) => a + p.n, 0), all = A.reduce((a, p) => a + p.all, 0), v = { daily: D.t.filter(t => t.got).length + '/3', album: Math.floor(n / all * 100) + '%', tales: st.seen.length, tuu: Object.keys(L.TTUU).reduce((a, k) => a + (st.tt[k] || 0), 0) + '/40', thap: st.thap ? 'Tầng ' + st.thap : 'Mới mở', tuan: L.tuanCo(st, nay()) ? 'Tuần này' : 'Đã hạ', dd: ddHot() ? 'Nhận quà' : `Ngày ${st.dd.n ? (st.dd.n - 1) % 7 + 1 : 0}/7` };
  return TRAIL.filter(x => x[0] === 'dd' ? st.wins : x[0] !== 'tuan' || L.tuanMo(st)).map(([a, t, i, x, y]) => `<button class="node lg ${a === 'daily' && dayHot() || a === 'tuu' && L.tuuHot(st) || a === 'dd' && ddHot() || a === 'tuan' && L.tuanCo(st, nay()) ? 'can' : ''}" style="left:${x * 100}%;top:${y * 100}%;--v:${(a === 'daily' ? D.t.filter(t => t.got).length / 3 : a === 'album' ? n / all : a === 'tuu' ? parseInt(v.tuu) / 40 : a === 'thap' ? st.thap % 40 / 40 : a === 'dd' ? (st.dd.n ? (st.dd.n - 1) % 7 + 1 : 0) / 7 : 1) * 360}deg" data-a="${a}" aria-label="${t}, ${v[a]}"><i>${ic(i)}</i><b>${t}</b><small>${v[a]}</small></button>`).join('') + duyenV();
}
const DUYEN = [['stone', 'Linh thạch'], ['herb', 'Linh thảo'], ['khi', 'Tụ Linh Đan']], duyenP = k => Math.min(1, st.hn[k] / L.hanMuc(st, k));
// mức nhặt trong ngày: một vạch mảnh, lấy món gần đầy nhất; chạm thì thấy đủ ba
function duyenV() { if (L.realm(st.lv) < 1) return ''; const p = Math.max(...DUYEN.map(x => duyenP(x[0]))); return `<button class="duyen9" data-a="duyen"><span>Cơ duyên hôm nay</span><i><i style="width:${p * 100}%"></i></i></button>`; }
function duyenSheet() {
  tday(); openSheet(`<h2 class="mid">Cơ duyên hôm nay</h2><div class="duyen8">${DUYEN.map(([k, n], i) => `<div>${[mx(0), mx(1), '<i class="pill" style="--c:#5fc9a4"></i>'][i]}<span>${n}</span><b>${num(st.hn[k])} / ${num(L.hanMuc(st, k))}</b><i class="v"><i style="width:${duyenP(k) * 100}%"></i></i></div>`).join('')}</div><p class="mid sub">Trang bị, Huyền Thiết, công pháp và quà thì không giới hạn. Nửa đêm đầy lại.</p><button class="big" style="margin-top:12px" data-a="close">Đóng</button>`);
}
let taleM = -1;
function talesSheet() { // cả màn là tranh vùng đất, các hồi nối nhau bằng một con đường đi từ dưới lên
  const has = L.MAPS.map((M, i) => [M, i, Object.entries(T.at[M.id]).flatMap(([n, a]) => a.map(k => T.cua(k, st.hero)).map(k => [k, n, st.seen.includes(k)]))]).filter(x => x[2].some(y => y[2])); if (!has.some(x => x[1] === taleM)) taleM = has.length ? has[has.length - 1][1] : 0; const at = has.findIndex(x => x[1] === taleM), cur = has[at];
  if (!cur) return canh9('truyen', 'Cốt truyện', '', '', '<p class="hns">Vào trận để bắt đầu câu chuyện.</p>', '#ffd98a');
  const N = cur[2].length, P = cur[2].map((_, i) => [50 + Math.sin(i * 1.75 + .6) * 31, N > 1 ? 92 - i * 84 / (N - 1) : 50]), d = P.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = P[i - 1], m = (b + y) / 2; return `C${a} ${m} ${x} ${m} ${x} ${y}`; }).join(''), xem = cur[2].filter(x => x[2]).length;
  canh9('truyen', cur[0].name, `Đã qua ${xem}/${N} hồi`, `<div class="tr9"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>${cur[2].map(([k, n, on], i) => `<button ${on ? `data-a="story:${k}"` : 'disabled'} class="${on ? 'on' : ''}" style="left:${P[i][0]}%;top:${P[i][1]}%" aria-label="${on ? 'Hồi ' + (i + 1) : 'Chưa tới'}"><i>${on ? i + 1 : LOCK}</i></button>`).join('')}</div>${at ? `<button class="hnq" data-a="tmap:${has[at - 1][1]}" aria-label="Map trước">${ic('lui')}</button>` : '<button class="hnq" hidden></button>'}${has[at + 1] ? `<button class="hnq r" data-a="tmap:${has[at + 1][1]}" aria-label="Map sau">${ic('lui')}</button>` : '<button class="hnq r" hidden></button>'}`,
    '<p class="hns">Chạm một hồi để xem lại.</p>', '#ffd98a'); const e = $('#sheet .cs9'); e.style.setProperty('--b', `url(${D9(CANH.includes(cur[0].id) ? 'm_' + cur[0].id : 'bgh')})`); mo9(e.style.getPropertyValue('--b')); if (!e.vuot) { e.vuot = 1; vuotPhong(e); }
}
/* phường thị: sạp trong ngày, quầy bốc bảo, bán đồ */
const coin = (n, gon) => { if (gon && n >= 1e4) n = Math.ceil(n / 100) * 100; const a = [n / 1e4 | 0, (n / 100 | 0) % 100, Math.round(n % 100)]; return `<span class="xu9">${a.map((v, i) => v || (i === 2 && n < 100) ? `<i class="x${i}"></i>${num(v)}` : '').join(' ')}</span>`; };
let choK = 'mua', bocT = 0, choBack = 0;
function choSheet() { tab = 'pt'; if (!$('#veil').hidden) closeSheet(); draw(); }
function vPt() {
  const M = L.market(st, dstr()), rl = Math.max(0, L.realm(st.lv)), N = { ct: ['Canh Tinh', ctI], khi: ['Tụ Linh Đan', '<i class="pill" style="--c:#5fc9a4"></i>'], lenh: ['Chiêu Hiền Lệnh', mx(3)], herb: ['12 linh thảo', mx(1)], egg: ['Trứng', mx(4)], dew: ['3 lục dịch', vu(15)] }, c = L.bocCost(st, bocT);
  const body = choK === 'mua' ? `<div class="sap9">${M.o.map((x, i) => `<button data-a="xemh:${i}" class="${x.s ? 'het' : st.stone < x.c ? 'thieu' : ''}" ${x.s ? 'disabled' : ''}><span>${x.k === 'do' ? pic(x.it) : N[x.k][1]}</span><b ${x.k === 'do' ? `style="color:${V.RC[x.it.r]}"` : ''}>${x.k === 'do' ? nm(x.it) : N[x.k][0]}</b><small>${x.s ? 'Đã mua' : coin(x.c, 1)}</small></button>`).join('')}</div>`
    : `<div class="vq11"><div class="dia11" style="--m:${vongMau()};transform:rotate(${quayG}deg)">${vongO().map((it, i) => `<button data-a="oquay:${i}" style="--a:${i * 30}deg;--c:${V.RC[it.r]}" aria-label="${nm(it)}, ${L.RARITY[it.r].name}"><var class="hh">${pic(it)}</var></button><s style="--a:${i * 30 + 15}deg"></s>`).join('')}</div><div class="sang11"></div><i class="kim11"></i><button class="tam11" data-a="bocgo" aria-label="Quay"><b>Quay</b></button></div><div class="boc9">${L.BOC.map((b, i) => `<button data-a="bocc:${i}" class="${i === bocT ? 'on' : ''}" aria-pressed="${i === bocT}"><i class="x${2 - i}"></i><b>${b.name}</b></button>`).join('')}</div><button class="big" data-a="${quay9 ? 'quaynhanh' : 'bocgo'}">${quay9 ? 'Chạm để xem ngay' : `Quay một lần<small class="${st.stone >= c ? '' : 'do10'}">${coin(c)}</small>`}</button>`;
  return sw2('chot', choK, [['mua', 'Mua'], ['boc', 'Vòng quay'], ['ban', 'Bán đồ']]) + `<div class="pt8 ${choK}"><p class="vi9">${coin(st.stone)}</p><p class="chao9">${choK === 'mua' ? 'Mỗi ngày một sạp hàng mới' : 'Bậc càng cao, đồ càng quý'}</p>${body}</div>`;
}
/* món chưa phải của mình: loại, lực chiến hơn kém món đang mặc, dòng phụ */
const xemDo = it => { const a = L.heroStats(st), b = L.heroStats({ ...st, eq: st.eq.map((o, j) => j === it.s ? it : o) }), g = L.gain(st, it), hop = L.fits(st, it); return `<p class="sub mid">${loaiT(it)} · ${it.s ? L.SLOTS[it.s].name || 'Trang bị' : 'Vũ khí hệ ' + L.WEAPS[it.w].name}</p>${hop ? `<p class="mid pwr"><b class="${g >= 0 ? 'up' : 'down'}">${g > 0 ? '+' : ''}${lc(g)}</b> lực chiến</p><ul class="chg">${moved(a, b).map(([k, t]) => `<li class="${b[k] > a[k] ? 'up' : 'down'}">${b[k] > a[k] ? '▲' : '▼'} ${t} <b>${val(k, Math.abs(b[k] - a[k]))}</b></li>`).join('')}</ul>` : `<p class="mid down">Khác hệ, phải đổi hệ mới cầm được</p><ul class="stat">${statText(it)}</ul>`}`;  };
/* chạm món ở sạp: xem công dụng, giá và đang có bao nhiêu; bấm Mua mới trả tiền */
function hangSheet(i) {
  const x = L.market(st, dstr()).o[i], du = st.stone >= x.c, r = L.realm(st.lv), it = x.it; if (!x || x.s) return choSheet();
  const N = { ct: ['Canh Tinh', ctI, `Đổi hệ vũ khí: kiếm, cung, thương, quạt. Mỗi lần đổi tốn ${L.PATHCOST} viên.`, st.ct], khi: ['Tụ Linh Đan', '<i class="pill" style="--c:#5fc9a4"></i>', `Uống vào tăng tu vi, để lên cấp. Viên này dành cho cảnh giới ${L.REALMS[Math.max(0, r)]}.`, st.khi[Math.max(0, r)]], lenh: ['Chiêu Hiền Lệnh', mx(3), 'Một lệnh chiêu mộ một đồng hành.', st.lenh], herb: ['12 linh thảo', mx(1), 'Nguyên liệu luyện đan ở Động phủ.', st.herb], egg: ['Trứng linh thú', mx(4), 'Ấp ra một linh thú: đi nhặt rương, cắn quái và tăng chỉ số.', st.egg.reduce((a, b) => a + b, 0)], dew: ['3 lục dịch', vu(15), 'Tưới dược viên, cây lớn nhanh hơn nhiều.', st.dew] }[x.k];
  let mid; if (it) mid = xemDo(it);
  else mid = `<p class="mid cd9">${N[2]}</p><p class="sub mid">Đang có ${num(N[3] || 0)}</p>`;
  openSheet(`<div class="hang8"><span>${it ? pic(it) : N[1]}</span><h2 class="mid" ${it ? `style="color:${V.RC[it.r]}"` : ''}>${it ? nm(it) : N[0]}</h2></div>${mid}<div class="pair" style="margin-top:14px"><button class="big alt" data-a="chot:mua">Quay lại</button><button class="big" ${x.k === 'dew' && st.dew >= L.DEWMAX ? 'disabled' : ''} data-a="${du ? 'mua:' + i : 'tim:stone_' + x.c}">${x.k === 'dew' && st.dew >= L.DEWMAX ? 'Bình đã đầy' : 'Mua'}<small class="${du ? '' : 'do10'}">${coin(x.c)}</small></button></div>`);
}
/* vòng quay: 12 ô, mỗi ô một món thật. Bấm Quay thì tính và lưu xong trước, bánh xe chỉ diễn lại, nên thoát giữa chừng không mất gì.
   quay9: lượt đang quay { i: ô trúng, it, w, o: 12 món lúc bấm, tu, den: góc đầu và cuối, t0, ms }; quayG: góc bánh đang đứng */
let quay9 = null, quayG = 0, quayA = null;
const vongO = () => { if (quay9) return quay9.o; const c = st.quay, o = L.vong(st, dstr()); if (st.quay !== c) save(); return o[bocT]; }; // bộ mới tạo thì lưu ngay, tải lại trang không đổi được bộ khác
const vongMau = () => `conic-gradient(from -15deg,${vongO().map((it, i) => { const c = V.RC[it.r], k = [16, 34, 40, 46][it.r] + (i & 1) * 4; return `color-mix(in srgb,${c} ${k}%,#0c1519) ${i * 30}deg ${i * 30 + 30}deg`; }).join()})`;
function bocGo() {
  if (quay9) return quayXong(); const c = L.bocCost(st, bocT); if (st.stone < c) { act.tim('stone_' + c); return V.loi.tiem('thieu'); }
  const o = L.vong(st, dstr())[bocT].slice(), q = L.boc(st, bocT, dstr()); if (!q) return; save();
  const ve = quayG % 360, den = -q.i * 30 + (Math.random() * 20 - 10); quayG = ve; quay9 = { ...q, o, tu: ve, den: ve - ((ve - den) % 360 + 360) % 360 + 360 * (calm ? 1 : 7), t0: performance.now(), ms: calm ? 500 : 5200 };
  draw(); V.am.play('mua', .2);
}
/* màn vẽ lại giữa lúc quay thì nối tiếp đúng chỗ đang quay; rời màn thì thôi, món đã nằm trong túi */
function veQuay() {
  quayA?.cancel(); quayA = null; const q = quay9; if (!q) return; const e = $('#panel .dia11'); if (!e) { quayG = q.den; quay9 = null; return; }
  e.parentNode.classList.add('chay'); const A = quayA = e.animate([{ transform: `rotate(${q.tu}deg)` }, { transform: `rotate(${q.den}deg)` }], { duration: q.ms, easing: 'cubic-bezier(.16,.62,.12,1)', fill: 'forwards' }); A.currentTime = Math.min(q.ms - 1, performance.now() - q.t0);
  const kim = $('#panel .kim11'); let o0 = null, l = 0; const nhip = () => { if (quayA !== A || quay9 !== q) return; const p = A.effect.getComputedTiming().progress ?? 1, o = Math.floor((q.tu + (q.den - q.tu) * p + 15) / 30), t = performance.now(); if (o0 !== null && o !== o0 && t - l > 55) { l = t; beep(880, 620, .045, 'triangle', .05); kim.animate([{ transform: 'rotate(-16deg)' }, { transform: 'none' }], { duration: 130, easing: 'ease-out' }); } o0 = o; requestAnimationFrame(nhip); }; requestAnimationFrame(nhip);
  A.onfinish = () => quay9 === q && dungQuay();
}
const quayXong = () => { if (quay9 && quayA && !quay9.dung) quayA.finish(); };
function dungQuay() {
  const q = quay9; q.dung = 1; quayG = q.den; const e = $('#panel .vq11'); if (e) { e.classList.add('trung'); e.style.setProperty('--c', V.RC[q.it.r]); e.querySelectorAll('.dia11 button')[q.i].classList.add('trung'); }
  q.it.r > 1 ? (chime([523, 659, 784, 1047]), V.am.play('hiem')) : chime([523, 784]); V.loi.tiem(q.it.r > 1 ? 'rut_hiem' : 'rut_thuong');
  setTimeout(() => { if (quay9 !== q) return; quay9 = null; quayA?.cancel(); quayA = null; draw(); if (tab === 'pt' && choK === 'boc' && $('#veil').hidden) trungSheet(q); }, calm ? 250 : 900);
}
const nutQuay = () => { const c = L.bocCost(st, bocT); return `<button class="big" data-a="bocnua">Quay tiếp<small class="${st.stone >= c ? '' : 'do10'}">${coin(c)}</small></button>`; };
function trungSheet(q) { // món còn trong túi thì có đủ nút Mặc, Bán như mở từ túi đồ
  const it = find(q.it.id), dau = (t, c) => `<p class="mid trung11" style="color:${c}">${t}</p>`;
  if (!it) openSheet(`${dau('Túi đầy, món này tự đổi ra linh thạch', '#ffb59a')}<div class="hang8"><span>${pic(q.it)}</span><h2 class="mid" style="color:${V.RC[q.it.r]}">${nm(q.it)}</h2></div>${xemDo(q.it)}<div class="pair" style="margin-top:14px">${nutQuay()}<button class="big alt" data-a="close">Đóng</button></div>`);
  else { itemSheet(it); $('#sheet .cmp2').insertAdjacentHTML('beforebegin', dau(q.w ? 'Trúng rồi! Túi đầy nên món yếu nhất đã đổi ra linh thạch' : 'Trúng rồi!', '#ffe3a6')); const d = $('#sheet .ba9 [data-a=close]'); d.parentNode.insertAdjacentHTML('afterend', `<div class="pair" style="margin-top:8px">${nutQuay()}</div>`); $('#sheet').lastElementChild.append(d); fitSheet(); }
}
function oQuaySheet(i) { // xem một ô trước khi quay
  const it = vongO()[i], g = L.gain(st, it), hop = L.fits(st, it); openSheet(`<div class="hang8"><span>${pic(it)}</span><h2 class="mid" style="color:${V.RC[it.r]}">${nm(it)}</h2></div><p class="sub mid">${loaiT(it)} · ${it.s ? L.SLOTS[it.s].name : 'Vũ khí hệ ' + L.WEAPS[it.w].name}</p><ul class="stat">${statText(it)}</ul><p class="mid pwr">${hop ? `<b class="${g >= 0 ? 'up' : 'down'}">${g > 0 ? '+' : ''}${lc(g)}</b> lực chiến so với món đang mặc` : 'Khác hệ, phải đổi hệ mới cầm được'}</p><div class="pair" style="margin-top:14px"><button class="big alt" data-a="close">Đóng</button>${nutQuay().replace('Quay tiếp', 'Quay')}</div>`);
}
/* đang quay: chạm đâu cũng là bỏ qua đoạn quay, và cú chạm đó không bấm vào gì khác */
document.addEventListener('pointerdown', e => { if (!quay9) return; quayXong(); const chan = v => { v.stopPropagation(); v.preventDefault(); }; document.addEventListener('click', chan, { capture: true, once: true }); setTimeout(() => document.removeEventListener('click', chan, true), 450); }, true);
function setSheet0() {
  const row = (t, r, sub = '', c = '') => `<div class="${c}"><div class="g"><b>${t}</b>${sub && `<span class="sub">${sub}</span>`}</div>${r}</div>`, sw = (a, on, t) => `<button class="cg ${on ? 'on' : ''}" role="switch" aria-checked="${!!on}" aria-label="${t}" data-a="${a}"><i></i></button>`, vol = (k, t) => row(t, `<input class="vl" type="range" min="0" max="100" step="1" value="${ui.vl[k]}" data-v="${k}" aria-label="${t}" style="--p:${ui.vl[k]}%"><u class="vn">${ui.vl[k]}</u>`, '', 'vr');
  openSheet(`<h2>Cài đặt<button class="ban" data-a="ban">Bản ${BAN.n}, ${BAN.luc}<i></i></button></h2><div class="arts tight set0">${row('Âm thanh', sw('mute', !st.mute, 'Âm thanh'))}<div class="vols ${st.mute ? 'off' : ''}">${vol('m', 'Nhạc')}${vol('s', 'Hiệu ứng')}${vol('v', 'Giọng nói')}</div>${row('Nhân vật chính', '<button class="btn" data-a="choose">Đổi</button>')}${TAI.duoc() ? row('Tải toàn bộ tài nguyên', `<button class="btn" data-a="tai" ${B ? 'disabled' : ''}>Tải</button>`, '<i class="tai8">Đang xem còn thiếu gì</i>') : ''}</div><button class="big alt" style="margin-top:12px" data-a="close">Đóng</button><div class="goc8">${ui.thu ? '<button class="xoa goc9 thu8" data-a="thu">Chọn cảnh giới thử</button><button class="xoa goc9 thu8" data-a="thuve">Thoát chế độ thử</button>' : '<button class="xoa goc9" data-a="reset"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 2.8 20h18.4zM12 10v5M12 17.600v.1"/></svg>Chơi lại từ đầu</button><button class="xoa goc9 thu8" data-a="thugo">Chế độ thử</button>'}</div>`); soBan();
  taiDo();
}
/* tải hết tài nguyên: màn phủ kín, xong thì nạp lại game */
const taiDo = () => { const e = $('#sheet .tai8'); if (!e) return; TAI.thieu().then(({ L, con }) => { if (!e.isConnected) return; e.textContent = L.length ? `Còn ${TAI.mb(Math.max(1e5, con))} MB${ngoai() || !/iPhone|iPad/.test(navigator.userAgent) ? '' : '. Nên tải trong app ngoài màn hình chính'}` : 'Đã có đủ trong máy'; e.closest('.g').parentNode.querySelector('[data-a=tai]').textContent = L.length ? 'Tải' : 'Kiểm lại'; }).catch(() => { if (e.isConnected) e.textContent = 'Cần có mạng để xem'; }); };
let taiKhoa = null; const taiSang = async () => { try { taiKhoa = await navigator.wakeLock?.request('screen'); } catch {} };
document.addEventListener('visibilitychange', () => { if (!document.hidden && TAI.ban) taiSang(); });
async function taiHet() {
  if (B || TAI.ban) return; closeSheet(); let m = $('#tai9'); if (!m) { m = document.createElement('div'); m.id = 'tai9'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Tải tài nguyên'); $('#app').append(m); }
  const dong = () => { m.remove(); taiKhoa?.release?.().catch(() => {}); taiKhoa = null; setSheet0(); }, ve = (chu, nut) => { m.innerHTML = `<b>Tải tài nguyên</b><span><i></i></span><p role="status">${chu}</p><div>${nut}</div>`; };
  const chay = async () => {
    ve('Đang chuẩn bị', '<button data-t="dung">Dừng</button>'); let con = 0, cu = 0; taiSang(); try { await TAI.sw(); navigator.storage?.persist?.().catch(() => {}); } catch {}
    const k = await TAI.tai((da, tong) => { con = tong - da; const t = performance.now(); if (t - cu < 90 && da < tong) return; cu = t; const i = m.querySelector('i'), p = m.querySelector('p'); if (i) i.style.transform = `scaleX(${tong ? da / tong : 1})`; if (p) p.textContent = `${TAI.mb(da)} / ${TAI.mb(tong)} MB`; });
    if (k === 'xong') { ve('Đủ rồi, đang mở lại game', ''); m.querySelector('i').style.transform = 'none'; save(); setTimeout(() => location.reload(), 500); }
    else if (k === 'dung') dong(); else ve(k === 'day' ? `Điện thoại hết chỗ trống, cần thêm khoảng ${Math.ceil(con / 1048576)} MB` : 'Mất mạng, đã giữ phần tải rồi', '<button data-t="tiep">Tải tiếp</button><button data-t="thoi">Dừng</button>');
  };
  m.onclick = e => { const t = e.target.closest('button')?.dataset.t; e.stopPropagation(); if (t === 'dung') TAI.dung(); else if (t === 'tiep') chay(); else if (t === 'thoi') dong(); }; chay();
}
addEventListener('load', () => setTimeout(() => TAI.ngam(() => !B && !TAI.ban && !document.hidden), 20000));
const ngoai = () => navigator.standalone || matchMedia('(display-mode:standalone)').matches;
/* số bản code: ban.js tăng mỗi lần đẩy có đổi code. So với bản đang nằm trên mạng, cũ hơn thì chạm để tải */
let banMoi = 0;
function soBan() {
  const b = $('#sheet .ban'), i = b?.querySelector('i'); if (!i) return; i.textContent = '…';
  fetch('ban.js?' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : Promise.reject()).then(t => { banMoi = +t.match(/n: (\d+)/)[1]; const cu = banMoi > BAN.n; b.classList.toggle('cu', cu); i.textContent = cu ? `có bản ${banMoi}, chạm để tải` : 'mới nhất'; }).catch(() => { i.textContent = 'chưa kiểm tra được'; });
}
async function taiBan() { // xóa bản cũ trình duyệt đang nhớ rồi nạp lại trang, save giữ nguyên
  const i = $('#sheet .ban i'); if (i) i.textContent = 'đang tải…'; save();
  const a = [location.href, ...[...document.querySelectorAll('script[src],link[rel=stylesheet]')].map(e => e.src || e.href).filter(u => u.startsWith(location.origin))];
  await Promise.all(a.map(u => fetch(u, { cache: 'reload' }).catch(() => {}))); location.reload();
}
const loud = k => V.am.to(k, (ui.vl[k] / 80) ** 1.6); for (const k of 'msv') loud(k); // 80 là mức gốc
addEventListener('input', e => { const k = e.target.dataset?.v; if (!k) return; ui.vl[k] = +e.target.value; e.target.style.setProperty('--p', ui.vl[k] + '%'); e.target.nextElementSibling.textContent = ui.vl[k]; loud(k); });
addEventListener('change', e => { const k = e.target.dataset?.v; if (!k) return; saveUi(); if (k === 's') V.am.play('chem'); if (k === 'v' && ui.vl.v) say1('vao_tran', 1); });
const THU = [[0, 'Phàm nhân'], [13, 'Luyện Khí'], [17, 'Trúc Cơ'], [21, 'Kết Đan'], [25, 'Nguyên Anh'], [L.MAXLV, 'Hóa Thần']];
function thuSheet() {
  openSheet(`<h2>Chế độ thử</h2><p class="sub">Chọn cảnh giới muốn xem. Đồ, đan, linh thạch được nạp đầy lại.</p><div class="tiers wrap" style="margin:12px 0">${THU.map(([v, n]) => `<button data-a="thuat:${v}" class="${st.lv === v ? 'on' : ''}">${n}</button>`).join('')}</div><p class="sub">Chơi thử độ kiếp</p><div class="tiers wrap" style="margin:8px 0 12px">${[1, 2, 3, 4].map(r => `<button data-a="kiep:${r}">${L.REALMS[r]}</button>`).join('')}</div><div class="pair"><button class="big alt" data-a="close">Đóng</button><button class="big" data-a="thuve">Về bản chơi thật</button></div>`);
}
function drawFight() {
  const T0 = B.mates.filter(o => o.c);
  $('#who').innerHTML = `${avI()}<span class="g"><b id="wz"></b>${B.soul ? '<i id="soul" role="img" aria-label="Còn một mạng: Đệ Nhị Nguyên Anh"></i>' : ''}<span class="hp"><i id="hb"></i><em id="hn"></em></span><span class="xb"><i id="xb"></i></span></span><span class="pw"><b id="wt"></b><small id="wk"></small>${ui.fps ? '<small id="fps">fps</small>' : ''}</span><button class="mini" data-a="flee" aria-label="Tạm dừng">${ic('nghi')}</button>`;
  $('#hud').innerHTML = `${L.gardenOpen(st) ? `<div class="phu4">${Object.keys(L.PHU).map(k => `<button data-phu="${k}" aria-label="${L.PHU[k].name}: ${L.PHU[k].note}"><i>${phuI(k)}</i><em>${L.PHU[k].ngan}</em><b></b></button>`).join('')}${L.tranMo(st) ? `<button data-tran class="tp9" aria-label="${L.TRAN.name}, ${num(L.tranGia(st))} linh thạch"><i></i><em>Trận</em><b></b></button>` : ''}</div>` : ''}<div class="crew">${T0.map(o => `<span style="--c:${QC[o.c.roots.length - 1]}"><canvas data-p="${o.c.look}"></canvas>${saoN(o.c)}</span>`).join('')}</div><div id="lt" aria-hidden="true"><b></b><span>liên trảm</span><i></i></div><div id="rs"></div><div id="feed" role="status"></div><div class="sk ${st.wins > 2 || B.n > 5 ? 'nolab' : ''}">${B.K.skills.map((k, i) => !B.has[i] ? '' : `<button data-k="${i}" aria-label="${k.name}: ${k.note}"><span>${cIc(i)}<i hidden></i></span><em>${k.name}</em></button>`).join('')}<button ${B.has.some(Boolean) ? '' : 'hidden'} class="${st.auto ? 'auto' : ''}" data-a="auto" id="au" aria-pressed="${st.auto}"><span>${ic('xoay')}</span><em>Tự tung</em></button></div>`; $('#feed').append(...feeds.map(o => o.el)); /* vẽ lại khung (vừa nhận chiêu mới) thì giữ các dòng đang báo */ drawStats(); pics($('#app'));
}
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function tick() {
  if (ui.fps && !$('#fps')) showFps();
  const w = B.foes.some(f => f.wind > 0);
  document.querySelectorAll('.sk [data-k]').forEach(b => {
    const i = +b.dataset.k, c = B.cd[i], m = b.querySelector('i');
    m.hidden = c <= 0; if (c > 0) { const g = Math.ceil(c / B.K.skills[i].cd * 45) * 8; if (m.g !== g) { m.g = g; m.style.background = `conic-gradient(#0c1615d9 ${g}deg,#0c161555 0)`; } const n = Math.ceil(c); if (m.textContent != n) m.textContent = n; }
    b.classList.toggle('warn', w && c <= 0 && i === 0);
  });
  { const b = $('.tp9'); if (b) { const s = B.tranCd > 0 ? Math.ceil(B.tranCd) : st.stone < L.tranGia(st) ? -1 : 0; if (b.s !== s) { b.s = s; b.classList.toggle('cho', s !== 0); b.lastChild.textContent = s > 0 ? s : ''; } } }
  document.querySelectorAll('.phu4 [data-phu]').forEach(b => { const n = Math.min(st.phu[b.dataset.phu], L.PHUDUNG - (B.phuD?.[b.dataset.phu] || 0)); if (b.n !== n) { b.n = n; b.hidden = n < 1; b.lastChild.textContent = n > 1 ? n : ''; } });
  const h = B.hero, set = (q, v) => { const e = $(q); if (e && e.textContent !== v) e.textContent = v; };
  if (B.tuan) { set('#wz', 'Đại yêu'); set('#wt', clock(Math.max(0, L.TUANG - B.time))); set('#wk', B.tuan.name); } else set('#wz', B.thap ? `Tháp, tầng ${B.thap + B.z - 1}` : `Đợt ${B.z}, ${B.hard ? B.hd.name : B.def.name}`); set('#wt', clock(B.tuan ? Math.max(0, L.TUANG - B.time) : B.time)); if (!B.tuan) set('#wk', B.chief ? 'thủ lĩnh' : `${Math.min(B.got, B.quota)}/${B.quota} quái`); set('#hn', `${num(Math.max(0, h.hp))}/${num(h.max)}${h.sh > 0 ? ' +' + num(h.sh) : ''}`);
  const lt = $('#lt'); if (lt && lt.n !== (B.lt < 10 ? 0 : B.lt)) { const n = lt.n = B.lt < 10 ? 0 : B.lt; lt.className = n ? 'on' : ''; if (n) { lt.style.setProperty('--c', n < 50 ? '#ffe3a6' : n < 100 ? '#ffb95a' : n < 200 ? '#ff8a4a' : '#ff5a5a'); const e = lt.firstChild; e.textContent = n; if (!calm) e.animate([{ transform: 'scale(1.32)' }, { transform: 'scale(1)' }], { duration: 170, easing: 'ease-out' }); } }
  if (lt && lt.n) lt.lastChild.style.transform = `scaleX(${Math.max(0, B.ltT / 2.6)})`;
  if (!B.soul) $('#soul')?.remove();
  $('#hb').style.transform = `scaleX(${Math.max(0, h.hp / h.max)})`; $('#hb').className = (h.hp < h.max * .3 ? 'low' : '') + (B.sc?.lau ? ' tre' : ''); $('#xb').style.transform = `scaleX(${Math.min(1, B.orb / B.need)})`;
}

/* ---------- bảng nổi ---------- */
/* không cuộn: danh sách nào cao quá chỗ trống thì tự chia trang, vuốt ngang hoặc chạm chấm để lật */
const PG = {}, LISTS = '.luoi9,.do9,.bag,.clb,.nguoi9,.skins,.acol,.album,.arts,.srcs,.mates,.things,.hold,.plots,.seeds,.bon,.did';
function paged(list, room, key) {
  const a = [...list.children].filter(e => !e.matches('.tease')), top = list.getBoundingClientRect().top, R = a.map(e => { const r = e.getBoundingClientRect(); return [r.top - top + list.scrollTop, r.bottom - top + list.scrollTop]; }), P = [[]]; let y0 = R[0]?.[0] || 0;
  a.forEach((e, i) => { if (R[i][1] - y0 > room && P[P.length - 1].length && !(R[i - 1] && R[i][0] < R[i - 1][1] - 4)) { P.push([]); y0 = R[i][0]; } P[P.length - 1].push(e); }); if (P.length < 2) return;
  const bar = document.createElement('div'); bar.className = 'trang9'; list.after(bar); list.style.maxHeight = 'none'; list.style.overflow = 'visible'; list.style.minHeight = Math.min(room, Math.max(...P.map(p => R[a.indexOf(p[p.length - 1])][1] - R[a.indexOf(p[0])][0]))) + 'px'; list.style.alignContent = 'start';
  const go = n => { n = PG[key] = Math.max(0, Math.min(P.length - 1, n)); P.forEach((p, i) => p.forEach(e => { e.style.display = i === n ? '' : 'none'; })); bar.innerHTML = `<button data-l="-1" ${n ? '' : 'disabled'} aria-label="Trang trước">${ic('lui')}</button><span>${n + 1}/${P.length}</span><button class="r" data-l="1" ${n < P.length - 1 ? '' : 'disabled'} aria-label="Trang sau">${ic('lui')}</button>`; };
  go(PG[key] || 0); bar.onclick = e => { const b = e.target.closest('[data-l]'); if (b) { e.stopPropagation(); go((PG[key] || 0) + +b.dataset.l); } };
  /* vuốt ngang để lật: trình duyệt không được giành cử chỉ này, và cú chạm ngay sau vuốt (chuột có, ngón tay không) không tính là bấm vào ô */
  let x0 = null, luc = 0; list.style.touchAction = 'pan-y pinch-zoom'; list.onpointerdown = e => { x0 = e.isPrimary ? e.clientX : null; }; list.onpointercancel = () => { x0 = null; };
  list.onpointerup = e => { if (x0 !== null && Math.abs(e.clientX - x0) > 45) { luc = e.timeStamp; go((PG[key] || 0) + (e.clientX < x0 ? 1 : -1)); } x0 = null; }; list.addEventListener('click', e => { if (e.detail && luc && e.timeStamp - luc < 60) { e.stopPropagation(); e.preventDefault(); } luc = 0; }, true);
}
/* bảng cao quá: trước hết co cho vừa MỘT trang (màn rộng thì trải hai cột), chỉ danh sách thật dài mới phải lật trang */
const coBang = s => {
  const thua = () => s.scrollHeight - s.clientHeight; s.style.zoom = ''; s.classList.remove('rong9'); if ([...s.querySelectorAll('.clb')].some(e => e.scrollHeight > e.clientHeight + 2)) return false; if (thua() < 3) return true;
  const r = innerWidth >= 600, san = r ? .62 : .8; if (r) s.classList.add('rong9'); if (thua() < 3) return true;
  let z = 1; for (let i = 0; i < 6 && thua() >= 3; i++) { z *= Math.max(.8, s.clientHeight / s.scrollHeight) * .995; if (z < san) break; s.style.zoom = z; } if (thua() < 3) return true;
  s.style.zoom = ''; s.classList.remove('rong9'); return false; };
function fitSheet() {
  const s = $('#sheet'); if ($('#veil').hidden || $('#veil').matches('.cine,.mapv,.hnv') || s.querySelector('.hn9')) return; if (coBang(s)) return; const h = s.querySelector('h2')?.textContent.split(/[,:(]/)[0] || '';
  for (let i = 0; i < 3; i++) { const inner = [...s.querySelectorAll('.clb')].find(e => e.scrollHeight > e.clientHeight + 2 && !e.dataset.pg), over = s.scrollHeight - s.clientHeight; if (inner) { inner.dataset.pg = 1; paged(inner, inner.clientHeight - 6, h + 'c'); continue; } if (over < 3) return; const L9 = [...s.querySelectorAll(LISTS)].filter(e => !e.dataset.pg && e.children.length > 1).sort((a, b) => b.offsetHeight - a.offsetHeight)[0]; if (!L9) return; L9.dataset.pg = 1; paged(L9, Math.max(90, L9.offsetHeight - over - 50), h + i); }
}
function fitBox() {
  const b = $('#panel .box'); if (!b || b.scrollHeight <= b.clientHeight + 2) return; const k = [...b.children].filter(e => e.matches(LISTS) && e.children.length > 1).sort((x, y) => y.offsetHeight - x.offsetHeight)[0]; if (k) paged(k, Math.max(60, k.offsetHeight - (b.scrollHeight - b.clientHeight) - (innerHeight > 660 ? 46 : 28)), 'box' + tab + bagTab + [bfMo, bf.s, bf.w, bf.q, bf.lv]);
}
let dat9 = ''; let back = null;
// màn rộng: tranh của màn đang mở được phóng mờ ra làm nền hai bên (xem #veil::before trong tu-tien.css)
const mo9 = url => { if (innerWidth < 600) return; const e = $('#sheet .hn9'), l = e?.dataset.l; url ||= e?.matches('.ph9') ? `url(${D9('ph_' + (l))})` : e && l !== 'phu' && [e, ...e.querySelectorAll('.cst>*')].map(x => (getComputedStyle(x).backgroundImage.match(/url\("?[^")]+"?\)/g) || []).pop()).find(Boolean); $('#veil').style.setProperty('--n9', url || 'none'); };
function openSheet(html, onClose) { dat9 = ''; $('#veil').className = ''; if ($('#veil').hidden) back = document.activeElement; $('#sheet').innerHTML = html; $('#veil').hidden = false; sheetDo = onClose || null; $('#sheet').scrollTop = 0; pics($('#sheet')); fitSheet(); mo9(); $('#sheet').focus({ preventScroll: true }); }
function closeSheet() { $('#veil').hidden = true; sheetDo = null; if (back?.isConnected) back.focus({ preventScroll: true }); }
let sc = null;
function story(key, then) {
  let lines = T.scenes[key], off = 0; if (lines && st.hero && T.nu[key]) { lines = [['', T.nu[key]], ...lines]; off = 1; } // chơi Nam Cung Uyển thì có một câu dẫn riêng
  if (!lines) return then();
  if (!st.seen.includes(key)) { st.seen.push(key); save(); }
  sc = { key, lines, off, i: 0, then }; V.loi.warm(key); const n = +key[0] - 1, pic = window.Truyen.pic?.[key];
  openSheet(`<div class="phim" data-a="next"><canvas class="nen"></canvas><canvas class="ai" hidden></canvas><button class="qua" data-a="skip">Bỏ qua</button><div class="noi" aria-live="polite"><h2></h2><p></p><i></i></div></div>`, 'hold'); $('#veil').className = 'cine';
  const ve = im => { const cv = $('.phim .nen'); if (!cv || sc?.key !== key) return; const W = cv.width = 900, H = cv.height = 1600, k = Math.max(W / im.width, H / im.height); cv.getContext('2d').drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); cv.classList.add('on'); };
  if (pic) V.when(pic, ve); else { const im = new Image(); im.onload = () => ve(im); im.src = `${D9('m_' + (L.MAPS[n].id))}`; } mo9(`url(${D9(pic || 'm_' + L.MAPS[n].id)})`); talk(); // chưa có tranh riêng thì nền là tranh vùng đất của cảnh đó
}
function talk() {
  const [w, t] = sc.lines[sc.i], box = $('.phim'), i = { han: 0, uyen: 1 }[w], ai = box.querySelector('.ai'), lo = box.querySelector('.noi'); sc.i < sc.off ? V.loi.stop() : V.loi.tell(sc.key, sc.i - sc.off);
  lo.className = 'noi ' + (w ? '' : 'nar'); lo.querySelector('h2').textContent = w ? say2(T.who[w][0]) : ''; lo.querySelector('p').textContent = say2(t); lo.querySelector('i').hidden = sc.i > sc.lines.length - 2; void lo.offsetWidth; lo.classList.add('ra');
  if (i === undefined || window.Truyen.pic?.[sc.key]) ai.classList.remove('on'); else { ai.hidden = false; V.lead.full(ai, i); requestAnimationFrame(() => ai.classList.add('on')); }
}
function endTalk() { if (!sc) return; const f = sc.then; sc = null; V.loi.stop(); closeSheet(); f(); }
function itemSheet(it) {
  const on = st.eq.includes(it), n = L.mates(st, it).length, old = st.eq[it.s], a = L.heroStats(st), b = on ? a : L.heroStats({ ...st, eq: st.eq.map((x, i) => i === it.s ? it : x) }), ch = on ? [] : moved(a, b), g = on ? 0 : L.gain(st, it);
  const big = (x, t) => `<div class="cmpi"><div class="it q${x.r}${x.tu ? ' tu8' : ''}" style="--c:${V.RC[x.r]}">${pic(x)}<small>${x.lv}</small></div><small>${t}</small></div>`;
  openSheet(`<div class="cmp2">${old && !on ? big(old, 'Đang mặc') + `<em class="${g > 0 ? 'up' : g < 0 ? 'down' : ''}">${g > 0 ? '▲' : g < 0 ? '▼' : '='}</em>` : ''}${big(it, on ? 'Đang mặc' : 'Món này')}</div><h2 class="mid" style="color:${V.RC[it.r]}">${nm(it)}</h2><p class="sub mid">${loaiT(it)}${it.tu ? ' · dấu Đại yêu' : ''}${it.sa ? ` · ${it.sa}★` : ''}${it.s ? '' : ' · ' + L.WEAPS[it.w].name}</p>
  ${on ? `<ul class="stat">${statText(it, st.cu[it.s])}</ul>` : `<p class="mid pwr"><b class="${g >= 0 ? 'up' : 'down'}">${g > 0 ? '+' : ''}${lc(g)}</b> lực chiến</p><ul class="chg">${ch.map(([k, t]) => `<li class="${b[k] > a[k] ? 'up' : 'down'}">${b[k] > a[k] ? '▲' : '▼'} ${t} <b>${val(k, Math.abs(b[k] - a[k]))}</b></li>`).join('') || '<li>Chỉ số ngang nhau</li>'}</ul>${it.af.length ? `<p class="sub mid dp9">${L.dongPhu(it, st.cu[it.s]).map(([k, v]) => `${L.AFFIX[k].name} +${dec(v)}%`).join(' · ')}</p>` : ''}`}${it.b ? setBox(it.b) : ''}
  ${!on && it.r === 1 && !it.x && !it.tu && !L.ghepOk(st, 1) ? '<p class="sub mid">Tới Kết Đan mới ghép được món này</p>' : ''}<div class="pair ba9" style="margin-top:12px">${on ? `<button class="big" data-a="cuong:${it.s}">Cường hóa</button><button class="big alt" data-a="off:${it.s}">Gỡ</button>` : L.fits(st, it) ? `<button class="big" data-a="wear:${it.id}">Mặc</button>` : `<button class="big alt" data-a="path">Khác hệ, đổi hệ</button>`}${on || it.r > 1 || it.x || it.tu ? '' : !L.ghepOk(st, it.r) ? '' : `<button class="big alt" data-a="merge:${it.id}" ${n < 3 ? 'disabled' : ''}>Ghép ${Math.min(n, 3)}/3</button>`}${on ? '' : `<button class="big alt nguy" data-a="sell1:${it.id}">Bán ${num(L.price(it))} ${mx(0)}</button>`}<button class="big alt" data-a="close">Đóng</button></div>`);
}
/* chọn map trước khi vào trận: bên dưới là những gì rớt ở map đang chọn */
let mapSel = -1, hardSel = 0;
let mapT = 0, mapP = [], mapDi = -1, mapW = 0; // mapP: bảng của từng map dựng sẵn; mapDi: map đang tự cuộn tới (chạm), -1 là tay đang vuốt; mapW: bề ngang một ảnh
addEventListener('resize', () => { mapW = 0; const s = $('#sheet'); if (!$('#veil').hidden && !s.querySelector('.trang9')) fitSheet(); });
const CANH = 'tn hs lt ml tm dt cn tc'.split(' '); // vùng đất đã có tranh thật (ve/that/canh.py ghi)
function mapSheet() { // cả màn là tranh vùng đất, vuốt ngang để đổi
  if (mapSel < 0) mapSel = lastMap(); V.loi.hush(); $('#gain').classList.remove('go1');
  openSheet(`<div class="bd9"><div class="maps" aria-label="Vuốt ngang để đổi map">${L.MAPS.map((g, j) => { const o = L.mapOpen(st, j); return `<button data-a="map:${j}" class="${o ? '' : 'shut'}" aria-label="${g.name}${o ? '' : ', đang khóa'}" data-b="${CANH.includes(g.id) ? 'm_' + g.id : 'bg' + g.bg}"></button>`; }).join('')}</div><button class="hnl" data-a="close" aria-label="Quay lại">${ic('lui')}</button><div class="chan9"><div class="cham9">${L.MAPS.map(() => '<i></i>').join('')}</div><div id="mi"></div></div></div>`);
  $('#veil').classList.add('mapv', 'hnv'); const e = $('#sheet .maps'); e.scrollLeft = e.children[mapSel].offsetLeft - (e.clientWidth - e.children[mapSel].offsetWidth) / 2;
  mapXa = 0; setTimeout(() => { if (e.isConnected) { mapXa = 1; mapAnh(); } }, 2500); mapP = []; mapDi = -1; mapW = 0; e.addEventListener('pointerdown', () => { mapDi = -1; }, { passive: true }); e.addEventListener('touchstart', () => { mapDi = -1; }, { passive: true });
  e.addEventListener('scroll', () => { // ảnh qua nửa màn là đổi chữ ngay trong khung đó, không đợi cuộn dừng
    const k = Math.max(0, Math.min(L.MAPS.length - 1, Math.round(e.scrollLeft / (mapW ||= e.clientWidth || 1)))); mapT = performance.now();
    if (mapDi >= 0) { if (k === mapDi) mapDi = -1; return; } if (k !== mapSel) { mapSel = k; mapInfo(); }
  }, { passive: true }); e.addEventListener('scrollend', () => { mapDi = -1; }, { passive: true }); mapInfo();
}
/* tranh và bảng của map đang xem và hai map bên cạnh tải trước, các map xa đợi 2,5 giây: bấm vào trận ngay thì mạng không bận tải chúng */
let mapXa = 0; const ganMap = j => mapXa || Math.abs(j - mapSel) < 2, mapAnh = () => $('#sheet .maps').querySelectorAll('button[data-b]').forEach(b => { if (ganMap(+b.dataset.a.slice(4))) { b.style.setProperty('--b', `url(${D9(b.dataset.b)})`); b.removeAttribute('data-b'); } });
function mapInfo() {
  const i = mapSel, e = $('#mi'); if (!e) return; mapAnh(); mo9(`url(${D9(CANH.includes(L.MAPS[i].id) ? 'm_' + L.MAPS[i].id : 'bg' + L.MAPS[i].bg)})`); $('#sheet .maps').querySelectorAll('button').forEach((b, j) => { b.classList.toggle('on', j === i); b.setAttribute('aria-pressed', j === i); }); document.querySelectorAll('.cham9 i').forEach((b, j) => { b.className = j === i ? 'on' : L.mapOpen(st, j) ? '' : 'k'; });
  e.replaceChildren(mapP[i] ||= mapBang(i)); const h = e.firstChild.h ||= e.firstChild.offsetHeight; if (h > (e.h || 0)) e.style.minHeight = (e.h = h) + 'px'; // giữ chiều cao để tên map và nút không nhảy
  if (!e.cho) { e.cho = 1; const sap = () => { if (!e.isConnected) return; const n = L.MAPS.map((_, j) => j).filter(j => !mapP[j] && ganMap(j)).sort((a, b) => Math.abs(a - mapSel) - Math.abs(b - mapSel))[0]; if (n === undefined) { if (mapXa) e.cho = 0; else setTimeout(sap, 300); return; } if (performance.now() - mapT > 160) mapP[n] = mapBang(n); setTimeout(sap, 70); }; setTimeout(sap, 120); } // dựng sẵn bảng các map kế bên lúc tay không vuốt
}
function mapBang(i) {
  const G = L.MAPS[i], op = L.mapOpen(st, i), e = document.createElement('div'), hs = L.hardOpen(st, i, hardSel) ? hardSel : 0; e.className = 'mi9';
  const dau = `<h2>${G.name}</h2>`;
  if (!op) { e.innerHTML = `${dau}<p class="hns">${LOCK} Chưa đủ trình, cày đi nhé.<br>Mở khi tới ${L.lvName(G.lv)}.</p><button class="go off" data-a="map:${i}">Vào map</button>`; return e; }
  const R = L.rarityAt(G.tier), sk = Object.keys(L.SKINFROM).filter(k => L.SKINFROM[k].map === G.id), rc = st.rec[G.id], tip = t => `data-a="tip:${t}" aria-label="${t}"`;
  e.innerHTML = `${dau}<p class="say9">${[rc?.k ? 'Xa nhất đợt ' + rc.k : 'Chưa từng đặt chân', tday().map === G.id ? `<b>hôm nay đồ rớt x${dec(L.DAYDROP)}</b>` : ''].filter(Boolean).join(', ')}</p><div class="tiers hard">${L.HARD.map((x, d) => { const o = L.hardOpen(st, i, d); return `<button data-a="hard:${d}" class="${d === hs ? 'on' : ''} ${o ? '' : 'shut'}" aria-pressed="${d === hs}">${x.name}${o ? '' : LOCK}</button>`; }).join('')}</div>
  <p class="sub mid">${hs ? `Quái x${dec(L.HARD[hs].H)}, đồ rớt x${dec(L.HARD[hs].drop)}` : `Trang bị bậc ${G.gear[0]}-${G.gear[1]}`} · ${L.RARITY.map((q, j) => j && R[j] ? `<i style="color:${V.RC[j]}">◆ ${R[j]}%</i>` : '').join(' ')}</p>
  <div class="drops"><button ${tip('Trùm ' + L.FOES[G.boss].name + (rc?.b ? `, đã hạ ${rc.b} lần` : ''))}><canvas data-f="${G.boss}"></canvas></button>${[0, 1, 2].map(s => `<button ${tip(`Bộ ${L.SETS[G.id].name}, đang mặc ${L.setCount(st.eq)[G.id] || 0} trên 5`)} style="--c:${L.SETS[G.id].c}">${pcOf(G.id, s)}</button>`).join('')}${G.books.map(k => `<button ${tip(`Công pháp ${L.ARTBOOK[k].name}, ${st.book[k] ? 'tầng ' + st.book[k].lv : 'chưa có'}`)} class="${st.book[k] ? '' : 'new'}">${sachI(k)}</button>`).join('')}${sk.map(k => `<button ${tip(`Trang phục ${L.SKINS[k]}, ${st.skins.includes(k) ? 'đã có' : L.FOES[L.SKINFROM[k].foe].name + ' rớt, rất hiếm'}`)} class="${st.skins.includes(k) ? '' : 'dark'}"><canvas data-s="${k}"></canvas></button>`).join('')}</div>
  <div class="vao9"><button class="go" data-a="enter">Vào map</button><button class="rot9" data-a="rot">Tỉ lệ rớt</button></div>`; pics(e); return e;
}
/* bản lưu cũ (ks = 0): cảnh ở những đợt đã qua mà chưa ghi là đã xem thì ghi một lần, chơi lại map không chiếu nữa, vẫn đọc lại được trong Cốt truyện */
const daXem = () => { if (st.ks) return; st.ks = 1; for (const M of L.MAPS) { const k = st.rec[M.id]?.k || 0; if (k) for (const [z, a] of Object.entries(T.at[M.id] || {})) if (+z <= k + 1) for (const x of a) { const c = T.cua(x, st.hero); if (!st.seen.includes(c)) st.seen.push(c); } } };
const tales = (m, z) => (T.at[L.MAPS[m].id][z] || []).map(k => T.cua(k, st.hero)).filter(k => !st.seen.includes(k));
function tell(ks, then) { ks.length ? story(ks[0], () => tell(ks.slice(1), then)) : then(); }
function start(map = 0) {
  tday();
  tell(tales(map, 1), () => enter(map));
}
let lastZ = 1;
function milestone() { // qua đợt lần đầu thì kể tiếp truyện, rồi mới chọn kĩ năng
  const up = B.z > lastZ, ks = up && !B.thap && !B.tuan ? tales(B.map, B.z) : []; lastZ = B.z; tell(ks, () => pickSheet(up));
}
// mỗi kĩ năng: ô hình, hệ, con số ngắn. Nghĩa đầy đủ để ở aria-label.
const CARD = { cong: [0, 'kim', '+18%'], toc: [1, 'kim', '+15%'], tam: [2, 'hoa', '+15%'], chay: [3, 'phong', '+10%'], hut: [4, 'phong', '+60%'], mau: [5, 'moc', '+10%'], hoa: [6, 'hoa', '+1'], bang: [7, 'bang', ''], kiem: [8, 'kim', '+1'], set: [9, 'loi', '+1'], chieu: [10, 'loi', '-12%'] };
const CEVO = { kiem: 11, set: 12, hoa: 13, bang: 14 }, HE = { kim: ['Kim', '#f0c24a', '#8a5a12'], hoa: ['Hỏa', '#ff8a4a', '#8a2416'], loi: ['Lôi', '#b496ff', '#44308f'], bang: ['Băng', '#7fdcff', '#1d5a8c'], moc: ['Mộc', '#86dc7a', '#22663a'], phong: ['Phong', '#7fe6cc', '#1c6a66'] };
const cpic = (n, s = '') => `<i class="cp ${s}" style="--x:${n % 4};--y:${n >> 2}"></i>`;
let lop9 = null, sau9 = null; // đang chọn chiêu hay mua đồ mà bấm tạm dừng: nhớ lại để 'Đánh tiếp' mở đúng bảng cũ, ba chiêu không đổi
const tiep9 = () => { const f = sau9; sau9 = null; closeSheet(); if (B && !B.over) f?.(); };
/* đè giữ một chiêu lúc đang chọn thì hiện chi tiết phía trên, nhả tay là tắt và không tính là chọn; chạm nhanh vẫn là chọn */
const phan9 = v => `${Math.round(v * 100)}%`;
function ctChieu(k) {
  const o = (n, c, a) => `<b style="color:${c}">${n}</b>${a.filter(Boolean).map(x => `<span>${x}</span>`).join('')}`;
  if (k[0] === '*') { const x = B.K.skills[+k[1]], cd = x.cd * (1 - Math.min(40, B.s.cdr) / 100) * .88 ** B.b('chieu');
    return o(x.name, '#7fe8c8', [x.note + '.', [x.mul && `Sát thương ${phan9(x.mul * B.sp)} công`, x.brk && `trúng kẻ đang gồng ${phan9(x.brk * B.sp)}`].filter(Boolean).join(', '), [x.heal && `Hồi ${phan9(x.heal)} máu`, x.stun && `Choáng ${dec(x.stun)} giây`].filter(Boolean).join(', '), `Dùng lại sau ${dec(Math.round(cd * 10) / 10)} giây`]); }
  const ev = k[0] === '+', id = ev ? k.slice(1) : k, h = HE[CARD[id][1]], n = B.b(id), e = L.EVO[id];
  if (ev) return o(e.name, '#ffd98a', [e.note + '.', `Hợp từ ${L.BOONS[id].name} và ${L.BOONS[e.with].name}`]);
  const goc = e ? id : Object.keys(L.EVO).find(x => L.EVO[x].with === id), g = goc && L.EVO[goc];
  return o(L.BOONS[id].name, h[1], [L.BOONS[id].note + (CARD[id][2] ? ' mỗi cấp.' : '.'), `Hệ ${h[0]}, cấp ${n} lên ${n + 1}, tối đa ${L.BMAX}`, g && !B.evo[goc] && `${L.BOONS[goc].name} cấp 4 (đang ${B.b(goc)}) và ${L.BOONS[g.with].name} cấp 2 (đang ${B.b(g.with)}) hợp thành <em>${g.name}</em>: ${g.note[0].toLowerCase() + g.note.slice(1)}`]);
}
let giu9 = 0, giuT = 0;
{ const S = $('#sheet'), tat = () => { clearTimeout(giuT); const e = S.querySelector('.ct9'); if (e && !e.hidden) { e.hidden = true; S.querySelector('.giu')?.classList.remove('giu'); } };
  S.addEventListener('pointerdown', e => { tat(); giu9 = 0; const b = e.target.closest('.rut button'); if (!b || e.button) return; const x0 = e.clientX, y0 = e.clientY;
    giuT = setTimeout(() => { const c = S.querySelector('.ct9'); if (!b.isConnected || !c) return; giu9 = 1; c.innerHTML = ctChieu(b.dataset.a.slice(5)); c.hidden = false; b.classList.add('giu'); }, 320);
    b.onpointermove = v => { if (!giu9 && Math.hypot(v.clientX - x0, v.clientY - y0) > 14) clearTimeout(giuT); }; });
  for (const t of ['pointerup', 'pointercancel', 'blur']) addEventListener(t, tat);
  S.addEventListener('click', e => { if (giu9 && e.detail) { giu9 = 0; e.stopPropagation(); e.preventDefault(); } }, true);
  S.addEventListener('contextmenu', e => { if (e.target.closest('.rut')) e.preventDefault(); }); }
function pickSheet(gift, lai) {
  if (!lai && Math.random() < .33) say1('len_cap');
  if (!lai) V.am.play('lencap', .5);
  openSheet(`<h2>${gift ? 'Thủ lĩnh tặng' : 'Lên cấp'}</h2><div class="ct9" role="status" hidden></div><div class="rut">${B.choice.map(k => {
    if (k[0] === '*') { const i = +k[1], x = B.K.skills[i]; return `<button class="chi" style="--a:#7fe8c8" data-a="take:${k}" aria-label="Chiêu mới ${x.name}: ${x.note}. Hồi ${dec(x.cd)} giây"><span class="h9"><span class="cs">${cIc(i)}</span></span><b>${x.name}</b><strong>Chiêu mới</strong></button>`; }
    const ev = k[0] === '+', id = ev ? k.slice(1) : k, X = CARD[id], h = HE[X[1]], n = B.b(id), e = L.EVO[id], nm = ev ? e.name : L.BOONS[id].name;
    const w = ev ? '' : e ? e.with : Object.keys(L.EVO).find(x => L.EVO[x].with === id) || '';
    return `<button class="${ev ? 'evo' : ''}" style="--a:${h[1]}" data-a="take:${k}" aria-label="${nm}, hệ ${h[0]}. ${ev ? e.note : `${L.BOONS[id].note}. Cấp ${n + 1}`}${w ? '. Hợp với ' + L.BOONS[w].name : ''}"><span class="h9">${cpic(ev ? CEVO[id] : X[0])}${!ev && w && B.b(w) ? cpic(CARD[w][0], 's') : ''}</span><b>${nm}</b>${ev ? '<strong>Hợp thể</strong>' : `<strong>${X[2] || L.BOONS[id].name && '+1'}</strong><span class="pip">${Array.from({ length: L.BMAX }, (_, i) => `<i class="${i < n ? 'f' : i === n ? 'n' : ''}"></i>`).join('')}</span>`}</button>`; }).join('')}</div>`, 'hold');
  $('#veil').classList.add('pickv', 'rutv'); lop9 = () => pickSheet(gift, 1);
}
/* thương nhân lạ gặp giữa trận */
function shopSheet() {
  const id = L.MAPS[B.map].id, X = { bo: ['Một món ' + L.SETS[id].name, pcOf(id, 0)], khi: ['Tụ Linh Đan', '<i class="pill" style="--c:#5fc9a4"></i>'], lenh: ['Chiêu Hiền Lệnh', mx(3)], dew: ['3 giọt lục dịch', vu(15)], seed: L.PLANT[id] ? [L.PLANT[id].seed, vu(seedI(id))] : [] };
  openSheet(`<h2>Thương nhân lạ</h2><p class="sub">"Gặp nhau là duyên. Xem hàng đi, ta không đứng đây lâu đâu." Bạn có ${num(st.stone)} linh thạch.</p><div class="picks shop">${B.meet.shop.map((x, i) => `<button data-a="buy:${i}" ${x.sold || st.stone < x.c || x.k === 'dew' && st.dew >= L.DEWMAX ? 'disabled' : ''}>${X[x.k][1]}<b>${X[x.k][0]}</b><em>${x.sold ? 'Đã mua' : x.k === 'dew' && st.dew >= L.DEWMAX ? 'Bình đã đầy' : num(x.c) + ' thạch'}</em></button>`).join('')}</div><button class="big alt" style="margin-top:12px" data-a="bye">Đi tiếp</button>`, 'hold'); $('#veil').classList.add('pickv'); lop9 = shopSheet;
}
/* bảng chỉ số trong trận: giá trị đang có, phần tăng nhờ kĩ năng nhặt trong lượt */
function runStats() {
  const s = B.s, b = k => B.b(k), pc = v => dec(Math.round(v * 10) / 10) + '%', R = B.w < 0 ? 29 : L.WEAPS[B.w].R / 10, cd = (1 - Math.min(40, s.cdr) / 100), sp = (1 + s.spd / 100) / (B.w < 0 ? .72 : L.WEAPS[B.w].cd), mv = 100 + s.mv, mg = 100 + s.mag, atk = 1 + .18 * b('cong');
  return [['Công', num(s.atk * atk), b('cong') && num(s.atk * (atk - 1))], ['Tầm đánh', dec(Math.round(R * B.area * 10) / 10) + 'm', b('tam') && dec(Math.round(R * (B.area - 1) * 10) / 10) + 'm'], ['Tốc đánh', dec(sp * (1 + .15 * b('toc'))) + '/s', b('toc') && dec(sp * .15 * b('toc'))], ['Chí mạng', dec(s.crit) + '%'],
    ['Tầm chiêu', pc(100 * B.area), b('tam') && pc(100 * (B.area - 1))], ['Giảm hồi', pc(100 - 100 * cd * .88 ** b('chieu')), b('chieu') && pc(100 * cd * (1 - .88 ** b('chieu')))],
    ['Máu', num(B.hero.max), B.hero.max > s.hp && num(B.hero.max - s.hp)], ['Thủ', num(s.def)], ['Hút máu', pc(s.ls)], ['Tốc chạy', pc(mv * (1 + .1 * b('chay'))), b('chay') && pc(mv * .1 * b('chay'))], ['Tầm hút', pc(mg * (1 + .6 * b('hut'))), b('hut') && pc(mg * .6 * b('hut'))]].filter(x => x[2] || !['0%', '100%'].includes(x[1])); // dòng chưa có gì thì ẩn cho gọn
}
function drawStats() {
  const e = $('#rs'); if (!e || !B) return;
  e.innerHTML = `<button data-a="rs" aria-expanded="${!!ui.rs}">Chỉ số<i class="${ui.rs ? 'on' : ''}"></i></button>` + (ui.rs ? `<ul>${runStats().map(([n, v, p]) => `<li>${n}<b>${v}</b>${p ? `<em>+${p}</em>` : ''}</li>`).join('')}</ul>` : '');
}
function finish() { V.canh.clear(); const b = B; b.finish(); B = null; V.fx.don(); tab = b.thap || b.tuan ? 'tr' : 'ai'; save(); draw(); b.over === 'lose' && setTimeout(() => say1('thua', 1), 200); result(b); }
let resB = null, resIn = 0;
// ai gánh trận này: năm nguồn sát thương lớn nhất, vòng sáng quanh hình là phần đóng góp
function congLao(b) {
  const G = {}, add = (k, v) => { G[k] = (G[k] || 0) + v; }, NO = { doc: ['Thiêu, độc', 6, '#9ad06a'], no: ['Nổ, phản đòn', 6, '#ff9a5c'], phu: ['Kỳ trùng', 2, '#e8c86a'] };
  for (const [k, v] of Object.entries(b.dmg)) add(k === 'dai' || k === 'gio' ? 'danh' : k, v);
  const T0 = Object.values(G).reduce((a, x) => a + x, 0); if (!T0) return '';
  const hinh = k => {
    if (k[0] === 'm' && k !== 'moc') { const m = b.mates.find(x => x.i === +k[1]); if (!m) return null; return m.pet ? [`<canvas data-pet="${m.pet.k},${m.pet.mut ? 1 : 0}"></canvas>`, L.petName(m.pet), petC(m.pet)] : [`<canvas data-p="${m.c.look}"></canvas>`, m.c.name, QC[m.c.roots.length - 1]]; }
    if (/^s\d$/.test(k)) { const x = b.K.skills[+k[1]]; return [`<span class="cs">${cIc(+k[1])}</span>`, x.name, '#7fe8c8']; }
    if (k.startsWith('bao_')) { const x = k.slice(4); return [baoI(x), L.BAO[x].name, BAOC[x]]; }
    if (k === 'danh') return [st.eq[0] ? `<span class="vk9">${pic(st.eq[0])}</span>` : `<span class="cs">${ic('don')}</span>`, 'Đánh thường', '#ffe3a6'];
    if (CARD[k]) return [cpic(b.evo[k] ? CEVO[k] : CARD[k][0]), b.evo[k] ? L.EVO[k].name : L.BOONS[k].name, HE[CARD[k][1]][1]];
    return NO[k] && [cpic(NO[k][1]), NO[k][0], NO[k][2]];
  };
  return `<div class="cl9" aria-label="Sát thương trong trận">${Object.entries(G).sort((x, y) => y[1] - x[1]).map(([k, v]) => [hinh(k), v]).filter(x => x[0]).slice(0, 5).map(([[i, n, c], v]) => `<div style="--c:${c};--p:${Math.round(v / T0 * 360)}deg"><i>${i}</i><b>${Math.max(1, Math.round(v / T0 * 100))}%</b><small>${n}</small></div>`).join('')}</div>`;
}
const rac = () => resB ? resB.loot.map(x => st.bag.find(y => y.id === x.id)).filter(x => x && !x.r && !x.b && !x.x && !L.better(st, x)) : [];
const done9 = () => { if (resB && resIn) { resIn = 0; draw(); return result(resB); } closeSheet(); draw(); };
/* thua: con gì hạ mình, và một việc nâng được ngay */
function thuaVi(b) {
  const k = b.by?.k, n = todo()[0]; return `<p class="vi13">${k ? `<canvas data-f="${k}"></canvas><span>Bị <b>${L.FOES[k].name}</b> hạ</span>` : '<span>Kiệt sức giữa vòng vây</span>'}${n ? `<button data-a="nang">${ic('len')}${n.name}</button>` : ''}</p>`;
}
const mauY = b => b.over === 'win' ? 0 : b.chief ? Math.max(1, Math.round(b.chief.hp / b.chief.max * 100)) : 100;
function result(b) { // những gì nhặt được trong lượt; chạm món nào thì xem, mặc hoặc bán ngay món đó
  resB = b; resIn = 0;
  const m = b.sum, cell = (img, n, name) => ocV(`<div class="oo">${hh(img)}${n > 1 ? `<em>${num(n)}</em>` : ''}</div>`, name), group = a => Object.entries(a.reduce((o, k) => (o[k] = (o[k] || 0) + 1, o), {})), P = p => Object.keys(m.pills).filter(x => x.startsWith(p)).reduce((n, x) => n + m.pills[x], 0);
  const gear = b.loot.map(x => find(x.id)).filter(Boolean).sort((p, q) => q.r - p.r || !!q.b - !!p.b || q.lv - p.lv), ra = rac(), p9 = L.heroStats(st).power;
  const mat = [['Linh thạch', m.stone, mx(0)], ['Linh thảo', m.herb, mx(1)], ['Linh nhục', m.meat, mx(2)], ['Chiêu Hiền Lệnh', m.lenh, mx(3)], ['Trứng', P('egg'), mx(4)], ['Tụ Linh Đan', P('khi'), '<i class="pill" style="--c:#5fc9a4"></i>'], ['Phá Cảnh Đan', P('dot'), '<i class="pill" style="--c:#ff8a5c"></i>'], ['Lục dịch', m.dew, vu(15)], ['Canh Tinh', m.ct, ctI], ['Huyền Thiết', m.thiet, thI], ...NLK.map(k => [L.NL[k].name, m.nl?.[k], nlI(k)]), ...Object.entries(m.phu || {}).map(([k, n]) => [L.PHU[k].name, n, `<i class="mx pv9">${phuI(k)}</i>`]), ...Object.entries(m.manh || {}).map(([k, n]) => ['Mảnh ' + L.BAO[k].name, n, baoI(k)]), ...(m.kl || []).map((n, i) => [L.KIEP[i], n, kl9(i)]), ...Object.entries(m.seed).map(([k, n]) => [L.PLANT[k].seed, n, vu(seedI(k))]), ...Object.entries(m.mat).map(([k, n]) => [L.PLANT[k].mat, n, vu(matI(k))])].filter(x => x[1]).map(x => cell(x[2], x[1], x[0]));
  const rare = [...m.skin.map(k => cell(`<canvas data-s="${k}"></canvas>`, 1, L.SKINS[k])), ...group(m.book).map(([k, n]) => cell(sachI(k), n, L.ARTBOOK[k].name))];
  openSheet(`<h2 class="mid">${b.tuan ? b.over === 'win' ? `Đã hạ ${L.FOES[L.MAPS[b.tuan.map].boss].name}` : b.het ? 'Hết ba phút' : 'Đại yêu' : b.thap ? b.over === 'win' ? `Đã qua tầng ${st.thap}` : `Dừng ở tầng ${b.thap + b.z - 1}` : b.def.name}</h2>${b.over === 'lose' && !b.het ? thuaVi(b) : ''}<p class="nghi9">${b.tuan ? `<span><b>${mauY(b)}%</b>máu trùm còn</span>` : `<span><b>${b.thap ? b.z - (b.over === 'win' ? 0 : 1) : b.z}</b>${b.thap ? 'tầng' : 'đợt'}</span>`}<span><b>${clock(b.time)}</b>thời gian</span><span><b>${num(b.kills)}</b>quái</span>${b.ltM > 9 ? `<span><b>${b.ltM}</b>liên trảm</span>` : ''}</p>${congLao(b)}${rare.length + mat.length ? `<div class="luoi9 ket9">${rare.join('')}${mat.join('')}</div>` : ''}${gear.length ? `<div class="bag do9">${gear.map(x => tile(x, L.better(st, x, p9), 1)).join('')}</div>` : ''}${rare.length || mat.length || gear.length ? '' : `<p class="mid">${b.tuan ? b.over === 'win' ? 'Thưởng tuần này đã nhận rồi.' : 'Chưa hạ được, đánh lại tùy ý.' : 'Lượt này chưa nhặt được gì.'}</p>`}${m.han ? '<p class="mid duyen0">Cơ duyên hôm nay đã đủ, trang bị vẫn rơi</p>' : ''}${ra.length ? `<button class="roi9 nguy" data-a="banrac">Bán ${ra.length} món thường, được ${num(Math.min(L.hanCon(st, 'stone'), ra.reduce((n, x) => n + L.price(x), 0)))} ${mx(0)}</button>` : ''}<button class="big" style="margin-top:8px" data-a="close">Về sảnh</button>`);
}
let doneMsg = '';
/* ---------- thấy rõ mình mạnh lên ---------- */
const ST = ['atk', 'hp', 'def', 'crit', 'cm', 'spd', 'cdr', 'ls', 'mv', 'bs', 'dh', 'mag'].map(k => [k, SN[k]]);
const val = (k, v) => PCT.includes(k) ? dec(v) + '%' : num(v), moved = (a, b) => ST.filter(([k]) => Math.abs(b[k] - a[k]) > .04);
const snap = () => ({ s: L.heroStats(st), hero: st.hero, lv: st.lv, xp: Math.min(1, st.xp / L.xpNeed(st.lv)), the: st.the, than: st.than, comp: Object.fromEntries(st.comp.map(c => [c.id, c.lv])), pets: Object.fromEntries(st.pets.map(p => [p.id, p.lv])), book: Object.fromEntries(Object.entries(st.book).map(([k, b]) => [k, b.lv])), eq: st.eq.map(x => x?.id), stone: st.stone, meat: st.meat, nl: { ...st.nl }, thiet: st.thiet, ct: st.ct, sao: st.comp.reduce((n, c) => n + L.sao(c), 0), cu: tong9(st.cu), ky: tong9(st.ky), bao: Object.values(st.bao).reduce((n, b) => n + b[0], 0) });
let prevS = null, tick0 = 0;
function gained(note) { // so với lần vẽ trước, mọi cách mạnh lên đều báo như nhau
  const n = snap(), a = prevS; prevS = n;
  if (!a || a.hero !== n.hero) return;
  const d = n.s.power - a.s.power; if (d <= 0 && !note) return;
  const e = $('#gain'); e.innerHTML = `<b>${d > 0 ? `+${lc(d)} lực chiến` : note}</b>` + (d > 0 ? `<span>${moved(a.s, n.s).filter(([k]) => n.s[k] > a.s[k]).slice(0, 4).map(([k, t]) => `${t} +${val(k, n.s[k] - a.s[k])}`).join('</span><span>')}</span>` : '');
  e.classList.remove('go1'); void e.offsetWidth; e.classList.add('go1'); if (d > 0) countUp($('#who .pw b'), a.s.power, n.s.power);
}
function countUp(e, a, b) { // số chạy từ cũ lên mới
  if (!e || calm) return; const t0 = performance.now(), id = ++tick0; e.parentNode.classList.add('rise');
  (function f(t) { if (id !== tick0 || !e.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / 800)); e.textContent = lc(a + (b - a) * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); })(t0);
}
function did(a, n) { // những gì đã nâng giữa hai lần chụp
  const r = [], up = (t, x, y) => y > x && r.push([t, `${x} → ${y}`]);
  if (n.lv > a.lv) r.push(['Cảnh giới', L.lvName(n.lv)]); else if (n.xp > a.xp) r.push(['Dược lực', `${Math.floor(a.xp * 100)}% → ${Math.floor(n.xp * 100)}%`]);
  const w = n.eq.filter((x, i) => x && x !== a.eq[i]).length; if (w) r.push(['Trang bị', `mặc ${w} món tốt hơn`]);
  up('Luyện thể', a.the, n.the); up('Thần thức', a.than, n.than);
  const nhom = (ten, don, L0) => { const g = L0.filter(x => x[2] > x[1]); if (g.length < 3) g.forEach(x => up(...x)); else r.push([`${g.length} ${ten}`, `+${g.reduce((t, x) => t + x[2] - x[1], 0)} ${don}`]); }; // từ ba thứ trở lên thì gộp một dòng
  nhom('công pháp', 'tầng', Object.keys(n.book).map(k => [L.ARTBOOK[k].name, a.book[k] || 0, n.book[k]]));
  nhom('đồng hành', 'cấp', st.comp.map(c => [c.name, a.comp[c.id] || 0, n.comp[c.id]])); nhom('linh thú', 'cấp', st.pets.map(p => [L.petName(p), a.pets[p.id] || 0, n.pets[p.id]]));
  for (const [k, t, d] of [['sao', 'Đồng hành', 'sao'], ['cu', 'Cường hóa', 'cấp'], ['bao', 'Chí bảo', 'bậc'], ['ky', 'Trận kỳ', 'bậc']]) if (n[k] > a[k]) r.push([t, `+${n[k] - a[k]} ${d}`]);
  return r;
}
function riseSheet(title, a, sub = '') {
  $('#gain').classList.remove('go1');
  const n = snap(), w = did(a, n), g = moved(a.s, n.s), use = [['stone', a.stone - n.stone], ['meat', a.meat - n.meat], ['thiet', a.thiet - n.thiet], ['ct', a.ct - n.ct], ...Object.keys(n.nl).map(k => [k, a.nl[k] - n.nl[k]])].filter(x => x[1] > 0), dong = Math.ceil(g.length / 2) * 2 + Math.ceil(w.length / 2); prevS = n;
  openSheet(`<div class="risen ${dong > 7 ? 'nho9' : ''}"><i></i><canvas data-lf></canvas></div><h2 class="mid">${title}</h2><p class="mid pwr">Lực chiến <span>${lc(a.s.power)}</span> → <b>${lc(n.s.power)}</b></p>${sub ? `<p class="mid">${sub}</p>` : ''}
  ${g.length ? `<div class="kq9">${g.map(([k, t]) => `<div><b>${t}</b><em class="${n.s[k] < a.s[k] ? 'dn' : ''}">${n.s[k] > a.s[k] ? '+' : '-'}${val(k, Math.abs(n.s[k] - a.s[k]))}</em><small>${val(k, a.s[k])} → ${val(k, n.s[k])}</small></div>`).join('')}</div>` : '<p class="mid">Chỉ số chưa đổi. Dược lực chỉ tăng chỉ số khi lên cảnh giới.</p>'}
  ${w.length ? `<div class="kq9 lam9">${w.map(x => `<p><span>${x[0]}</span><b>${x[1]}</b></p>`).join('')}</div>` : ''}${use.length ? `<p class="dung9">Đã dùng ${use.map(([k, v]) => `<span aria-label="${VL(k).ten}">${VL(k).hinh}${num(v)}</span>`).join('')}</p>` : ''}<button class="big" style="margin-top:10px" data-a="close">Được</button>`);
  countUp($('#sheet .pwr b'), a.s.power, n.s.power);
}
function whyNot() { // bấm mà không nâng được gì: mỗi hàng một việc và những thứ nó cần, thiếu món nào món đó viền đỏ
  const r = [], T0 = L.team(st).filter(c => c.lv < L.CLV).sort((a, b) => L.nlComp(a) - L.nlComp(b)), pt = L.petOf(st);
  if (L.canBreak(st)) r.push(['Cảnh giới', `<em>bấm ${upV()}</em>`]); else if (st.lv < L.MAXLV) r.push(['Cảnh giới', !noBook() ? can9('khi', canKhi()) : st.lv ? [0, 1, 2].map(i => can9('kl.' + i, 1)).join('') : can9('sach', 1)]);
  for (const k of ['the', 'than']) if (st[k] < L.artMax(st)) r.push([L.ARTS[k].name, can9(k === 'the' ? 'cot' : 'hon', L.nlArt(st[k])) + can9('stone', L.artCost(st[k]))]);
  if (T0[0]) r.push(['Đồng hành', can9('dan', L.nlComp(T0[0])) + can9('stone', L.compCost(T0[0]))]);
  if (pt && pt.lv < L.PLV) r.push([L.petName(pt), can9('meat', L.feedCost(pt))]);
  openSheet(`<h2>Còn thiếu một chút</h2><ul class="srcs w10">${r.map(x => `<li>${x[0]}<span>${x[1]}</span></li>`).join('')}</ul><p class="sub mid">Chạm vào món viền đỏ để biết tìm ở đâu.</p><div class="pair" style="margin-top:12px"><button class="big alt" data-a="close">Đóng</button><button class="big" data-a="go">Xuất trận</button></div>`);
}
/* nâng nhanh: bảng xem trước. Mọi phép tính chạy trên bản sao của st, chỉ khi bấm Nâng mới làm trên bản thật.
   Mỗi hàng là một khóa: lam(S) nâng đúng một đơn vị, trả về sai nếu không nâng được nữa. Thứ tự hàng cũng là thứ tự nâng. */
let nn9 = null; // { ke: số đơn vị từng hàng, moi: kế hoạch như nút cũ, hang, S: bản sao sau khi nâng theo kế hoạch }
const cheo9 = o => JSON.parse(JSON.stringify(o)), cuO = S => [0, 1, 2, 3, 4].filter(i => L.cuOk(S, i) && L.cuGia(S, i).tl === 100).sort((a, b) => S.cu[a] - S.cu[b])[0], tong9 = a => Object.values(a).reduce((x, y) => x + y, 0);
const NN = {
  do: { ten: 'Mặc và ghép đồ', hinh: () => ic('do'), lam: (S, that) => { if (S.nn) return false; if (!that) { const co = L.ghepDuoc(S); return L.equipBest(S) > 0 || co ? (S.nn = 1, true) : false; } L.equipBest(S); L.mergeAll(S); L.equipBest(S); return true; }, chu: (a, b, n) => n ? 'Có làm' : 'Không' },
  khi: { ten: 'Uống Tụ Linh Đan', hinh: () => '<i class="pill" style="--c:#5fc9a4"></i>', lam: S => { let t = 12; while (t >= 0 && !S.khi[t]) t--; return t >= 0 && L.takePill(S, t); }, chu: (a, b, n) => n ? b.lv > a.lv ? `Lên ${L.lvName(b.lv)}` : `Dược lực ${Math.floor(Math.min(1, b.xp / L.xpNeed(b.lv)) * 100)}%` : `Có ${num(tong9(a.khi))} viên` },
  phap: { ten: 'Công pháp', hinh: () => ic('cuon'), lam: S => { const k = Object.keys(S.book).find(k => S.book[k].lv < L.ALV && S.book[k].n >= L.bookNeed(S.book[k].lv)); return !!k && L.upBook(S, k); }, chu: (a, b, n) => n ? `Thêm ${n} tầng` : 'Chưa nâng' },
  sao: { ten: 'Sao đồng hành', hinh: () => ic('dh'), lam: S => { const c = S.comp.find(L.saoOk); return !!c && L.saoUp(c); }, chu: (a, b, n) => n ? `Thêm ${n} sao` : 'Chưa nâng' },
  cu: { ten: 'Cường hóa', hinh: () => thI, lam: S => { const i = cuO(S); return i !== undefined && L.cuongHoa(S, i) !== null; }, chu: (a, b, n) => `Tổng +${tong9(a.cu)}${n ? ` → +${tong9(b.cu)}` : ''}` },
  bao: { ten: 'Chí bảo', hinh: () => ic('lan'), lam: S => { const k = Object.keys(L.BAO).find(k => L.baoOk(S, k)); return !!k && L.luyenBao(S, k); }, chu: (a, b, n) => n ? `Thêm ${n} bậc` : 'Chưa nâng' },
  ky: { ten: 'Trận kỳ', hinh: () => ctI, lam: S => { const k = Object.keys(L.KY).filter(k => L.kyOk(S, k)).sort((x, y) => S.ky[x] - S.ky[y])[0]; return !!k && L.kyUp(S, k); }, chu: (a, b, n) => n ? `Thêm ${n} bậc` : 'Chưa nâng' },
  the: { ten: 'Luyện thể', hinh: () => ic('the'), lam: S => L.train(S, 'the'), chu: (a, b) => a.the === b.the ? `Tầng ${a.the}` : `Tầng ${a.the} → ${b.the}` },
  than: { ten: 'Thần thức', hinh: () => ic('mat'), lam: S => L.train(S, 'than'), chu: (a, b) => a.than === b.than ? `Tầng ${a.than}` : `Tầng ${a.than} → ${b.than}` },
};
const nnHang = S => { // linh thú đang đi cùng và cả đội đồng hành
  const o = { ...NN }, p = L.petOf(S), t = (X, id, n) => X[n].find(x => x.id === id);
  if (p) o.thu = { ten: L.petName(p), hinh: () => `<canvas data-pet="${p.k},${+p.mut}"></canvas>`, lam: (X, that) => { const q = t(X, p.id, 'pets'); if (that) return L.feed(X, q); if (q.lv >= L.PLV || X.meat < L.feedCost(q)) return false; X.meat -= L.feedCost(q); q.lv++; return true; }, chu: (a, b) => `Cấp ${t(a, p.id, 'pets').lv} → ${t(b, p.id, 'pets').lv}` };
  const doi = X => L.team(X), yeu = X => doi(X).filter(c => L.compOk(X, c)).sort((a, b) => L.nlComp(a) - L.nlComp(b))[0], cap = X => { const a = doi(X).map(c => c.lv), x = Math.min(...a), y = Math.max(...a); return x === y ? x : `${x}-${y}`; };
  if (doi(S).length) o.nguoi = { ten: doi(S).length > 1 ? `Đồng hành, ${doi(S).length} người` : doi(S)[0].name, hinh: () => `<canvas data-p="${doi(S)[0].look}"></canvas>`, lam: X => { const c = yeu(X); return !!c && L.trainComp(X, c); }, chu: (a, b, n) => n ? `Cấp ${cap(a)} → ${cap(b)}` : `Cấp ${cap(a)}` }; /* ai thấp nhất lên trước */
  return o;
};
const nnChay = (S, H, ke, that) => { const duoc = {}; for (const k in H) for (duoc[k] = 0; duoc[k] < (ke[k] || 0) && H[k].lam(S, that);) duoc[k]++; if (duoc.do) L.equipBest(S); return duoc; }; // lên cấp xong có món lại hợp hơn thì mặc luôn
function nangMo() {
  const g = st, H = nnHang(g), ke = {}, S = st = cheo9(g); // chạy đúng cách chọn của nút cũ trên bản sao, rồi đếm xem nó nâng mỗi thứ bao nhiêu
  try { const bo = new Set(); for (let i = 0, n; i < 300 && (n = todo().find(x => x.run && !bo.has(x.name))); i++) { const cu = JSON.stringify(st); n.run(); if (JSON.stringify(st) === cu) bo.add(n.name); } } finally { st = g; }
  const hon = (f) => f(S) - f(g); ke.do = 1; ke.khi = -hon(s => tong9(s.khi)); ke.phap = hon(s => Object.values(s.book).reduce((n, b) => n + b.lv, 0)); ke.sao = hon(s => s.comp.reduce((n, c) => n + L.sao(c), 0)); ke.cu = hon(s => tong9(s.cu)); ke.bao = hon(s => Object.values(s.bao).reduce((n, b) => n + b[0], 0)); ke.ky = hon(s => tong9(s.ky)); ke.the = hon(s => s.the); ke.than = hon(s => s.than);
  for (const k in H) if (k === 'thu') ke.thu = hon(s => L.petOf(s)?.lv || 0); else if (k === 'nguoi') ke.nguoi = hon(s => s.comp.reduce((n, c) => n + c.lv, 0));
  const X = cheo9(g), d = nnChay(X, H, ke), hang = Object.keys(H).filter(k => d[k] || H[k].lam(cheo9(g)));
  if (!hang.length) return whyNot(); nn9 = { H, hang, ke: d, moi: { ...d }, S: X };
  const vl = ['stone', 'cot', 'hon', 'dan', 'thiet', 'ct', 'meat'].filter(k => hang.some(h => ({ stone: !['do', 'khi', 'phap', 'sao', 'thu'].includes(h), cot: h === 'the', hon: h === 'than', dan: h === 'nguoi', thiet: h === 'cu', ct: h === 'ky', meat: h === 'thu' })[k])); nn9.vl = vl;
  openSheet(`<h2>Nâng nhanh</h2><div class="nnx"><button data-a="nnhet:0">Bỏ hết</button><p class="mid nnp" role="status"></p><button data-a="nnhet:1">Tối đa</button></div><div class="nn9">${hang.map(k => `<div data-k="${k}"><i>${H[k].hinh()}</i><span><b>${H[k].ten}</b><small></small></span><button data-a="nnmot:${k}|-1" aria-label="Bớt ${H[k].ten}">−</button><em></em><button data-a="nnmot:${k}|1" aria-label="Thêm ${H[k].ten}">+</button></div>`).join('')}</div><div class="nnv">${vl.map(k => `<span data-v="${k}">${VL(k).hinh}<var></var></span>`).join('')}</div><div class="pair"><button class="big alt" data-a="close">Đóng</button><button class="big" data-a="nnok">Nâng</button></div>`);
  nangVe(); fitSheet(); // đo lại sau khi đã có chữ
}
function nangVe() {
  const { H, hang, ke, S, vl } = nn9, e = $('#sheet .nn9'); if (!e) return; const p0 = L.heroStats(st).power, p1 = L.heroStats(S).power, co = { stone: s => s.stone, meat: s => s.meat, thiet: s => s.thiet, ct: s => s.ct };
  $('#sheet .nnp').innerHTML = `<small>Lực chiến</small>${lc(p0)} → <b>${lc(p1)}</b>`;
  for (const k of hang) { const r = e.querySelector(`[data-k="${k}"]`), [bot, them] = r.querySelectorAll('button'); r.querySelector('small').textContent = H[k].chu(st, S, ke[k]); r.querySelector('em').textContent = ke[k]; r.classList.toggle('khong', !ke[k]); bot.disabled = !ke[k]; them.disabled = !H[k].lam(cheo9(S)); }
  for (const k of vl) { const f = co[k] || (s => s.nl[k]), v = $(`#sheet .nnv [data-v="${k}"]`); v.querySelector(':scope>var:last-child').innerHTML = `<b>${num(f(st) - f(S))}</b>/${num(f(st))}`; v.classList.toggle('khong', f(st) === f(S)); v.setAttribute('aria-label', `${VL(k).ten}: dùng ${num(f(st) - f(S))} trên ${num(f(st))}`); }
  const [het, max] = document.querySelectorAll('#sheet .nnx button'), n = tong9(ke); het.disabled = !n; max.disabled = JSON.stringify(ke) === JSON.stringify(nn9.moi); $('#sheet [data-a="nnok"]').disabled = !n;
}
const nangThu = ke => { const S = cheo9(st), d = nnChay(S, nn9.H, ke); return { S, d }; };
function nangDoi(k, v) { if (!nn9) return false; const n = nn9.ke[k] + v; if (n < 0) return false; const { S, d } = nangThu({ ...nn9.ke, [k]: n }); if (v > 0 && tong9(d) < tong9(nn9.ke) + 1) return false; nn9.ke = d; nn9.S = S; beep(v > 0 ? 520 : 380, v > 0 ? 640 : 300, .06); nangVe(); return true; }
function nangDat(v) { const { S, d } = nangThu(v ? nn9.moi : {}); nn9.ke = d; nn9.S = S; beep(420, 560, .08); nangVe(); }
function nangLam() {
  if (!nn9 || !tong9(nn9.ke)) return; const a = snap(), { H, ke } = nn9; nn9 = null; nnChay(st, H, ke, 1);
  chime([440, 554, 659, 880]); save(); prevS = null; draw(); riseSheet('Mạnh lên rồi!', a);
}
{ let t = 0; const thoi = () => { clearTimeout(t); t = 0; }; // đè giữ nút − hoặc + thì chạy liên tục
  $('#sheet').addEventListener('pointerdown', e => { thoi(); const b = e.target.closest('.nn9 button'); if (!b || b.disabled) return; const [k, d] = b.dataset.a.slice(6).split('|'); let n = 0; const chay = () => { if (!b.isConnected || !nangDoi(k, +d)) return thoi(); n++; b.dataset.giu = 1; t = setTimeout(chay, n > 8 ? 45 : 90); }; delete b.dataset.giu; t = setTimeout(chay, 380); });
  for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, thoi);
  $('#sheet').addEventListener('click', e => { const b = e.target.closest('.nn9 button'); if (b?.dataset.giu && e.detail) { delete b.dataset.giu; e.stopPropagation(); } }, true);
  $('#sheet').addEventListener('contextmenu', e => { if (e.target.closest('.nn9')) e.preventDefault(); }); }
const find = id => [...st.bag, ...st.eq].find(x => x && x.id === +id);
const toast = (h, p) => openSheet(`<h2>${h}</h2><p>${p}</p><button class="big" style="margin-top:14px" data-a="close">Được</button>`);
const act = {
  tab(k) { chuongMo = 0; V.loi.stop(); resB = null; if (!$('#veil').hidden) closeSheet(); if (k === 'tu') { tab = 'nv'; draw(); return upSheet('canh'); } if (k === 'pt') { act.cho(); return; } tab = k; draw(); $('#panel').scrollTop = 0; },
  auto() { st.auto = !st.auto; save(); $('#au').className = st.auto ? 'auto' : ''; $('#au').setAttribute('aria-pressed', st.auto); }, take(k) { B.take(k); closeSheet(); if (k[0] === '*') { drawFight(); chime([523, 784, 1047]); } else drawStats(); }, rs() { ui.rs = ui.rs ? 0 : 1; saveUi(); drawStats(); },
  hide() { st.hide = !st.hide; beep(500, 700, .1); save(); draw(); },
  skin(k) { if (k && !st.skins.includes(k)) { if (tryK === k) return skinSheet(k); tryK = k; V.am.play('nhat'); return draw(); } tryK = ''; st.skin = k || ''; st.hide = false; beep(500, 900, .15); save(); draw(); },
  stat(k) { csK = k; allStat(); }, up(k) { upSheet(k); }, allstat() { upk = ''; allStat(); }, slot(i) { slotSheet(+i); },
  odds() { openSheet(`<h2>Tỉ lệ chiêu mộ</h2><ul class="srcs">${L.QUAL.map((q, i) => `<li>${q}<b>${L.ROLL[i]}%</b></li>`).join('')}</ul><p class="sub">Càng nhiều linh căn càng mạnh. Còn ${L.PITY - st.pity} lượt nữa chắc chắn ra ngũ linh căn. Đã gặp ${st.comp.length}/${L.COMPS} người, mở map mới thì gặp thêm người mới. Gặp lại người cũ thì người đó mạnh thêm 5%.</p><button class="big alt" style="margin-top:12px" data-a="close">Đóng</button>`); },
  nang() { const x = todo()[0]; closeSheet(); if (x) denCho(x); }, chuong() { chuongMo ^= 1; chuongVe(); beep(chuongMo ? 700 : 500, chuongMo ? 900 : 400, .1); }, den(i) { const x = chuongL[i]; if (x) denCho(x); },
  respec() {
    const g = L.spent(st), row = (n, v) => v ? `<li>${n}<b>+${v}</b></li>` : '';
    openSheet(`<h2>Reset chỉ số?</h2><p>Các mục dưới đây về cấp đầu, bạn nhận lại đủ những gì đã tiêu để nâng lại theo ý mình.</p><ul class="srcs">${row('Luyện thể, Thần thức', g.art && `${num(g.art)} linh thạch, ${num(g.cot)} Yêu cốt, ${num(g.hon)} Dưỡng Hồn Mộc`)}${row('Đồng hành', g.comp && `${num(g.comp)} linh thạch, ${num(g.dan)} Hoàng Long Đan`)}${row('Công pháp', g.book && num(g.book) + ' tàn quyển')}${row('Linh thú', g.meat && num(g.meat) + ' linh nhục')}</ul><p class="sub">Cảnh giới, đan đã uống và trang bị giữ nguyên.</p><div class="pair" style="margin-top:14px"><button class="big alt" data-a="close">Thôi</button><button class="big" data-a="respecok">Reset</button></div>`);
  },
  respecok() { L.reset(st); save(); closeSheet(); draw(); },
  doall() {
    nangMo();
  },
  nnmot(x) { const [k, d] = x.split('|'); nangDoi(k, +d); }, nnhet(v) { nangDat(+v); }, nnok() { nangLam(); },
  eatmax() { const n = todo().find(x => x.id === 'canh' && x.run); if (n) { n.run(); chime([523, 659, 880]); again(); } }, trainmax(k) { while (L.train(st, k)); chime([440, 659, 880]); again(); },
  lvt(id) { const c = st.comp.find(x => x.id === +id); if (c && L.trainComp(st, c)) { beep(300, 600, .2); again(); } }, feedt(id) { const p = st.pets.find(x => x.id === +id); if (p && L.feed(st, p)) { beep(300, 600, .2); again(); } },
  baggo(k) { closeSheet(); bagTab = k; act.tab('tui'); }, mategoto(k) { closeSheet(); mate = k; act.tab('dh'); },
  sach(k) { sachK = k; draw(); }, bookon(k) { L.useBook(st, k); save(); draw(); }, bookup(k) { if (L.upBook(st, k)) { chime([523, 659, 880]); save(); draw(); } },
  mute() { st.mute = !st.mute; V.am.im(st.mute); save(); B ? act.flee() : setSheet0(); }, setting() { V.loi.stop(); setSheet0(); }, xuatquan() { burst = 1; V.am.play('lencap', .5); closeSheet(); draw(); }, ban() { banMoi > BAN.n ? taiBan() : soBan(); }, tales() { talesSheet(); }, tmap(i) { if (i !== '') { taleM = +i; talesSheet(); } }, tip(t) { let e = $('#sheet .tipx'); if (!e) { e = document.createElement('p'); e.className = 'tipx'; $('#sheet').append(e); } e.textContent = t; e.classList.remove('go'); void e.offsetWidth; e.classList.add('go'); },
  petinfo() { const t = L.eggT(st), O = L.dropAt(Math.max(0, t)); toast('Ba bậc linh thú', `Thường, trung (mạnh gấp 1,25), dị bản (mạnh gấp 1,6).<br>Gộp ${L.GOP} con cùng loại, cùng bậc thì lên một bậc.<br>${t < 0 ? 'Trứng thấp nhất' : 'Trứng sắp ấp'}: ${dec2(O.tr)}% ra bậc trung, ${dec2(O.mut)}% ra dị bản.<br>Nuôi tới cấp 5, 10, 15, 20: 10% lên bậc trung, con bậc trung có 3% hóa dị bản.`); },
  petgop(id) { const p = st.pets.find(x => x.id === +id), g = L.gopThu(st, p, 1); if (!g) return; openSheet(`<h2>Gộp ${L.GOP} ${L.PETS[p.k].name}${p.tr ? BACT[1] : ''}?</h2><p>Còn 1 con ${p.tr ? 'dị bản: ' + L.PETS[p.k].di : 'bậc trung'}, giữ cấp cao nhất là cấp ${g.lv}.${g.meat ? ` Linh nhục đã nuôi ba con kia trả lại đủ ${num(g.meat)}.` : ''}</p><div class="pair" style="margin-top:14px"><button class="big alt" data-a="pet:${p.id}">Để sau</button><button class="big" data-a="petgopok:${p.id}">Gộp</button></div>`); },
  petgopok(id) { const p = st.pets.find(x => x.id === +id), g = L.gopThu(st, p); if (!g) return; chime([392, 523, 659, 784, 1047]); V.am.play('hiem'); save(); draw(); petSheet(p, `${p.mut ? 'Đã thành dị bản!' : 'Đã lên bậc trung!'}${g.meat ? ` Nhận lại ${num(g.meat)} linh nhục` : ''}`); },
  hero(i) { st.hero = +i; if (st.path < 0) { pSel = -1; draw(); pathSheet(); return noi9('nguoi'); } st.chosen = true; save(); closeSheet(); draw(); st.lv ? V.lead.voice(st.hero) : noi9('nguoi'); }, path() { pSel = st.path; pathSheet(); }, pick(i) { pSel = +i; V.am.play(['chem', 'ban', 'dam', 'quat'][i]); pathSheet(); noi9(['kiem', 'cung', 'thuong', 'quat'][i]); }, pathgo() { if (!L.setPath(st, pSel)) return; resB = null; st.chosen = true; V.am.play('hiem'); save(); closeSheet(); doneMsg = `Theo hệ ${L.WEAPS[st.path].name}`; draw(); }, choose() { chooseSheet(); },
  tease(k) { tease(document.querySelector('.' + k)); }, why(k) { const [a, i] = k.split('_'), T = { plots: `Ô này mở khi tới ${L.REALMS[i - 2]}`, arm: 'Linh mộc của vũ khí này rớt ở map chưa mở', set: 'Bộ này rớt ở map chưa mở', crew: `Chỗ này mở khi tới ${L.SEATAT[i]}` }; say(document.querySelector({ plots: '.plots', arm: '#sheet .tiers', set: '#sheet .tiers', crew: '.crew6' }[a]), T[a]); }, free1() { const o = st.comp.find(x => !L.team(st).includes(x)); if (o) { L.setTeam(st, o.id); beep(500, 900, .15); save(); draw(); } else if (st.lenh || st.stone >= L.rollCost(st)) act.roll(); else toast('Chưa có ai để thêm', 'Kiếm thêm linh thạch hoặc Chiêu Hiền Lệnh rồi bấm Chiêu mộ.'); },
  ky() { kySheet(); }, kyup(k) { const n = kyNac(); if (!L.kyUp(st, k)) { const g = L.kyGia(st, k); if (st.ky[k] >= L.kyTran(st)) return say($('#sheet .hnf'), st.ky[k] >= L.KYMAX ? 'Lá này đã tới đỉnh' : 'Vào Hóa Thần mới nâng tiếp'); return act.tim(thieu9(['ct', g.ct], ['stone', g.stone]).slice(4)); } kyM = k; kyS = kyNac() > n ? `Năm lá cùng bậc ${kyNac() * 6}, vòng trận sáng thêm một nấc` : ''; chime(kyS ? [392, 523, 659, 784, 1047] : [523, 659, 784]); V.am.play(kyS ? 'hiem' : 'nhat'); save(); draw(); kySheet(); },
  tai() { taiHet(); }, garden() { gardenSheet(); }, thap() { thapSheet(); }, duyen() { duyenSheet(); }, leo() { closeSheet(); tday(); enter(L.thapMap(st.thap + 1), st.thap + 1); }, tuan() { tuanSheet(); }, danhtuan() { closeSheet(); tday(); const T = L.tuanNay(nay()); enter(T.map, 0, T); }, daily() { dailySheet(); }, luyenbao(k) { if (!L.luyenBao(st, k)) return st.bao[k][0] < L.BAOMAX && act.tim(thieu9(['bao.' + k, L.baoCan(st.bao[k][0])], ['stone', L.baoGia(st, k)]).slice(4)); chime([392, 523, 659, 784, 1047]); V.am.play('hiem'); save(); draw(); baoSheet(); }, dd() { ddSheet(); }, ddnhan() { if (!bayQua(() => L.diemDanh(st, dstr()))) return; chime([523, 659, 784, 1047]); V.am.play('nhat'); save(); draw(); ddSheet(); setTimeout(() => $('#sheet .cs9.n-dd') && closeSheet(), 1500); }, tuu() { tuuSheet(); }, tuuk(k) { const t = bayQua(() => L.nhanTuu(st, k)); if (t) { tuuN = `Nhận ${num(t.thach)} linh thạch${t.lenh ? `, ${t.lenh} Chiêu Hiền Lệnh` : ''}`; chime([523, 659, 784, 1047]); save(); draw(); } tuuSheet(); }, album() { albumSheet(); }, alb(k) { albK = k; albumSheet(); }, rot() { dt0 = mapSel; openSheet(vAi(0, 'rot')); }, claim(i) { tday(); if (bayQua(() => L.claim(st, +i))) { chime([523, 659, 880]); V.am.play('nhat'); save(); draw(); dailySheet(); } }, nogarden() { toast('Dược viên chưa mở', 'Hạ thủ lĩnh đợt 2 ở Thiên Nam để nhặt được Chưởng Thiên Bình.'); }, plot(i) { plotSel = +i; gardenSheet(); }, forge() { forgeSheet(); }, arm(k) { armSel = k; forgeSheet(); }, soul() { soulSheet(); },
  sow(k) { const i = plotSel; if (st.plot[i] || !L.plant(st, i, k)) return; V.phong.gieo(i); beep(300, 500, .15); save(); const n = st.plot.findIndex((p, j) => !p && j < L.plots(st)); if (n >= 0 && Object.values(st.seed).some(Boolean)) plotSel = n; gardenSheet(); },
  water() { const i = plotSel; if (V.phong.ban || !L.water(st, i)) return; V.phong.lam('tuoi', 1.2, { i }); setTimeout(() => chime([660, 990]), 600); save(); gardenSheet(); },
  reap() { const i = plotSel, p = st.plot[i]; if (!p || !canReap(p)) return; V.phong.lam('hai', .6, { i, xong() { const o = L.reap(st, i); if (!o) return; save(); if ($('#veil').hidden) return; gardenSheet(); bao9($('#sheet .hnf'), o.herb ? `+${o.herb} linh thảo${o.van ? ', +1 linh dược vạn năm' : ''}` : `+1 gỗ ${L.PLANT[o.k].name} ${L.AGEN[o.a]}`); } }) && chime([523, 659, 880]); },
  armt(i) { armT = +i; forgeSheet(); }, dansel(k) { danSel = k; danSheet(); },
  mk(a) { const k = armSel; V.phong.lam('ren', 1.7, { dap() { beep(1500, 700, .12, 'triangle', .2); noise(.12, 3000, 900, .12); }, xong() { const it = L.forge(st, k, +a); if (!it) return; chime([392, 523, 659, 784, 1047]); save(); draw(); if (!$('#veil').hidden) itemSheet(it); } }); }, temper(id) { if (!V.phong.ban && L.temper(st, find(id))) { V.phong.lam('ren', 1); chime([440, 659, 880]); save(); draw(); forgeSheet(); } },
  soulup() { if (L.soulUp(st)) { chime([392, 523, 659, 784, 1047]); save(); draw(); soulSheet(1); } },
  sets() { setSel = ''; setSheet(); }, set(k) { setSel = k; setSheet(); }, schools() { schSel = ''; schoolSheet(); }, sch(k) { schSel = k; schoolSheet(); },
  dt(i) { if (!L.mapOpen(st, +i)) return tease($('#sheet .tiers')); dt0 = +i; act.info('rot'); }, info(k) { if ($('#veil').hidden) dt0 = lastMap(); openSheet(vAi(0, k)); }, bag(k) { bagTab = k; draw(); }, mate(k) { mate = k; draw(); },
  go() { mapSel = -1; hardSel = ui.hard || 0; mapSheet(); }, hard(d) { if (!L.hardOpen(st, mapSel, +d)) { const b = $('#sheet .hard'); b.querySelector('.tease')?.remove(); const e = document.createElement('p'); e.className = 'tease'; e.setAttribute('role', 'status'); e.textContent = `Qua đợt ${L.HARDAT} ở bậc ${L.HARD[d - 1].name} đã nhé`; b.append(e); return beep(260, 180, .16); } hardSel = +d; mapP = []; mapInfo(); },
  buy(i) { if (B?.buy(+i)) { chime([659, 880]); save(); shopSheet(); } }, bye() { closeSheet(); }, map(i) { const e = $('#sheet .maps'), b = e.children[+i]; mapSel = mapDi = +i; e.scrollTo({ left: b.offsetLeft - (e.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); mapInfo(); if (!L.mapOpen(st, +i)) tease($('#mi')); }, enter() { if (!L.hardOpen(st, mapSel, hardSel)) hardSel = 0; ui.map = mapSel; ui.hard = hardSel; saveUi(); closeSheet(); start(mapSel); }, totu() { closeSheet(); act.tab('tu'); },
  eat(t, all) { const a = st.lv; let n = 0; while (L.takePill(st, +t)) { n++; if (!all) break; } if (n) { chime(st.lv > a ? [523, 659, 880] : [440, 523]); again(); } }, eatall(t) { act.eat(t, 1); }, eatbest() { let t = 12; while (t && !st.khi[t]) t--; act.eat(t); },
  cho() { choK = 'mua'; choSheet(); V.loi.tiem('chao'); }, chot(k) { if (k === 'ban') { cl = null; choBack = 1; return cleanSheet(); } choK = k; choSheet(); }, xemh(i) { hangSheet(+i); }, mua(i) { const x = L.market(st, dstr()).o[+i]; if (x.s) return; if (st.stone < x.c) { act.tim('stone_' + x.c); return V.loi.tiem('thieu'); } if (L.buyMarket(st, +i)) { V.am.play('hiem', .3); save(); choSheet(); V.loi.tiem('mua'); } },
  bocc(i) { bocT = +i; choSheet(); }, bocgo() { bocGo(); }, quaynhanh() { quayXong(); }, bocnua() { closeSheet(); bocGo(); }, oquay(i) { quay9 ? quayXong() : oQuaySheet(+i); },
  roll(n) { roll(+n || 1); }, trieu() { closeSheet(); openTrieu(); }, thoat() { V.trieu.close(); draw(); },
  nhanh() { if (!teamHot()) return toast('Đội đã mạnh nhất', 'Ai mạnh nhất đều đang ra trận.'); const cu = st.team.slice(); st.team = L.bestTeam(st); const m = st.comp.find(c => st.team.includes(c.id) && !cu.includes(c.id)); beep(500, 900, .15); save(); draw(); m && V.loi.mate(m.look, 'vao', 1); },
  vao(id) { const c = st.comp.find(x => x.id === +id); c && vaoSheet(c); }, vaoo(i) { doiI = +i; act.ngoi(vaoId); },
  doi(i) { doiI = +i; doiSheet(); }, ghe(i) { const c = slots()[+i]; if (c) act.comp(c.id); }, khoa(i) { toast('Ô này còn khóa', `Mở khi tới ${L.SEATAT[i]}.`); }, ngoi(id) { if (L.setSeat(st, doiI, +id)) { const c = st.comp.find(x => x.id === +id); beep(500, 900, .15); save(); closeSheet(); draw(); V.loi.mate(c.look, 'vao', 1); } },
  comp(id) { const c = st.comp.find(x => x.id === +id); if (c) { V.loi.stop(); compSheet(c); V.loi.mate(c.look, 'cham'); } }, team(id) { L.setTeam(st, +id); save(); closeSheet(); draw(); },
  nsao(id) { const c = st.comp.find(x => x.id === +id); if (c && L.saoUp(c)) { chime([523, 659, 784, 1047]); save(); draw(); compSheet(c, { sao: 1 }); V.loi.mate(c.look, 'gap', 1); } },
  avatar() { if (!B) { avN = ''; avSheet(); } }, avchon(x) { // bấm cái chưa có thì nói cách lấy
    const b = L.bacAv(st), i = +x[1]; let k = x.slice(1);
    if (x[0] === 'a') { if (i > b) avN = `Lên ${AVC[i]} là có`; else st.av[0] = i === b ? -1 : i; }
    else if (!L.khungCo(st, k)) avN = /^c\d$/.test(k) ? `Lên ${AVC[+k[1]]} là có` : `Nhận đủ 5 bậc thành tựu ${L.TTUU[k].name} (đang ${st.tt[k] || 0}/5)`; else st.av[1] = k === 'c' + b ? '' : k;
    if (avN) beep(260, 180, .16); else { beep(500, 800, .12); save(); draw(); } avSheet();
  },
  tim(x) { // bong bóng nhỏ nổi trên màn đang mở, chạm đâu cũng tắt
    const [id, n] = x.split('_'), v = VL(id); document.querySelector('#tim9')?.remove(); const e = document.createElement('div'); e.id = 'tim9'; e.setAttribute('role', 'status');
    e.innerHTML = `<var class="h10">${v.hinh}</var><div><b>${v.ten}</b><small>${n ? `Có ${num(v.co)}, cần ${num(+n)}` : `Đang có ${num(v.co)}. Dùng cho: ${v.dung.toLowerCase()}`}</small><p>Kiếm từ ${v.o}.</p></div>`; $('#app').append(e); pics(e); beep(520, 660, .1);
    setTimeout(() => addEventListener('pointerdown', () => e.remove(), { once: true, capture: true }), 60);
  },
  lvc(id) { const c = st.comp.find(x => x.id === +id); if (c && c.lv < L.CLV && !L.compOk(st, c)) { return act.tim(thieu9(['dan', L.nlComp(c)], ['stone', L.compCost(c)]).slice(4)); } if (c && L.trainComp(st, c)) { beep(300, 600, .2); save(); draw(); compSheet(c); } },

  hatch() { const p = L.hatch(st); if (!p) return L.eggT(st) < 0 ? act.tim('egg_1') : toast(`Đã đủ ${L.PETCAP} con`, 'Gộp hoặc thả bớt rồi ấp tiếp.'); chonP = p.id; save(); draw(); chime(p.mut || p.tr ? [523, 659, 784, 1047] : [440, 660]); petSheet(p, p.mut ? 'Nở ra dị bản!' : p.tr ? 'Nở ra bậc trung!' : 'Trứng đã nở'); },
  chonp(id) { chonP = +id; beep(420, 560, .06); draw(); }, mangp(id) { st.pet = chonP = +id; beep(500, 900, .15); save(); draw(); }, thaop() { const p = L.petOf(st); if (p) chonP = p.id; st.pet = 0; beep(600, 380, .12); save(); draw(); },
  vfeed(id) { const p = st.pets.find(x => x.id === +id), c = p && L.feedCost(p); if (!p) return; if (st.meat < c) return act.tim('meat_' + c); const q = L.feed(st, p); if (q) { chime(q !== 'up' ? [523, 659, 784, 1047] : [500]); save(); draw(); if (q !== 'up') petSheet(p, q === 'mut' ? 'Đã hóa dị bản!' : 'Đã lên bậc trung!'); } },
  chonc(id) { const c = st.comp.find(x => x.id === +id); if (!c) return; chonC = c.id; doiC = 0; draw(); V.loi.mate(c.look, 'cham'); }, nghic(id) { L.setTeam(st, +id); beep(600, 380, .12); save(); draw(); }, boc() { doiC = 0; draw(); },
  rac(id) { const i = slots().indexOf(null); if (i < 0) { doiC = +id; return draw(); } act.xepc(i, +id); }, xepc(i, id) { if (!L.setSeat(st, i, id)) return; doiC = 0; chonC = id; const c = st.comp.find(x => x.id === id); beep(500, 900, .15); save(); draw(); V.loi.mate(c.look, 'vao', 1); },
  choc(i) { const c = slots()[+i], x = doiC || (!c && st.comp.some(y => y.id === chonC && !L.team(st).includes(y)) ? chonC : 0); if (x) return act.xepc(+i, x); if (c) return act.chonc(c.id); const n = compAll().find(y => !L.team(st).includes(y)); if (n) { chonC = n.id; draw(); } },
  vlv(id) { const c = st.comp.find(x => x.id === +id); if (!c || c.lv >= L.CLV) return; if (!L.compOk(st, c)) return act.tim(thieu9(['dan', L.nlComp(c)], ['stone', L.compCost(c)]).slice(4)); if (L.trainComp(st, c)) { beep(300, 600, .2); save(); draw(); } },
  vsao(id) { const c = st.comp.find(x => x.id === +id); if (c && L.saoUp(c)) { chime([523, 659, 784, 1047]); save(); draw(); compSheet(c, { sao: 1 }); V.loi.mate(c.look, 'gap', 1); } },
  pet(id) { const p = st.pets.find(x => x.id === +id); p && petSheet(p); }, petgo(id) { st.pet = +id; save(); closeSheet(); draw(); },
  feed(id) { const p = st.pets.find(x => x.id === +id), q = p && L.feed(st, p); if (q) { chime(q !== 'up' ? [523, 659, 784, 1047] : [500]); save(); draw(); petSheet(p, q === 'mut' ? 'Đã hóa dị bản!' : q === 'tr' ? 'Đã lên bậc trung!' : ''); } },
  free(id) { const p = st.pets.find(x => x.id === +id); p && openSheet(`<h2>Thả ${L.petName(p)}${p.tr ? BACT[1] : ''}?</h2><p>Không lấy lại được. Bạn nhận ${3 + 2 * p.lv} linh nhục.</p><div class="pair" style="margin-top:14px"><button class="big alt" data-a="pet:${p.id}">Giữ lại</button><button class="big nguy" data-a="freeok:${p.id}">Thả đi</button></div>`); }, freeok(id) { L.release(st, +id); save(); closeSheet(); draw(); },
  close() { upk = ''; if (choBack && $('#sheet .clb')) { choBack = 0; return choSheet(); } if (resB && resIn) return done9(); resB = null; closeSheet(); draw(); },
  banrac() { const r = L.sell(st, rac().map(x => x.id)); if (!r.n) return; chime([659, 880, 1175]); save(); draw(); result(resB); },
  next() { if (!sc) return; ++sc.i < sc.lines.length ? talk() : endTalk(); }, skip() { endTalk(); },
  item(id) { const it = find(id); if (!it) return; if (resB) resIn = 1; itemSheet(it); },
  wear(id) { L.equip(st, +id); beep(500, 900, .15); save(); done9(); },
  clean() { choBack = 0; cl = null; cleanSheet(); }, clq(r) { cl.q[r] ^= 1; cl.no.clear(); cl.yes.clear(); cleanSheet(); }, cls() { cl.set ^= 1; cl.no.clear(); cl.yes.clear(); cleanSheet(); }, cli(id) { const x = find(id), on = clPick().includes(x); (on ? cl.no : cl.yes).add(x.id); (on ? cl.yes : cl.no).delete(x.id); cleanSheet(); },
  clgo() { const a = clPick(); if (!a.length) return; const r = L.sell(st, a.map(x => x.id)); chime([659, 880, 1175]); save(); if (choBack) { cl.no.clear(); cl.yes.clear(); draw(); cleanSheet(); say($('#sheet .cho9'), `Bán ${r.n} món, nhận ${num(r.stone)} linh thạch, ${r.thiet} Huyền Thiết`); $('#sheet .tease').classList.add('ok'); return; } closeSheet(); doneMsg = `Đổi ${r.n} món lấy ${num(r.stone)} linh thạch, ${r.thiet} Huyền Thiết`; draw(); },
  off(i) { if (L.strip(st, +i)) { beep(700, 420, .15); save(); done9(); } }, offall() { for (let i = 0; i < 5; i++) L.strip(st, i); beep(700, 300, .2); save(); closeSheet(); draw(); },
  bfs(i) { bf.s = bf.s === +i ? -1 : +i; bf.w = -1; draw(); }, bfw(i) { bf.w = bf.w === +i ? -1 : +i; draw(); }, bfq(i) { bf.q ^= 1 << i; draw(); }, bfmo() { bfMo = !bfMo; draw(); }, bf0() { bf = { s: -1, w: -1, q: 0, lv: 0 }; draw(); },
  cuong(i) { cuongSheet(+i); }, cuonggo() {
    const s = cuS, ok = L.cuongHoa(st, s); if (ok === null) return; save(); draw(); cuN = ok ? `Thành công, lên +${st.cu[s]}` : 'Hụt rồi, lần sau dễ hơn'; cuongSheet(); const e = $('#sheet .cu7'); e.classList.add(ok ? 'dat' : 'hut'); beep(1500, 700, .12, 'triangle', .2); noise(.12, 3000, 900, .12);
    if (ok) { chime(st.cu[s] % 4 ? [440, 660, 880] : [392, 523, 659, 784, 1047]); if (st.cu[s] % 4 === 0) V.am.play('hiem'); } else noise(.35, 500, 90, .16);
  },
  cuall() { const n = cuNhanh(); if (!n) { const s = [0, 1, 2, 3, 4].filter(i => st.eq[i] && st.cu[i] < L.cuMax(st, i) && L.cuGia(st, i).tl === 100).sort((a, b) => st.cu[a] - st.cu[b])[0]; if (s !== undefined) { const g = L.cuGia(st, s), t = thieu9(['thiet', g.thiet], ['stone', g.stone]); return t && act.tim(t.slice(4)); } cuN = 'Cấp chắc chắn thành công đã lên hết'; return cuongSheet(); } save(); draw(); cuN = `Lên được ${n} cấp`; cuongSheet(); $('#sheet .cu7').classList.add('dat'); chime([392, 523, 659, 784]); },
  dung() {
    const it = st.eq[cuS], x = it && L.moi(st, it)[0]; if (!x) return;     if ((x.b || x.p > it.p) && cuX !== x.id) { cuX = x.id; cuN = `Nuốt ${nm(x)} ${L.PHAM[x.p].name.toLowerCase()}? Chạm Dung luyện lần nữa`; return cuongSheet(); } const s0 = it.sa || 0, v0 = it.lv; L.dungLuyen(st, it, x); save(); draw(); cuN = (it.sa || 0) > s0 ? `${nm(it)} lên ${it.sa} sao` : it.lv > v0 ? `Nhận bậc ${it.lv}` : `Đã nuốt ${nm(x)}`; cuongSheet(); $('#sheet .cu7').classList.add('dat'); chime((it.sa || 0) > s0 ? [392, 523, 659, 784, 1047] : [440, 660]);
  },
  sell1(id) { const it = find(id), b = $('#sheet [data-a^="sell1"]'); if (!it) return; if ((it.r > 1 || it.b || L.gain(st, it) > 0) && !b.dataset.ok) { b.dataset.ok = 1; b.textContent = 'Chắc chưa?'; return; } const r = L.sell(st, [it.id]); chime([659, 880]); save(); doneMsg = `Nhận ${num(r.stone)} linh thạch, ${r.thiet} Huyền Thiết`; done9(); },
  best() { L.equipBest(st); beep(500, 900, .15); again(); },
  merge(id) { const m = L.merge(st, find(id)); if (m) { chime([440, 660, 880]); save(); draw(); itemSheet(m); } },
  mergeall() { const m = L.mergeAll(st); chime([440, 660, 880]); save(); draw(); if (m.length) toast('Tế luyện xong', 'Nhận được ' + m.map(x => `${nm(x)} (${L.RARITY[x.r].name})`).join(', ') + '.'); },
  train(k) { if (L.train(st, k)) { beep(300, 600, .2); again(); } },
  brew(n) { const k = danSel; V.phong.lam('luyen', 1.25, { xong() { let m = 0; while (m < +n && L.brew(st, k)) m++; if (!m) return; chime([440, 554, 659]); save(); draw(); if (!$('#veil').hidden) { danSheet(); bao9($('#sheet .hnf'), `+${m} ${L.PILLS[k].name}`); } } }) && noise(1, 300, 900, .06, 1); },
  pill() { pills = (pills + 1) % (Math.min(3, st.dot[L.realm(st.lv)]) + 1); again(); },
  async break() { const a0 = snap(), was = st.lv; let won; if (was) { if (!L.canBreak(st) || V.kiep.on) return; closeSheet(); won = await V.kiep.play({ hero: st.hero, from: rlm(), r: L.realm(was) + 1, name: 'Lôi kiếp ' + nextR(), shield: Math.min(pills, st.dot[L.realm(was)], 3), slow: (1 + st.than * .008) * (1 + Math.min(5, st.fail) * .06) }); if (won === null) return draw(); } const ok = L.breakUp(st, pills, won); if (ok === null) return; pills = 0; save(); prevS = null; draw(); ok ? (V.am.play('dotphat'), setTimeout(() => say1('dot_pha', 1), 2300)) : beep(200, 70, .7); if (!ok) return toast('Lôi kiếp đánh tan', 'Dược lực còn nguyên. Tìm lại đủ ba vật liệu là thử tiếp được, lần sau sét báo trước lâu hơn một chút.');
    const show = () => { if (!B) riseSheet(was ? 'Đột phá thành công' : 'Nhập đạo thành công', a0, `Bước vào ${L.lvName(st.lv)}.${L.realm(st.lv) < 5 ? ` Từ giờ rút được chiêu ${L.HEROES[st.hero].skills[2 + L.realm(st.lv)].name}.` : ''}${L.realm(st.lv) > 2 ? ' Mọi chiêu mạnh thêm 8%.' : ''}`); };
    if (calm) return show(); closeSheet(); upk = ''; tab = 'nv'; draw(); prevS = null; burst = 1; $('#app').classList.add('brk'); setTimeout(() => { $('#app').classList.remove('brk'); show(); }, 2300); },
  story(k) { story(k, draw); },
  fps(i) { ui.fps = +i; saveUi(); showFps(); act.flee(); },
  dmg(i) { ui.dmg = +i; saveUi(); act.flee(); },
  flee() { if (!B || B.over) return; if ($('#veil').hidden) sau9 = null; else if ($('#veil').matches('.pickv')) sau9 = lop9; const t = (a, on, img, n) => `<button data-a="${a}" class="${on ? 'on' : ''}" role="switch" aria-checked="${!!on}"><i>${img}</i>${n}</button>`; openSheet(`<h2 class="mid">Tạm dừng</h2><p class="nghi9">${B.tuan ? `<span><b>${mauY(B)}%</b>máu trùm</span>` : `<span><b>${B.thap ? B.thap + B.z - 1 : B.z}</b>${B.thap ? 'tầng' : 'đợt'}</span>`}<span><b>${clock(B.time)}</b>thời gian</span><span><b>${num(B.kills)}</b>quái</span></p><div class="tat9">${t('mute', !st.mute, ic(st.mute ? 'tat' : 'loa'), 'Tiếng')}${t('dmg:' + (ui.dmg ? 0 : 1), ui.dmg, '<b>99</b>', 'Sát thương')}${t('fps:' + (ui.fps ? 0 : 1), ui.fps, '<b>60</b>', 'Fps')}</div><button class="big" data-a="closeb">Đánh tiếp</button><button class="roi9" data-a="fleeok">Rời trận, giữ đồ đã nhặt</button>`); },
  closeb() { tiep9(); }, fleeok() { sau9 = null; closeSheet(); finish(); },
  reset() { openSheet('<h2>Xóa toàn bộ tiến trình?</h2><p>Cảnh giới, trang bị, công pháp, ngoại trang, nhân vật phụ và linh thú sẽ mất hết, và bạn bắt đầu lại từ phàm nhân.</p><div class="pair" style="margin-top:14px"><button class="big alt" data-a="close">Giữ lại</button><button class="big nguy" data-a="resetok">Xóa</button></div>'); },
  thu() { thuSheet(); }, async kiep(r) { if (V.kiep.on) return; closeSheet(); await V.kiep.play({ hero: st.hero, from: +r - 1, r: +r, name: 'Lôi kiếp ' + L.REALMS[r], shield: 1, slow: 1.1 }); draw(); }, thugo() { enterTest(); closeSheet(); tab = 'ai'; draw(); toast('Đã bật chế độ thử', 'Bạn đang ở Hóa Thần đại viên mãn, mở hết map. Bấm chữ "Chế độ thử" ở trên để đổi cảnh giới hoặc về bản chơi thật.'); }, thuat(v) { enterTest(+v); closeSheet(); draw(); }, thuve() { leaveTest(); closeSheet(); tab = 'ai'; draw(); if (!st.chosen) chooseSheet(); },
  undo() { try { const o = JSON.parse(localStorage.getItem(KEY + 'old')); if (o) { closeSheet(); st = L.clean(o); localStorage.removeItem(KEY + 'old'); save(); prevS = null; tab = 'ai'; draw(); } } catch {} },
  resetok() { const m = st.mute; try { localStorage.setItem(KEY + 'old', JSON.stringify(st)); } catch {} if (cloud && bak) bak.set(JSON.parse(JSON.stringify(st))).catch(() => {}); st = L.newState(); st.mute = m; tab = 'ai'; save(); closeSheet(); draw(); chooseSheet(); },
};
document.addEventListener('pointerdown', e => { dat9 = e.target.id; }, true); // ngón tay đang giữ cần điều khiển mà nhả ra lúc bảng vừa hiện thì không được đóng bảng
$('#app').addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (b) { const [a, x] = b.dataset.a.split(':'); act[a](x); }
  else if (e.target.id === 'veil' && (dat9 === 'veil' || !e.detail) && sheetDo !== 'hold') { if (B) tiep9(); else act.close(); }
});
const cast = i => { if (B && $('#veil').hidden) B.cast(i); };
/* phù và trận: chạm là dùng; đè giữ thì trận đánh dừng lại và hiện công dụng, nhả tay là đánh tiếp, không tốn tấm nào */
const dungPhu = k => { if (!B || !$('#veil').hidden) return; (k ? B.phu(k) : B.bay()) ? save() : beep(160, 120, .12); };
const ctPhu = k => { const o = (h, n, c, a) => `${h}<div><b style="color:${c}">${n}</b>${a.map(x => `<span>${x}</span>`).join('')}</div>`, T = L.TRAN;
  if (!k) return o('', T.name, '#a6ecd0', [`Bày trận ngay dưới chân ${T.t} giây. Đứng trong trận đòn mạnh thêm ${phan9(T.hi)}, sau ${T.lau} giây lên ${phan9(T.hi + T.them)}.`, 'Ra khỏi trận thì giảm dần, trúng đòn nặng thì trận vỡ.', `Mỗi lần ${num(L.tranGia(st))} linh thạch, chờ ${T.cd} giây.`]);
  const P = L.PHU[k], con = Math.min(st.phu[k], L.PHUDUNG - (B.phuD?.[k] || 0)); return o(phuI(k), P.name, '#ffdf9a', [P.note + '.', `Đang có ${st.phu[k]} tấm, trận này dùng được ${con} tấm nữa.`]); };
let giuP = null;
const thaPhu = dung => { if (!giuP) return; const g = giuP; giuP = null; clearTimeout(g.t); $('#hud .tipp')?.remove(); if (B?.xem) B.xem = 0; else if (dung && !g.xa) dungPhu(g.k); };
function giuPhu(e) {
  thaPhu(0); const b = e.target.closest('button'), g = giuP = { id: e.pointerId, k: b.dataset.phu, x: e.clientX, y: e.clientY };
  g.t = setTimeout(() => { if (giuP !== g || !B || B.over || B.hold || B.choice || !$('#veil').hidden || !b.isConnected) return; B.xem = 1; const t = document.createElement('div'), h = $('#hud').getBoundingClientRect(), r = b.getBoundingClientRect(); t.className = 'tipp'; t.setAttribute('role', 'status'); t.innerHTML = ctPhu(g.k); $('#hud').append(t); t.style.left = r.right - h.left + 8 + 'px'; t.style.top = Math.max(8, Math.min(h.height - t.offsetHeight - 8, r.top - h.top + r.height / 2 - t.offsetHeight / 2)) + 'px'; }, 320);
}
addEventListener('pointerup', e => { if (giuP?.id === e.pointerId) thaPhu(1); }); addEventListener('pointercancel', e => { if (giuP?.id === e.pointerId) thaPhu(0); }); addEventListener('blur', () => thaPhu(0));
addEventListener('pointermove', e => { if (giuP?.id === e.pointerId && !B?.xem && Math.hypot(e.clientX - giuP.x, e.clientY - giuP.y) > 30) { giuP.xa = 1; clearTimeout(giuP.t); } });
$('#hud').addEventListener('contextmenu', e => { if (e.target.closest('.phu4')) e.preventDefault(); });
$('#hud').addEventListener('pointerdown', e => { if (e.target.closest('.phu4 button')) return giuPhu(e); const b = e.target.closest('[data-k]'); if (b) cast(+b.dataset.k); });
$('#hud').addEventListener('click', e => { if (e.detail) return; const b = e.target.closest('[data-k]'), u = e.target.closest('.phu4 button'); if (b) cast(+b.dataset.k); else if (u) dungPhu(u.dataset.phu); });
addEventListener('keydown', e => { if ('1234567'.includes(e.key)) cast(e.key - 1); if (e.key !== 'Escape') return; if (B && ($('#veil').hidden ? !B.hold : $('#veil').matches('.pickv'))) act.flee(); else if (!$('#veil').hidden && sheetDo !== 'hold') { if (B) tiep9(); else act.close(); } });

/* ---------- sân khấu ---------- */
const cv = $('#cv'), c = cv.getContext('2d', { alpha: false }), fx = [];
let RK = 1, DT = 0; /* RK: nét thật của mặt vẽ so với D, chỉ khác 1 khi máy đuối hạ nét giữa trận; DT: nét thật */ { const dat = c.setTransform; c.setTransform = (a, b, e, f, x, y) => dat.call(c, a * RK, b * RK, e * RK, f * RK, x * RK, y * RK); }
V.ready = n => { if (B && !need().includes(n)) return; if (B && !B.hold) return dungLai(); sprites.clear(); bgn = -1; if (B) warm(); };
// những ảnh một trận cần: tải đủ rồi mới vào, đang đánh không phải chờ gì nữa
/* hình của trận: need là thứ phải có mới đánh được, sau là hình vẽ tay dự phòng và hình đồ nhặt, tải ngay khi trận bắt đầu */
const need = (m = B ? B.map : 0) => ['than', ...(window.THAN[TK()]?.[9] ? [window.THAN[TK()][9]] : []), ...(window.THAN[TK() + 'x1']?.[9] ? [window.THAN[TK() + 'x1'][9]] : []), ...doMac().a, ...(Object.values(st.bao).some(x => x[0]) ? ['bao'] : []), ...(THAT[L.MAPS[m].id] ? ['v_' + L.MAPS[m].id, 'd_' + L.MAPS[m].id] : []), ...buocNeed(m), 'pets', ...(THUH[L.petOf(st)?.k] >= 0 ? ['thu'] : []), 'mates', 'qua', 'batquai', 'chieu', 'poi', 'ruong', 'muiten', ...(NGA[L.MAPS[m].boss] ? ['nga_' + L.MAPS[m].boss] : []), 'ports', ...(THAT[L.MAPS[m].id] && window.THAN[TK()] ? [] : ['wb', 'wm', 'wp', ...vetay(m)])]; // hình vẽ tay cũ chỉ tải khi vùng nào đó chưa có ảnh thật
/* trùm lúc nằm xuống: img/nga_<mã>.webp, số là bề ngang trong trận */
const NGA = { loi: 132, vkl: 164, chu: 138, dtt: 140, mth: 138, su: 138, tst: 150, bp: 170 }, ngaSp = k => { const w = NGA[k], im = w && V.get('nga_' + k); if (!im) return null; const h = w * im.height / im.width; return sprite('nga' + k, w + 4, h + 4, w / 2 + 2, h * .62 + 2, 1, g => { g.imageSmoothingQuality = 'high'; g.drawImage(im, -w / 2, -h * .62, w, h); mood(g, .94, 1.24, .12); rim(g, RIM[k] || '#ffd9a8'); }); };
const buocNeed = m => { const M = L.MAPS[m]; return [...M.foes.flatMap(k => [k, k + 2]), M.boss, ...(rlm() > 1 ? [] : L.team(st).map(c => 'dh_' + c.look))].filter(k => window.BUOC?.[k]).map(k => 'buoc_' + k); }; // từ Kết Đan đồng hành đứng trên kiếm, không cần khung chạy
const vetay = m => ['foes', 'boss', 'deco', 'heroes', ...(L.styleOf(st) >= 0 ? ['heroes_w' + L.styleOf(st)] : []), 'g' + L.MAPS[m].bg], sau = m => ['mats', 'mon', 'vuon', 'card', 'meet', ...V.lead.files(V.lead.now(st.hero, rlm()))];
let W = 0, H = 0, D = 1, bgc = null, bgn = -1, A = {}, shake = 0, flash = 0, endT = 0, time = 0, banner = null, trail = [], look = {}, slow = ui.net?.[0] === BAN.n ? ui.net[1] : 0; // mức nét máy này theo kịp, đo lại sau mỗi bản
const net = () => Math.min([3, 2.5, 2, 1.4][slow] || 1.4, devicePixelRatio || 1); // độ nét nền vẽ: đủ pixel thật của máy (iPhone Pro Max 3x), máy đuối thì hạ từng nấc
// ngoài sảnh có nhân vật trên nền vẽ riêng (3x), còn tranh nền gốc rộng 780 pixel nên vẽ 2x là đủ nét
const dpi = () => { const d = slow === 9 ? truoc : net(); return B || !['ai', 'nv', 'tui', 'pt', 'tr'].includes(tab) ? d : Math.min(2, d); };
const ro = new ResizeObserver(() => { const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return; W = r.width; H = r.height; DT = dpi(); if (B && !B.hold && D) RK = DT / D; else { D = DT; RK = 1; } cv.width = W * DT; cv.height = H * DT; bgn = -1; tam9(); if (B && !B.hold && Math.abs(Z() * D / (A.z0 || 1) - 1) < .1) return; sprites.clear(); });
let sprites = new Map();
ro.observe(cv); V.san.doi = () => { bgn = -1; if (!B) draw(); };
const WD = () => innerWidth < 600 ? W : Math.min(W, Math.max(360, Math.min(500, H * .5))); // bề ngang quy về điện thoại: màn rộng thì hình vẫn cỡ cũ, chỉ thấy thêm đất hai bên
const SZ = .7, Z = () => Math.sqrt(WD() * H) / 570 * SZ; // độ phóng của map
const tam9 = () => { if (!B) return; B.far = Math.max(440, H / Z() / 2 + 30); B.cao = H / Z() * .53; B.rong = WD() < W ? W / Z() / 2 : 0; }; // mép màn đang thấy, để quái vào từ ngoài

/* điều khiển: chạm đâu cần điều khiển hiện ở đó */
const TAY = new Path2D('M-2.600 1Q-2.600 -2.200 0 -2.200T2.600 1V9.500Q4 8.300 5.600 9.500 7.400 8.600 8.600 10.300 11.400 9.700 11.800 12.500L11.400 19Q11 24 6.500 24H2.500Q-1 24 -3.200 20.500L-7.500 14Q-7.800 11.800 -5.600 12L-2.600 14.500Z');
const joy = { id: null, x0: 0, y0: 0, x: 0, y: 0, on: false }, keys = {};
$('#stage').addEventListener('pointerdown', e => {
  if (!B || e.target.closest('button') || joy.id !== null) return;
  const r = cv.getBoundingClientRect(); Object.assign(joy, { id: e.pointerId, x0: e.clientX - r.left, y0: e.clientY - r.top, x: 0, y: 0, on: true });
  try { $('#stage').setPointerCapture(e.pointerId); } catch {}
});
$('#stage').addEventListener('pointermove', e => {
  if (e.pointerId !== joy.id) return;
  const r = cv.getBoundingClientRect(); let x = e.clientX - r.left - joy.x0, y = e.clientY - r.top - joy.y0; const d = Math.hypot(x, y), R = 22, DU = 14, CHET = 2; // tâm bám theo ngón ở 22 điểm; kéo 14 điểm là chạy hết tốc độ
  if (d > R) { const q = (d - R) / d; joy.x0 += x * q; joy.y0 += y * q; x -= x * q; y -= y * q; }
  const n = Math.hypot(x, y), v = n < CHET ? 0 : Math.min(1, n / DU) / n; joy.x = x * v; joy.y = y * v; if (!ui.keo && d > 14) { ui.keo = 1; saveUi(); }
});
const joyEnd = e => { if (e.pointerId === joy.id) Object.assign(joy, { id: null, x: 0, y: 0, on: false }); };
for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) $('#stage').addEventListener(t, joyEnd);
// chạm vào người ở Sảnh thì bùng khí và nói một câu
const noi9 = k => { if (ui.vl.v) V.loi.chon(st.hero ? 'uyen' : 'han', k); };
V.lead.voice = h => { const r = st.lv ? L.realm(st.lv) + 1 : 0, N = ['Phàm Nhân', 'Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hóa Thần']; if (ui.vl.v) V.loi.tap(h ? 'uyen' : 'han', N[Math.min(5, r)], N.slice(0, r)); };
$('#stage').addEventListener('click', e => { const r = cv.getBoundingClientRect(), b = V.lead.box, x = e.clientX - r.left, y = e.clientY - r.top; if (!B && (tab === 'ai' || tab === 'nv' || tab === 'tui') && b && x > b[0] && x < b[0] + b[2] && y > b[1] && y < b[1] + b[3]) { V.lead.tap(st.hero); beep(420, 900, .3); } });
const dirs = { ArrowUp: 'u', w: 'u', ArrowDown: 'd', s: 'd', ArrowLeft: 'l', a: 'l', ArrowRight: 'r', d: 'r' };
addEventListener('keydown', e => { const k = dirs[e.key]; if (k && B) { keys[k] = 1; e.preventDefault(); } }); addEventListener('keyup', e => { delete keys[dirs[e.key]]; });
addEventListener('blur', () => { for (const k in keys) delete keys[k]; });

/* sprite vẽ sẵn: mỗi hình chỉ vẽ một lần, sau đó chép ảnh nên đông quái vẫn nhẹ */
// khung chạy của một hình đứng, dựng một lần rồi giữ lại
const gait = (key, s, kind, d) => { const n = ((d % 1 + 1) % 1 * V.chay.N) | 0, k = 'r' + key + kind + n; let r = sprites.get(k); if (!r) sprites.set(k, r = V.chay.frame(s, kind, n)); return r; };
const pix = (g, n, m) => { try { return new Uint32Array(g.getImageData(0, 0, n, m).data.buffer); } catch { return []; } };
/* hòa hình vào cảnh: hạ độ bóng, bớt màu, phủ sắc của vùng đất, tối dần về chân và thêm hạt mịn. Làm một lần lúc dựng hình */
const MOOD = { tn: [1, .95, .84], hs: [1.02, .87, .84], lt: [.92, .98, 1.02], ml: [1.03, .96, .83], tm: [1.06, .85, .77], dt: [.9, .97, .9], cn: [1, .97, .9], tc: [.92, .98, 1.06] };
function mood(g, sat = .8, lum = 1, foot = .3) {
  const N = g.canvas.width, M = g.canvas.height, I = g.getImageData(0, 0, N, M), d = I.data, T = MOOD[B ? L.MAPS[B.map].id : 'tn']; let y0 = M, y1 = 0; for (let y = 0; y < M; y++) for (let x = 3; x < N; x += 4) if (d[(y * N + x) * 4 + 3] > 40) { if (y < y0) y0 = y; y1 = y; break; }
  for (let y = 0, i = 0; y < M; y++) { const u = Math.max(0, (y - y0) / Math.max(1, y1 - y0) - .45) / .55, k = lum * (1 - foot * u * u); for (let x = 0; x < N; x++, i += 4) { if (!d[i + 3]) continue; const l = d[i] * .3 + d[i + 1] * .59 + d[i + 2] * .11, n = (Math.random() - .5) * 11, h = l > 128 ? (128 + (l - 128) * .62) / l : 1; for (let c = 0; c < 3; c++) d[i + c] = (l + (d[i + c] - l) * sat) * h * k * T[c] + n + 5; } }
  g.putImageData(I, 0, 0);
}
function sprite(key, w, h, ox, oy, z, paint) {
  let s = sprites.get(key); if (s) return s;
  const q = z * Z() * D, a = document.createElement('canvas'); a.width = Math.ceil(w * q); a.height = Math.ceil(h * q);
  const g = a.getContext('2d', { willReadFrequently: true }); g.scale(q, q); g.translate(ox, oy); paint(g);
  // cắt bỏ viền trống quanh hình: máy đỡ phải tô những chỗ trong suốt khi quái đông
  const N = a.width, M = a.height, d = pix(g, N, M); let x0 = N, y0 = M, x1 = 0, y1 = 0;
  for (let y = 0, i = 0; y < M; y++) for (let x = 0; x < N; x++, i++) if (d[i] >>> 24 > 3) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 >= x0) { const t = document.createElement('canvas'); t.width = x1 - x0 + 3; t.height = y1 - y0 + 3; t.getContext('2d').drawImage(a, 1 - x0, 1 - y0); s = { a: t, ox: ox * q - x0 + 1, oy: oy * q - y0 + 1 }; sprites.set(key, s); return s; }
  s = { a, ox: ox * q, oy: oy * q }; sprites.set(key, s); return s;
}
/* ảnh thật của map đang đánh: có thì dùng, chưa có thì dùng hình vẽ cũ */
const land9 = () => B ? THAT[L.MAPS[B.map].id] : null, rl = k => { const t = land9()?.[k], im = t && V.get('v_' + L.MAPS[B.map].id); return im ? { im, t } : null; };
// viền sáng mảnh ôm dáng quái, mỗi loài một sắc, để không chìm vào nền
const RIM = { tac: '#ffcf9a', soi: '#bfe4ff', loi: '#ff9a6a' }, rim = (g, col) => { const a = g.canvas, m = document.createElement('canvas'); m.width = a.width; m.height = a.height; const x = m.getContext('2d'); x.drawImage(a, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, m.width, m.height); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-over'; const d = .75 * Z() * D; g.globalAlpha = .36; for (let i = 0; i < 8; i++) g.drawImage(m, Math.cos(i * .785) * d, Math.sin(i * .785) * d); g.restore(); };
const realSp = (key, k, z = 1, flip, lum = 1, sat = .84) => { const r = rl(k); if (!r) return null; const [x, y, w, h, H] = r.t, W = H * w / h; return sprite('v' + key + z + !!flip + lum, W * z + 4, H * z + 4, W * z / 2 + 2, H * z * .965 + 2, 1, g => { g.imageSmoothingQuality = 'high'; if (flip) g.scale(-1, 1); g.drawImage(r.im, x, y, w, h, -W * z / 2, -H * z * .965, W * z, H * z); mood(g, sat * 1.12, lum * 1.24, .12); rim(g, RIM[k] || '#ffd9a8'); }); };
// mỗi con một cỡ, một sắc: v là số hiệu con quái
/* con lẻ dùng dáng thứ hai nếu map có ảnh */ const VAR = [[1, 1, .84], [.91, .84, .7], [1.09, .93, .95], [.96, 1.1, .6]], foeV = e => e.f.boss || e.big > 1 ? 0 : e.id % 4;
const foeSp = (k, sw, big, v = 0, q = v & 1 && rl(k + 2) ? k + 2 : k) => realSp(q, q, L.FOES[k].boss ? 1.24 : big * VAR[v][0], 0, VAR[v][1], VAR[v][2]) || foeInk(k, sw, big);
const foeInk = (k, sw, big) => sprite(k + sw + big, 150, 150, 75, 128, .54 * (L.FOES[k].boss ? 1.8 : big), g => { V.unit(g, k, .3, { swing: sw }); mood(g, .72, .92); });
/* đang mặc trang phục thì hiện trang phục, không thì hiện từng món trang bị */
const meO = () => { if (st.skin && !st.hide) return { skin: st.skin, w: L.styleOf(st), key: 'h' + st.skin + L.styleOf(st) }; const k = V.lookOf(st); return { look: k, key: 'l' + k.key }; };
/* bước đi thật (buoc.js): con nào có khung thì dùng, chưa có thì stepSp, gait dựng từ hình đứng như cũ. i: khung thứ mấy */
const buoc = k => { const t = window.BUOC?.[k], im = t && V.get('buoc_' + k); return im ? { im, t } : null; }, foeK = (k, v) => v & 1 && rl(k + 2) ? k + 2 : k;
/* hai kiểu khung: con trong DAI là một bước dài rồi chụm chân (như trùm), phát liền 1, 2; con khác là hai bước đổi chân, xen hình đứng ở giữa */
const DAI = new Set('tac2 thi thi2 phap phap2 ky2 ma ma2 ala ala2 dxa dxa2 thach2 yeu yeu2'.split(' '));
const buocFoe = (k, big, v, i) => { const q = foeK(k, v), F = buoc(q), r = F && rl(q); if (!r) return null; const [, , w, h, H] = r.t, z = (L.FOES[k].boss ? 1.24 : big) * VAR[v][0], u = H / h * z, n = F.t[0], [fx, fy, fw, fh, dx, dy] = F.t[i], x = -w * u / 2 + dx * u, y = -H * z * .965 + dy * u, W = fw / n * u, T = fh / n * u, l = Math.max(w * u / 2, -x) + 2, t = Math.max(H * z * .965, -y) + 2; return sprite('bc' + q + z + VAR[v][1] + '_' + i, l + Math.max(w * u / 2, x + W) + 2, t + Math.max(H * z * .035, y + T) + 2, l, t, 1, g => { g.imageSmoothingQuality = 'high'; g.drawImage(F.im, fx, fy, fw, fh, x, y, W, T); mood(g, VAR[v][2] * 1.12, VAR[v][1] * 1.24, .12); rim(g, RIM[q] || '#ffd9a8'); }); };
const buocMan = (id, i) => { const F = buoc('dh_' + id); if (!F) return null; const n = F.t[0], [fx, fy, fw, fh, dx, dy] = F.t[i]; return sprite('bm' + id + '_' + i, 180, 170, 90, 140, .56, g => { g.imageSmoothingQuality = 'high'; g.drawImage(F.im, fx, fy, fw, fh, dx * .65 - 50, dy * .65 - 117, fw / n * .65, fh / n * .65); mood(g, .92, 1.02, .12); }); };
const manSp = (id, sw, o, z, key) => sprite('m' + id + sw + key + z, 180, 170, 90, 140, z, g => { o.look ? (i => i && g.drawImage(i, -50, -117, 130, 130))(V.wear(o.look, 240, sw)) : V.unit(g, id, .3, { ...o, swing: sw }); V.that.has(id) ? mood(g, .92, 1.02, .12) : mood(g, .62, .84); });
/* nhân vật chính trong trận dựng từ đúng tấm ảnh ở Sảnh, thu nhỏ thật mịn và viền sáng nhẹ cho nổi khỏi nền */
/* dáng thật của nhân vật chính: 0 đứng, 1-3 chạy, 4-5 đánh, 6 cưỡi kiếm. Vũ khí vẽ vào đúng bàn tay */
// đồ đang mặc -> ảnh: ao = bộ của áo (không có bộ thì áo thường), vk = kiểu vũ khí (cột trong mon.webp)
function mac9() { const [v, a, m, g] = st.eq, bo = x => x ? x.b && L.SETS[x.b] ? x.b : 'thuong' : ''; const ngheo = L.realm(st.lv) < 1; V.lead.ao = a ? 'bo' + bo(a) : st.lv < 1 ? 'bothuong' : ['cgb', 'cgc', '', 'cge', 'cgf'][Math.min(4, L.realm(st.lv))]; V.lead.mu = bo(m) || (st.lv < 1 ? 'thuong' : ''); V.lead.giay = bo(g); V.lead.vk = v || ngheo ? V.mon(v || { s: 0, w: st.path, r: 0 })[0] : -1; } // không mặc áo thì dáng theo cảnh giới (cg*): Phàm nhân vải thô, Kết Đan giữ áo sẵn của hệ vũ khí; tay trắng tới hết Luyện Khí thì cầm vũ khí thường
// một chỗ quyết định diện mạo cho cả Sảnh, túi đồ lẫn trận: V.lead.now. Ảnh nào chưa gỡ được vũ khí thì tạm lấy thân áo kiếm của người đó
const chayThat = () => { const r = window.THAN[TK() + 'x1']; return !!r && (!r[9] || !!V.get(r[9])); };
const TK = () => { const n = V.lead.now(st.hero, rlm()).split('_')[0]; const o = n.replace(/w\d(k\d+)?$/, '').replace('scgb', 'sbothuong'); return window.THAN[n] ? n : window.THAN[o] ? o : st.hero ? 'nv1w0' : 'nv0'; }, posed = () => !!V.get('than') && !!V.get(window.THAN[TK()][9] || 'than');
function arm(g, w, k) { // vũ khí nằm ngang, tay cầm ở gốc tọa độ
  g.save(); g.scale(k, k); const gold = g.createLinearGradient(0, -20, 0, 20); gold.addColorStop(0, '#fff0b8'); gold.addColorStop(.5, '#d79a3a'); gold.addColorStop(1, '#6b3c10');
  const wood = g.createLinearGradient(0, -5, 0, 5); wood.addColorStop(0, '#b06a3c'); wood.addColorStop(1, '#3a1a10'); const steel = g.createLinearGradient(0, -12, 0, 12); steel.addColorStop(0, '#ffffff'); steel.addColorStop(.5, '#bfe6ee'); steel.addColorStop(1, '#4f7f94');
  if (w === 1) { g.lineCap = 'round'; g.rotate(.15); for (const [lw, s] of [[13, '#3a1a10'], [8, gold]]) { g.lineWidth = lw; g.strokeStyle = s; g.beginPath(); g.moveTo(-40, -118); g.bezierCurveTo(-8, -110, 26, -52, 6, 0); g.bezierCurveTo(26, 52, -8, 110, -40, 118); g.stroke(); } g.lineWidth = 2; g.strokeStyle = '#eafcff'; g.beginPath(); g.moveTo(-40, -118); g.lineTo(-40, 118); g.stroke(); }
  else if (w === 2) { g.fillStyle = wood; g.fillRect(-120, -5, 270, 10); g.fillStyle = gold; g.fillRect(142, -9, 16, 18); g.fillRect(-126, -7, 12, 14); g.fillStyle = '#c0322a'; g.beginPath(); g.moveTo(144, 8); g.quadraticCurveTo(120, 34, 128, 46); g.quadraticCurveTo(146, 34, 154, 8); g.fill(); g.fillStyle = steel; g.beginPath(); g.moveTo(156, -5); g.lineTo(176, -15); g.lineTo(232, 0); g.lineTo(176, 15); g.lineTo(156, 5); g.fill(); }
  else if (w === 3) { const G = g.createRadialGradient(0, 0, 20, 0, 0, 104); G.addColorStop(0, '#3a1a10'); G.addColorStop(.35, '#e8f6ea'); G.addColorStop(.85, '#5fc0a4'); G.addColorStop(1, '#f2d98a'); g.fillStyle = G; g.beginPath(); g.moveTo(-6, 0); g.arc(0, 0, 104, -1.05, 1.05); g.fill(); g.strokeStyle = '#2b4a40aa'; g.lineWidth = 2.5; for (let i = -4; i < 5; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(i * .25) * 100, Math.sin(i * .25) * 100); g.stroke(); } }
  else V.fx.blade(g, 72, 0, 0, 210);
  g.restore();
}
const cut = (r, z, g) => { g.imageSmoothingQuality = 'high'; g.drawImage(V.get(r[9] || 'than'), r[0], r[1], r[2], r[3], r[4], r[5], r[2] / z, r[3] / z); };
// mũ và giày đang mang, đè lên từng khung trong trận: mũ xoá trâm cũ rồi đặt theo đầu, giày nhuộm đúng màu món
const doMac = () => { const [, u, f] = V.lead.now(st.hero, rlm()).split('_x'), k = TK(), T = window.MAC?.tran; if (!T) return { u: '', f: '', a: [] }; return { u: u && T.dau[k] ? u : '', f: f && T.de[k] ? f : '', a: [...(u && T.dau[k] ? ['mutran' + st.hero] : []), ...(f && T.de[k] ? ['de_' + k] : [])] }; };
function dapMac(g, k, m) {
  const T = window.MAC.tran, r = window.THAN[k], z = window.THAN.q, d = T.de[k], h = T.dau[k]; g.save(); g.translate(r[4], r[5]); g.scale(1 / z, 1 / z);
  if (m.f && d) { const im = V.get('de_' + TK()), c = document.createElement('canvas'); c.width = d[1]; c.height = d[2]; const q = c.getContext('2d'), ve = () => q.drawImage(im, d[0], 0, d[1], d[2], 0, 0, d[1], d[2]); ve(); q.globalCompositeOperation = 'multiply'; q.fillStyle = T.mau[m.f]; q.fillRect(0, 0, d[1], d[2]); q.globalCompositeOperation = 'destination-in'; ve(); g.drawImage(c, d[3], d[4]); }
  if (m.u && h) { const [w, H, x, y] = T.o; g.translate(h[1], h[2]); g.scale(h[0], h[0]); g.globalCompositeOperation = 'destination-out'; for (const p of T.xoa[st.hero]) { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); } g.globalCompositeOperation = 'source-over'; g.drawImage(V.get('mutran' + st.hero), T.thu.indexOf(m.u) * w, 0, w, H, -x, -y, w, H); }
  g.restore();
}
const poseSp = (x = '', m = doMac(), co = m.a.every(n => V.get(n))) => sprite('dang' + TK() + x + (co ? m.u + '.' + m.f : ''), 190, 170, 95, 130, 1, g => { cut(window.THAN[TK() + x], window.THAN.q, g); if (co) dapMac(g, TK() + x, m); mood(g, .9, 1.1, .1); });
const armSp = w => { const m = /w\dk(\d+)$/.exec(V.lead.now(st.hero, rlm()).split('_')[0]), t = m && window.THAN[`k${w}_${m[1]}`] ? `k${w}_${m[1]}` : 'v' + st.hero + w, r = window.THAN[t]; return r ? sprite('vk' + t, r[2] / 3.6 + 4, r[3] / 3.6 + 4, 2 - r[4], 2 - r[5], 1, g => { cut(r, window.THAN.q, g); mood(g, .95, 1.2, 0); }) : sprite('vk' + w, 100, 90, 38, 45, 1, g => { arm(g, w, 100 / 398); mood(g, .9, 1, 0); }); };
// chân bước: 16 nhịp, hai độ mạnh để vào chạy và dừng lại đều êm
const STEP = 16, stepSp = (key, s, d, amp) => { const n = ((d % 1 + 1) % 1 * STEP) | 0, l = amp > .75 ? 1 : amp > .4 ? .66 : amp > .12 ? .33 : 0; if (!l) return s; const k = 'st' + key + l + '_' + n; let r = sprites.get(k); if (!r) sprites.set(k, r = V.chay.step(s, n / STEP, l)); return r; };
const near = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), ease = (v, to, r, dt) => v + (to - v) * (1 - Math.exp(-dt * r)); // góc lệch ngắn nhất; tiến dần tới đích
// quay người: đổi bên ngay, không ép dẹt; hình cũ mờ đi rất nhanh cho đỡ gắt
const turn = (o, face, dt) => { if (o.fx !== face) { o.tw = o.fx ? .07 : 0; o.fx = face; } else o.tw = Math.max(0, (o.tw || 0) - dt); return face; };
/* nhân vật chính: thân giữ một dáng. Đánh chỉ thấy ở vũ khí (vung, đâm, giật nhẹ) và vệt sáng */
function lead(e, h, x, y, q, ox, oy, dt) {
  const die = B.over === 'lose', fly = A.fly > .5 && !die, w = L.styleOf(st), fx = turn(A, h.face, dt); let up = 0;
  A.run = ease(A.run || 0, h.move && !die && !fly ? 1 : 0, 11, dt); A.ln = ease(A.ln || 0, h.move && !die ? fly ? .09 : .075 : 0, 8, dt);
  A.idle = A.aim === undefined ? 9 : A.idle + dt; const fight = A.idle < 1.5, u = 1 - (A.h || 0), hitN = A.h > 0 ? Math.sin(u * 3.14) : 0;
  let s = poseSp(), s2 = null, m2 = 0, rot = A.ln + (fly && !calm ? Math.sin(time * 1.7) * .018 : 0);
  if (fly) { up = 13 + (calm ? 0 : Math.sin(time * 2.4) * 1.8); ride(e.x, e.y - up + 3, 66, A.fly, q, ox, oy, 1); rot += Math.sin(A.ang || 0) * (A.ln / .09) * .1; } else if (chayThat()) { if (A.run > .3) { const u = (A.wd / 84 % 1 + 1) % 1 * 4, i = u | 0, k = u - i; s = poseSp('x' + (i + 1)); if (k > .62) { s2 = poseSp('x' + ((i + 1) % 4 + 1)); m2 = (k - .62) / .38; } } } else s = stepSp('d' + TK(), s, A.wd / 84, A.run);
  A.hb = ease(A.hb || 0, fight ? hitN * .035 : 0, 18, dt); rot = die ? -1.4 * Math.min(1, endT * 3) : rot + A.hb; const body = (al) => { blit(s, x, y - up * q, fx, rot * fx, A.fl > 0, al); if (s2) blit(s2, x, y - up * q, fx, rot * fx, false, al * m2); if (A.tw > 0 && !calm) blit(s, x, y - up * q, -fx, -rot * fx, false, al * .55 * A.tw / .07); };
  const al = B.buff.ne > 0 ? .5 : 1; if (w < 0 || die || window.THAN[TK()][8] === 999) { body(al); return; }
  // bàn tay (đứng dưới đất) hoặc vũ khí tự bay cạnh vai (đang cưỡi kiếm)
  const r = window.THAN[TK()], hx = fly ? 27 : r[6], hy = fly ? -52 + (calm ? 0 : Math.sin(time * 2.1 + 1) * 2) : r[7], F = fx, rest = fly ? w === 1 ? 0 : -1.15 : (w === 1 ? 12 : w === 3 ? -55 : r[8] ?? (w === 2 ? (st.hero ? -60 : -108) : 114)) * Math.PI / 180, aim = fight ? F > 0 ? A.aim : Math.PI - A.aim : rest;
  A.wl ??= rest; A.wl += near(A.wl, aim) * (1 - Math.exp(-dt * (fight ? 20 : 7))); A.wa = F > 0 ? A.wl : Math.PI - A.wl; // góc tính theo người, nên quay mặt thì vũ khí quay theo luôn
  A.wo = ease(A.wo || 0, fight && (w === 0 || w === 3) ? A.sd * (w ? .75 : 1.15) : 0, fight ? 19 : 7, dt); A.wt = ease(A.wt || 0, fight ? w === 2 ? hitN * 30 : w === 1 ? -hitN * 6 : 0 : 0, 26, dt);
  const cr = Math.cos(rot * fx), sr = Math.sin(rot * fx), px = hx * fx * cr - hy * sr, py = hx * fx * sr + hy * cr, back = fight && Math.sin(A.wa) < -.75 && !fly; // chĩa lên trên thì nằm sau lưng
  const wp = () => blit(armSp(w), x + (px + Math.cos(A.wa) * A.wt) * q, y + (py - up + Math.sin(A.wa) * A.wt) * q, F, (A.wl + A.wo) * F, false, al);
  if (back) wp(); body(al); if (!back) wp();
}
const isReal = () => !ui.ve && !!V.lead.small(st.hero, rlm());
const leadSp = () => { const { im, q } = V.lead.small(st.hero, rlm()), H = 100, k = H / q.h; return sprite('real' + V.lead.now(st.hero, rlm()), 110, 116, 55, 108, .92, g => { let a = im, w = im.width, h = im.height; const u = g.getTransform().a * k; while (w * .5 > q.w * u * 1.4) { const b = document.createElement('canvas'); b.width = w = w >> 1; b.height = h = h >> 1; const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, w, h); a = b; } g.imageSmoothingQuality = 'high'; g.drawImage(a, -q.cx * k, 2 - H, q.w * k, q.h * k); mood(g, .86, 1.06, .22); }); };
const heroSp = (id, sw, o) => isReal() ? leadSp() : manSp(id, sw, o, .68, o.key), heroKey = (id, sw, o) => isReal() ? 'real' + V.lead.now(st.hero, rlm()) : 'm' + id + sw + o.key;
const petSp = (p, sw) => sprite('p' + p.k + p.mut + sw, 110, 90, 55, 80, .82, g => { V.pet(g, L.PETS[p.k].id, p.mut, .4, { swing: sw }); mood(g, .94, 1.05, .1); }), 
// khung thật trong images/generated/linh-thu-trong-tran.webp (cong-cu/dong-thu.py): 0 đứng, 1 và 2 là hai sải chân hoặc cánh lên, cánh xuống
  THUH = [0, 2, -1, -1, 4, 6], thuSp = (p, i) => { const r = THUH[p.k], im = r >= 0 && V.get('thu'); return im ? sprite('pb' + p.k + p.mut + i, 110, 90, 55, 80, .82, g => { g.imageSmoothingQuality = 'high'; g.drawImage(im, i * 300, (r + (p.mut ? 1 : 0)) * 260, 300, 260, -53.8, -88.2, 108, 93.6); mood(g, .94, 1.05, .1); }) : null; }, THUN = [1, 0, 2, 0], petK = p => [ 'f', 'f', 's', 6, 4, 4][p.k];
function blit(s, x, y, face, rot, white, al = 1) { // x, y tính bằng điểm ảnh thật
  const xa = s.xa ||= Math.hypot(Math.max(s.ox, s.a.width - s.ox), Math.max(s.oy, s.a.height - s.oy)) + 2; if (x < -xa || y < -xa || x > W * D + xa || y > H * D + xa) return; // nằm hẳn ngoài màn thì khỏi vẽ
  const a = Math.cos(rot), b = Math.sin(rot); c.setTransform(a * face, b * face, -b, a, x, y);
  if (al < 1) c.globalAlpha = al;
  c.drawImage(s.a, -s.ox, -s.oy); if (white) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = .45 * al; c.drawImage(s.a, -s.ox, -s.oy); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; } // trúng đòn thì lóe sáng
  if (al < 1) c.globalAlpha = 1;
}
/* nền map: ô gạch lặp lại và vật trang trí rải theo tọa độ, nên map không có điểm cuối */
const TILE = 360, tileW = () => land9()?.dat ? 620 : TILE;
const tileSp = n => { let s = sprites.get('t' + n); if (!s) { const q = Z() * D, a = document.createElement('canvas'); a.width = a.height = Math.round(tileW() * q); if (land9()?.dat) { const im = V.get('d_' + L.MAPS[B.map].id), g = a.getContext('2d'); g.imageSmoothingQuality = 'high'; if (im) { g.drawImage(im, 0, 0, a.width, a.height); s = { a }; g.fillStyle = '#2c2d24'; g.globalAlpha = .26; g.fillRect(0, 0, a.width, a.height); sprites.set('t' + n, s); } return a; } const g = a.getContext('2d'); g.scale(a.width / TILE, a.height / TILE); V.ground(g, n, TILE); s = { a }; sprites.set('t' + n, s); } return s.a; };
// cảnh vật nhìn từ trên xuống, bóng đổ đã nằm trong hình; đá và ao vẽ chung với nền, tán cây và mái nhà che được chân người đứng sau
const flat = () => !!rl('caya'), flatSp = k => { const { im, t } = rl(k) || rl('caya'), w = t[2] / 2.6, h = t[3] / 2.6; return sprite('ph' + k, w, h, w / 2, h / 2, 1, g => { g.imageSmoothingQuality = 'high'; g.drawImage(im, t[0], t[1], t[2], t[3], -w / 2, -h / 2, w, h); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .26; g.fillStyle = '#2c2d24'; g.fillRect(-w / 2, -h / 2, w, h); }); };
const flatK = d => { const v = Math.abs(d.x * 7 + d.y * 13 | 0); return d.k === 'p' ? 'ao' : d.k === 'm' ? 'nha' : d.k === 'b' ? 'da' + 'bcd'[v % 3] : d.i === 1 ? 'da' + 'abcd'[v % 4] : 'cay' + (d.i ? (rl('cayf') ? 'def'[v % 3] : 'de'[v % 2]) : 'abc'[v % 3]); }, low9 = () => true;
const PT = ['ruong', 'tuyen', 'bia', 'thao'], landSp = (n, d, m) => d.k === 'd' && rl('cay') ? realSp('d' + d.i, ['cay', 'da', 'nha'][d.i], [1, 1, .82][d.i], d.i === 1 && d.x & 1) : d.k === 'b' && rl('da') ? realSp('b' + (d.x * 7 + d.y & 1), 'da', .72 + (d.x * 7 + d.y & 1) * .16, d.x * 7 + d.y & 1) : d.k === 'm' && rl('nha') ? realSp('m', 'nha', 1.18) : d.k === 'd' ? decoSp(n, d.i) : d.k === 'b' ? sprite('lb' + m, 64, 74, 32, 62, 1, g => V.land(g, 'b', m)) : d.k === 'm' ? sprite('lm' + m, 190, 186, 95, 168, 1, g => V.land(g, 'm', m)) : sprite('lo' + d.t, 80, 68, 40, 56, 1, g => V.land(g, 'poi', PT.indexOf(d.t)));
const decoSp = (n, i) => sprite('d' + n + i, 120, 150, 60, 130, 1, g => V.deco(g, n, i));

const bladeSp = ev => { const u = ev ? .95 : .6; return sprite('ld' + !!ev, 24 * u, 72 * u, 12 * u, 34 * u, 1, g => { g.scale(u, u); V.f(g, 'M-4 24L-3 -20L0 -28L3 -20L4 24Z', ev ? '#ffd84a' : '#eef6f2', 1.8); V.f(g, 'M-9 24L9 24M0 24L0 34', null, 3.4, '#c8402f'); }); };
const shotSp = w => w === 1 && V.get('muiten') ? sprite('shten', 72, 36, 48, 18, 1, g => { const im = V.get('muiten'); g.imageSmoothingQuality = 'high'; g.drawImage(im, -36, -27 * im.height / im.width, 54, 54 * im.height / im.width); }) : sprite('sh' + w, 72, 36, 48, 18, 1, g => { if (w === 1) { const G = g.createLinearGradient(0, -1.6, 0, 1.6); G.addColorStop(0, '#c9a27a'); G.addColorStop(1, '#4a2c1a'); g.fillStyle = G; g.fillRect(-30, -1.1, 38, 2.2); g.fillStyle = '#dfeaf0'; g.beginPath(); g.moveTo(17, 0); g.lineTo(7, -3.2); g.lineTo(9, 0); g.closePath(); g.fill(); g.fillStyle = '#7d95a3'; g.beginPath(); g.moveTo(17, 0); g.lineTo(7, 3.2); g.lineTo(9, 0); g.closePath(); g.fill(); for (const [d, k] of [[-1, '#e9e4d8'], [1, '#a59c8c']]) { g.fillStyle = k; g.beginPath(); g.moveTo(-19, 0); g.lineTo(-24, d * 3.6); g.lineTo(-33, d * 4); g.lineTo(-30, 0); g.closePath(); g.fill(); } } else if (w === 9) V.f(g, 'M-8 -13Q14 0 -8 13Q2 0 -8 -13Z', '#bff0e4', 1.4); else V.f(g, 'M-18 0H4', null, 3.4, '#ffe3f0'); });
const fruitSp = () => sprite('qua', 44, 44, 22, 32, 1, g => { const im9 = V.get('qua'); if (im9) { const z = 34 / Math.max(im9.width, im9.height); g.drawImage(im9, -im9.width * z / 2, 9 - im9.height * z, im9.width * z, im9.height * z); return; } V.f(g, 'M0 8C-16 8 -16 -13 -5 -13Q-1 -13 0 -10Q1 -13 5 -13C16 -13 16 8 0 8Z', '#f0484a', 2.6); V.f(g, 'M-8 -4Q-8 -8 -5 -9', null, 3, '#ffc2b0'); V.f(g, 'M0 -10Q0 -16 3 -19', null, 3, '#5a3a22'); V.f(g, 'M2 -15Q9 -24 16 -18Q11 -11 2 -15Z', '#6fe07a', 2); });
/* chuyển động mượt: luật chạy 60 nhịp một giây, còn hình vẽ thì nằm giữa hai nhịp theo đúng thời điểm của khung hình */
const movers = () => [B.hero, ...B.mates, ...B.foes, ...B.shots, ...B.bolts];
const mark = () => { for (const o of movers()) { o.px = o.x; o.py = o.y; } B.spin0 = B.spin; };
function between2(a, f) { // đặt mọi vật vào vị trí giữa hai nhịp, vẽ xong trả lại chỗ cũ
  const L1 = movers(), sp = B.spin;
  for (const o of L1) { o.rx = o.x; o.ry = o.y; const dx = o.x - o.px, dy = o.y - o.py; if (dx * dx + dy * dy < 3600) { o.x = o.px + dx * a; o.y = o.py + dy * a; } }
  if (Math.abs(sp - B.spin0) < 1) B.spin = B.spin0 + (sp - B.spin0) * a;
  f(); B && (B.spin = sp); for (const o of L1) { o.x = o.rx; o.y = o.ry; }
}
let cam = null;
/* vẽ sẵn mọi hình của map ngay lúc vào trận, để đang chạy không bị khựng khi gặp thứ mới */
let gen = 0;
// đang ở Sảnh và rảnh tay thì tải dần ảnh của các trang khác, mỗi lần một tấm
const NEN = { tn: 'gio', hs: 'rung', lt: 'bien', ml: 'gio', tm: 'luanen', dt: 'mua', cn: 'gio', tc: 'tuyet' };
const NHAC = { tn: 'thien-nam', hs: 'huyet-sac', lt: 'loan-tinh', ml: 'mo-lan', tm: 'truy-ma', dt: 'dai-tan', cn: 'con-ngo', tc: 'tieu-cuc' };
// ở Sảnh, tải dần từng file: trước hết mọi thứ của trận sắp đánh (hình rồi tiếng), sau mới tới các màn khác. Người mới đang chọn nhân vật thì khoan, nhường mạng cho hình đang cần
const idle = () => { if (!st.chosen || st.path < 0) { V.dau(); return setTimeout(idle, 1500); } const mp = lastMap(), a = [...need(mp), ...sau(mp), ...['tran.mp3', 'tran.json', NHAC[L.MAPS[mp].id] + '.mp3', 'nen-' + NEN[L.MAPS[mp].id] + '.mp3', 'loi-trum.mp3', 'loi-tran.mp3', 'loi-chieu.mp3', ...new Set(L.team(st).flatMap(c => Object.values(V.loi.data?.dong_hanh?.[c.look] || {}).map(x => x.p?.[0]).filter(Boolean)))].map(f => 'audio/' + f), 'quai', 'sach', 'phu', ...L.MAPS.map(m => CANH.includes(m.id) ? 'm_' + m.id : 'bg' + m.bg), ...V.lead.files(V.lead.now(st.hero, rlm())), ...(window.THAN[TK() + 'x1']?.[9] ? [window.THAN[TK() + 'x1'][9]] : []), 'bgt', 'bgb', 'bgd', 'dpv', 'co', 'bgs', 'bgh', ...Object.keys(L.SKINFROM).filter(k => L.mapOpen(st, L.MAPS.findIndex(m => m.id === L.SKINFROM[k].map))).map(k => `nv${st.hero}s${k}`)].filter((n, i, A) => !V.has(n) && A.indexOf(n) === i); const go = () => { if (B || !$('#tai').hidden) return setTimeout(go, 4000); const n = a.shift(); if (n) (n.startsWith('audio/') ? fetch(n, { priority: 'low' }).then(r => r.arrayBuffer()).catch(() => {}) : V.load([n])).then(() => setTimeout(go, 60)); }; go(); };
addEventListener('load', () => setTimeout(idle, 1800));
async function enter(map, thap = 0, tuan = null) {
  V.am?.khoan?.(1);
  const m = L.MAPS[map], id = ++gen, box = $('#tai'), bar = box.querySelector('i'); box.style.setProperty('--b', `url(${D9(CANH.includes(m.id) ? 'm_' + m.id : 'bgh')})`); box.querySelector('b').textContent = tuan ? 'Đại yêu' : thap ? 'Trấn Yêu Tháp' : m.name; bar.style.transform = 'scaleX(.02)'; box.hidden = false; const go = v => { bar.style.transform = `scaleX(${v})`; }, wait = ms => new Promise(r => setTimeout(r, ms));
  await Promise.race([Promise.all([V.load(need(map), v => go(v * .5)), V.fx.load()]), wait(15000)]); if (id !== gen) return;
  B = new L.Arena(st, map, hardSel, thap, tuan); B.hold = 1; acc = 0; fx.length = 0; V.fx.clear(); V.fx.rank = rlm() + 1; tryK = ''; mac9(); V.lead.skin = st.skin && !st.hide ? st.skin : ''; spoils.length = khui.length = 0; V.canh.clear(); A = {}; endT = 0; trail = []; banner = null; wait9.length = feeds.length = cho9.length = 0; tam9(); sprites.clear(); lastZ = B.z; cam = null; words.clear(); Object.assign(joy, { id: null, on: false, x: 0, y: 0 }); draw(); await wait(80);
  const S = steps(); let i = 0; await new Promise(done => { const run = () => { const t = performance.now(); while (i < S.length && performance.now() - t < 14) S[i++](); go(.5 + .5 * i / S.length); i < S.length ? setTimeout(run) : done(); }; run(); });
  A.z0 = Z() * D; B.hold = 0; V.lead.nghi(V.lead.now(st.hero, rlm())); if (bgc) { bgc.width = bgc.height = 0; bgn = -1; } V.am?.khoan?.(0); { const b0 = B, l = sau(map).filter(n => !V.has(n)); if (V.has('mon')) ['mon', 'mats', 'vuon'].forEach(giai); if (l.length) (async () => { for (let i = 0; i < l.length; i += 3) { await V.load(l.slice(i, i + 3)); if (B !== b0) return; if (!i) await Promise.all(['mon', 'mats', 'vuon'].map(giai)); for (const k of sprites.keys()) if (k[0] === 'k') sprites.delete(k); } })(); } /* hình đồ nhặt về tới thì dựng lại biểu tượng */ A.pal = time; V.loi.ready(B.def.boss || L.MAPS[B.map].boss, B.mates.filter(m => m.c).map(m => m.c.look)); if (rlm() > 0 && Math.random() < .5) V.loi.chieu(st.hero ? 'uyen' : 'han', 'ngu_kiem', 1); else say1('vao_tran'); { const m = pal9(); if (m) setTimeout(() => B && V.loi.mate(m, 'vao', 1), 3600); } box.classList.add('out'); tune(); setTimeout(() => { box.hidden = true; box.classList.remove('out'); }, 320);
}
// mọi hình của trận, chia thành từng việc nhỏ
function steps() {
  const trum = B.def.boss || L.MAPS[B.map].boss, a = [...warmS(), ...V.fx.steps(st.hero)], o = meO(), fly = rlm() > 1, all = f => { for (let i = 0; i < V.chay.N; i++) a.push(() => f(i / V.chay.N + .001)); };
  const walk = (k, f) => { for (const l of [.33, .66, 1]) for (let i = 0; i < STEP; i++) a.push(() => stepSp(k, f(), (i + .1) / STEP, l)); };
  if (posed()) { a.push(() => { poseSp(); if (L.styleOf(st) >= 0) armSp(L.styleOf(st)); }); if (!fly) if (chayThat()) for (let i = 1; i < 5; i++) a.push(() => poseSp('x' + i)); else walk('d' + TK(), () => poseSp()); } else fly ? a.push(() => heroSp(B.K.id, 0, o)) : walk(heroKey(B.K.id, 0, o), () => heroSp(B.K.id, 0, o));
  for (const m of B.mates) m.pet ? thuSp(m.pet, 0) ? [1, 2].forEach(i => a.push(() => thuSp(m.pet, i))) : all(d => gait('p' + m.pet.k + m.pet.mut + 0, petSp(m.pet, 0), petK(m.pet), d)) : fly ? a.push(() => manSp(m.c.look, 0, {}, .56, '')) : buoc('dh_' + m.c.look) ? [1, 2, 3, 4].forEach(i => a.push(() => buocMan(m.c.look, i))) : walk('m' + m.c.look, () => manSp(m.c.look, 0, {}, .56, ''));
  for (const k of [...B.def.foes, trum]) for (const v of L.FOES[k].boss ? [0] : [0, 1, 2, 3]) a.push(() => V.canh.warm(foeSp(k, 0, 1, v)));
  for (const [k, g] of [...B.def.foes.flatMap(k => [1, 1.45, 1.8].map(g => [k, g])), [trum, 1]]) for (const v of g > 1 || L.FOES[k].boss ? [0] : [0, 1, 2, 3]) buoc(foeK(k, v)) ? [1, 2].forEach(i => a.push(() => buocFoe(k, g, v, i))) : V.chay.KIND[k] ? all(d => gait(k + g + 'v' + v, foeSp(k, 0, g, v), V.chay.KIND[k], d)) : walk(k + g + 'v' + v, () => foeSp(k, 0, g, v));
  a.push(...V.canh.warmTro); for (const r of [0, 1, 2, 3]) for (const o of [0, 1]) a.push(() => boxSp(r, o)); // mặt nạ cháy và rương: trước đây con đầu tiên bị thiêu, rương đầu tiên rơi ra làm khựng
  return a;
}
/* bóng mềm, vũng nước, bụi cỏ, ánh sáng và sương của từng map */
const once = {}, bake1 = (k, w, h, f) => once[k] ||= (() => { const a = document.createElement('canvas'); a.width = w; a.height = h; f(a.getContext('2d'), w, h); return a; })();
const shad = () => bake1('bong', 128, 44, g => { g.scale(1, .34); const G = g.createRadialGradient(64, 64, 6, 64, 64, 63); G.addColorStop(0, '#0a0b08b0'); G.addColorStop(.35, '#0a0b0874'); G.addColorStop(.65, '#0a0b082c'); G.addColorStop(1, '#060a1000'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); });
const AIR = { tn: ['#ffe2a8', '#0b1a1c', '#dfeee6'], hs: ['#ff9a8a', '#1a0a12', '#d8b8c0'], lt: ['#c8f0ff', '#06182a', '#cfe8f0'], ml: ['#ffdf9a', '#1c1608', '#f0e6cc'], tm: ['#ff8a4a', '#1a0808', '#c89a80'], dt: ['#9affc8', '#07130f', '#a8d0bc'], cn: ['#fff0c8', '#101420', '#e6e8f0'], tc: ['#d8f0ff', '#0a1424', '#f0f8ff'] };
const airC = (w, h) => { const id = L.MAPS[B.map].id, k = id + w + 'x' + h; if (once.airK !== k) { once.air = null; once.airK = k; } const [l, d] = AIR[id]; return bake1('air', Math.ceil(w / 3), Math.ceil(h / 3), (g, W, H) => { let G = g.createRadialGradient(W * .1, 0, 0, W * .1, 0, H * .8); G.addColorStop(0, l + '4a'); G.addColorStop(.5, l + '16'); G.addColorStop(1, l + '00'); g.fillStyle = G; g.fillRect(0, 0, W, H); G = g.createRadialGradient(W / 2, H * .47, H * .26, W / 2, H * .5, H * .72); G.addColorStop(0, d + '00'); G.addColorStop(.6, d + '55'); G.addColorStop(1, d + 'c0'); g.fillStyle = G; g.fillRect(0, 0, W, H); }); };
const mist = () => bake1('suong', 256, 128, g => { for (let i = 0; i < 26; i++) { const a = i * 2.4, x = 128 + Math.cos(a) * i * 3.6, y = 64 + Math.sin(a) * i * 1.5, r = 20 + i * 7 % 22, G = g.createRadialGradient(x, y, 0, x, y, r); G.addColorStop(0, '#ffffff1c'); G.addColorStop(1, '#ffffff00'); g.fillStyle = G; g.fillRect(0, 0, 256, 128); } });
let khi9 = null; // sương và ánh sáng gộp chung một lớp nhỏ: bốn lớp sương với một lớp ánh sáng chỉ còn tô màn hình một lần
function air(cx, cy) {
  const z = Z(), M = mist(), t = calm ? 0 : time, Q = khi9 ||= document.createElement('canvas'), qw = Math.ceil(W / 3), qh = Math.ceil(H / 3); if (Q.width !== qw || Q.height !== qh) { Q.width = qw; Q.height = qh; }
  const k = Q.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, qw, qh); k.scale(qw / W, qh / H); k.globalAlpha = .34;
  for (let i = 0; i < 4; i++) { const w = 620 + i * 90, px = (((i * 397 - cx * z * (1.05 + i * .06) + t * (9 + i * 4)) % (W + w)) + W + w) % (W + w) - w, py = (((i * 283 - cy * z * (1.05 + i * .06)) % (H + 300)) + H + 300) % (H + 300) - 300; k.drawImage(M, px, py, w, 300); }
  k.globalAlpha = 1; k.drawImage(airC(W, H), 0, 0, W, H); c.globalAlpha = 1; c.drawImage(Q, 0, 0, W, H);
  const g = grain(), o = calm ? 0 : (time * 24 | 0) * 37 % 128; c.globalAlpha = .5; for (let x = -o; x < W; x += 256) for (let y = -(o * 3 % 128); y < H; y += 256) c.drawImage(g, x, y, 256, 256); c.globalAlpha = 1;
}
const grain = () => bake1('hat', 256, 256, g => { const I = g.createImageData(256, 256); for (let i = 0; i < I.data.length; i += 4) { const v = Math.random(); I.data[i] = I.data[i + 1] = I.data[i + 2] = v > .5 ? 255 : 0; I.data[i + 3] = Math.abs(v - .5) * 44; } g.putImageData(I, 0, 0); });
const warm = () => warmS().forEach(f => f());
function warmS() { // từng hình một, để trải ra nhiều khung được
  const n = B.def.bg, o = meO(), k = o.key, a = [() => tileSp(n)], on = f => a.push(f);
  if (!flat()) for (let i = 0; i < 3; i++) on(() => decoSp(n, i));
  if (flat()) for (const k of ['ao', 'nha', 'caya', 'cayb', 'cayc', 'cayd', 'caye', ...(rl('cayf') ? ['cayf'] : []), 'daa', 'dab', 'dac', 'dad']) on(() => flatSp(k)); else { on(() => landSp(n, { k: 'b' }, B.map)); for (const x of [0, 1]) { on(() => landSp(n, { k: 'd', i: 1, x, y: 0 }, B.map)); on(() => landSp(n, { k: 'b', x, y: 0 }, B.map)); } on(() => landSp(n, { k: 'm' }, B.map)); }
  for (const t of PT) on(() => landSp(n, { k: 'poi', t }, B.map));
  if (!posed()) on(() => manSp(B.K.id, 0, o, .68, k)); for (const m of B.mates) on(() => m.pet ? petSp(m.pet, 0) : manSp(m.c.look, 0, {}, .56, '')); for (const f of B.def.foes) for (const g of [1, 1.45, 1.8]) on(() => foeSp(f, 0, g)); on(() => foeSp(B.def.boss || L.MAPS[B.map].boss, 0, 1)); // trùm dựng sẵn từ đầu, lúc nó ra không khựng
  for (const f of [fruitSp, () => bladeSp(0), () => bladeSp(1), () => shotSp(1), () => shotSp(9), () => shotSp(3)]) on(f); for (const x of ['#5dff9a', '#ffe58a', ...V.RC, ...QC]) on(() => halo(x));
  if (!flat()) on(() => {const l = B.world.view(B.hero.x - 900, B.hero.y - 900, B.hero.x + 900, B.hero.y + 900); for (const d of l) if (d.k === 'p') { V.land(c, 'p', B.map); break; } });
  return a;
}

/* đồ rơi: nằm trên đất, tỏa sáng theo phẩm chất, tự bay về khi nhân vật tới gần. Đồ đã vào túi ngay lúc rớt nên không bao giờ mất. */
const spoils = [];
const spill = (f, col, r, icon) => { const a = Math.random() * 6.28, d = 26 + Math.random() * 30; if (spoils.length > 24) spoils.shift(); spoils.push({ x0: f.x, y0: f.y, x: f.x + Math.cos(a) * d, y: f.y + Math.sin(a) * d, col, r, icon, t: 0 }); };
const RAY = [0, 70, 120, 190, 250]; // chiều cao cột sáng theo phẩm
const halo = col => sprite('g' + col, 120, 120, 60, 60, 1, g => { g.translate(-60, -60); const G = g.createRadialGradient(60, 60, 4, 60, 60, 58); G.addColorStop(0, col); G.addColorStop(.35, col + '88'); G.addColorStop(1, col + '00'); g.fillStyle = G; g.fillRect(0, 0, 120, 120); });
const ray = (col, r) => sprite('y' + col + r, 30, RAY[r] + 4, 15, RAY[r], 1, g => { g.translate(-15, -RAY[r]); const G = g.createLinearGradient(0, 0, 0, RAY[r]); G.addColorStop(0, col + '00'); G.addColorStop(1, col); g.fillStyle = G; g.globalAlpha = .55; g.fillRect(3, 0, 24, RAY[r]); g.globalAlpha = .9; g.fillRect(11, 0, 8, RAY[r]); });
/* tấm hình đồ nhặt giải nén sẵn ngoài luồng vẽ: trước đây món đầu tiên rơi ra làm khựng 55 tới 80 mili giây */
const BIT = V.bit = {}, giai = n => BIT[n] === undefined && window.createImageBitmap ? (BIT[n] = null, fetch(`${D9(n)}`).then(r => r.blob()).then(b => createImageBitmap(b)).then(b => { BIT[n] = b; }).catch(() => {})) : null;
const token = (col, icon) => sprite('k' + col + icon, 44, 44, 22, 22, 1, g => { g.translate(-22, -22); const N = (BIT.mats || V.get('mats')); g.shadowColor = '#000a'; g.shadowBlur = 4; g.shadowOffsetY = 2; if (icon === 'C') { if (N) g.drawImage(N, 1080, 0, 180, 180, 4, 4, 36, 36); return; } if (icon[0] === 'P') return V.herb(g, +icon.slice(1), 7, 6, 30); if (icon[0] === 'M') { const [x, y] = icon.slice(1).split(','), m = (BIT.mon || V.get('mon')); if (m) g.drawImage(m, x * 180, y * 180, 180, 180, 2, 2, 40, 40); return; } const [r, y] = icon.split(','); y ? V.item(g, +y, +r, 7, 7, 30) : N && g.drawImage(N, 900, 0, 180, 180, 4, 4, 36, 36); });
/* rương: màu đai theo phẩm chất, mở rồi thì nắp bật ra, mờ dần. images/generated/ruong.webp: 4 cột phẩm, hàng trên đóng, hàng dưới mở */
const khui = [], boxC = c => c.k ? '#ff8fc4' : V.RC[c.r], boxSp = (r, o) => sprite('ruong' + r + o, 60, 60, 30, 46, .8, g => { const im = V.get('ruong'), n = im && im.width / 4; if (im) g.drawImage(im, Math.min(3, r) * n, o * n, n, n, -30, -46, 60, 60); });
function drawChests(dt, X, Y) {
  for (const o of B.chests) { if (o.car) continue; const u = Math.min(1, o.t * 2.8), x = X(o.x0 + (o.x - o.x0) * u), y = Y(o.y0 + (o.y - o.y0) * u - Math.sin(u * Math.PI) * 46), beat = calm ? .85 : .75 + .25 * Math.sin(time * 4 + o.x), r = Math.min(3, o.r); if (Math.abs(x - cv.width / 2) > cv.width || Math.abs(y - cv.height / 2) > cv.height) continue;
    blit(halo(boxC(o)), x, y - 8 * Z() * D, 1, 0, false, beat * (.3 + r * .16)); if (r > 1 && u === 1) blit(ray(boxC(o), r), x, y - 10 * Z() * D, 1, 0, false, beat * .8); blit(boxSp(r, 0), x, y, 1, u < 1 ? (1 - u) * .5 : 0, false); }
  for (let i = khui.length; i--;) { const o = khui[i]; if ((o.a += dt) > 1.5) { khui.splice(i, 1); continue; } blit(halo(boxC(o)), X(o.x), Y(o.y - 8), 1, 0, false, Math.max(0, 1 - o.a)); blit(boxSp(Math.min(3, o.r), 1), X(o.x), Y(o.y), 1, 0, false, Math.min(1, (1.5 - o.a) * 2)); }
}
const open9 = c => { if (!c || c.r === undefined) return; khui.push({ ...c, a: 0 }); V.fx.bits(c.x, c.y - 14, 8 + c.r * 5, boxC(c), 150, { up: 170, z: 16 }); };
function drawSpoils(dt, X, Y) {
  drawChests(dt, X, Y);
  const h = B.hero, reach = 90 * (1 + B.s.mag / 100);
  for (let i = spoils.length; i--;) {
    const o = spoils[i]; o.t += dt; const u = Math.min(1, o.t * 2.6);
    if (o.go || (o.t > .9 && Math.hypot(h.x - o.x, h.y - o.y) < reach) || o.t > 12) { o.go = (o.go || 0) + dt * 3.2; if (o.go >= 1) { spoils.splice(i, 1); fx.push({ t: 0, d: .35, k: 'ring', c: o.col }); V.am.play('nhat', .06); if (o.r > 1) { V.fx.aura(h, o.col); V.fx.bits(h.x, h.y - 20, 10, o.col, 150, { up: 120, z: 20 }); } continue; } }
    const v = o.go ? o.go * o.go : 0, bx = o.x0 + (o.x - o.x0) * u, by = o.y0 + (o.y - o.y0) * u - Math.sin(u * Math.PI) * 40;
    const x = X(bx + (h.x - bx) * v), y = Y(by + (h.y - 20 - by) * v), beat = calm ? .85 : .72 + .28 * Math.sin(time * 5 + i);
    blit(halo(o.col), x, y, 1, 0, false, beat * (.45 + o.r * .14)); if (o.r && u === 1 && !o.go) blit(ray(o.col, o.r), x, y, 1, 0, false, beat);
    if (o.icon !== null) blit(token(o.col, o.icon), x, y - (calm ? 0 : Math.sin(time * 3 + i) * 3 * Z() * D), 1, 0, false);
  }
}

/* phi kiếm dưới chân: hướng theo đường đi, sau đuôi là vệt sáng */
function ride(x, y, l, al, q, ox, oy, bare, me) { const k = ['#9fe8d8', '#9fe8d8', '#7fe0ff', '#ffc46a', '#c79bff', '#ffd98a'][rlm()] || '#7fe0ff', h = B.hero; let a = me ? me.a : A.ang ?? (h.face < 0 ? Math.PI : 0); c.setTransform(q, 0, 0, q, ox, oy); c.save(); c.translate(x, y); c.scale(1, .55); c.globalAlpha = Math.min(1, al * 1.6); const sy = Math.atan2(Math.sin(a), Math.cos(a)); if (me ? me.v > .15 : h.move) V.fx.streak(c, 0, 0, sy, l * (me ? .9 + me.v * 1.7 : 1.9), l * .3, k, al * .8); V.fx.glow(c, 0, 0, l * 1.3, k, al * .5); c.globalAlpha = Math.min(1, al * 1.6); if (!bare) V.fx.blade(c, 0, 0, sy, l * 1.25); c.restore(); c.globalAlpha = 1; }
const BC = { hon: '#8affd0', tac: '#ff7a4a', phap: '#ff5ad0', thiem: '#ff7a1f', yeu: '#ff5a8a', ala: '#8aff5a', bp: '#6fd0ff', chu: '#b06aff', su: '#8aff5a' };
const HC = { set: '#b9b4ff', hoa: '#ff9a3c', bang: '#bff0ff', kiem: '#9fe8ff', gio: '#ffb3dc', phu: '#d9ffe8' };
const TINTED = { hoa: 1, bang: 1, set: 1 };
const DONC = ['#fff', '#e3a8ff', '#8fd4ff']; /* màu số sát thương: người trắng (chí mạng vàng), linh thú tím, đồng hành xanh lam */
function events() {
  const id = B.K.id, h = B.hero; let hits = 0, snd = 0;
  const add = o => { if (fx.length < 170) fx.push({ t: 0, ...o }); };
  const soDon = (f, b) => { /* một số nổi cho một bên đánh: gom trong 0,45 giây, hết chỗ thì để dành lượt sau */
    if (hits >= 8 || fx.length >= 110 || fx.reduce((n, o) => n + !!o.nb, 0) >= 36) return; hits++; (f.dn ||= [0, 0, 0])[b] = time + .45; const chi = f.dc >> b & 1, z = chi || f.chief ? 17 : 13; let ny = f.y - 46 * f.big;
    for (let i = 0; i < 4 && fx.some(o => o.nb && Math.abs(o.x - f.x) < 46 && Math.abs(o.y - ny) < 17); i++) ny -= 17;
    add({ d: .6, k: 'txt', nb: 1, x: f.x, y: ny, s: num(f.sd[b]) + (chi ? '!' : ''), c: b ? DONC[b] : chi ? '#ffd84a' : '#fff', z }); f.sd[b] = 0; f.dc &= ~(1 << b);
  };
  for (const e of B.ev) {
    const f = e.f;
    if (e.type === 'hit') { f.lk = e.kind; if (e.crit && (f.chief || f.elite)) V.canh.freeze(.04); if (e.kind !== 'doc') { f.fl = .05; f.rc = 1; f.ra = Math.atan2(f.y - h.y, f.x - h.x); } if (ui.dmg) { const b = e.ai, q = (f.sd ||= [0, 0, 0]); q[b] += e.d; if (e.crit) f.dc = (f.dc || 0) | 1 << b; if (time >= (f.dn?.[b] || 0)) soDon(f, b); } if (e.kind !== 'doc') { if (snd++ < 6) V.fx.spark(f.x, f.y, HC[e.kind] || '#ffe2a0', e.crit ? 9 : 5, f.ra); V.am.play(e.crit ? 'chi' : 'trung', .07); } }
    else if (e.type === 'die') { if (ui.dmg && f.sd) for (let b = 0; b < 3; b++) if (f.sd[b]) soDon(f, b); const g = f.f.boss ? 1.9 : f.big, k = f.lk === 'phu' && !f.f.boss ? ['chem', 'moc', 'bang', 'hoa', 'tho', 'xa'][f.el] || 'xa' : f.lua ? 'hoa' : f.lk === 'danh' || f.lk === 'dai' ? ['chem', 'xa', 'xa', 'gio'][B.w] || 'xa' : { don: 'xa', lan: 'xa', kiem: 'chem', no: 'hoa' }[f.lk] || f.lk; V.canh.fall(f, foeSp(f.k, 0, f.f.boss ? 1 : f.big, foeV(f)), k, h, g, f.f.boss && ngaSp(f.k)); if (!TINTED[k] && (f.f.boss || k === 'xa')) V.fx.puff(f.x, f.y, 20 * f.big); V.am.play('chet', .12); if (f.f.boss) { V.canh.down(f); V.am.play('trumha'); setTimeout(() => V.loi.trum(f.k, 'guc'), 350); shake = .6; V.fx.ring(f.x, f.y, 200, '#ffd98a'); V.fx.bits(f.x, f.y - 30, 26, '#ffd98a', 200, { up: 260, z: 40 }); V.canh.pillar(f.x, f.y, '#ffd98a', 1.6); for (let i = 0; i < 6; i++) spill(f, ['#ffd98a', '#ffcf66', '#fff0b8'][i % 3], 2, null); tune(); } else if (f.elite || f.chief) { V.canh.freeze(.07); V.fx.ring(f.x, f.y, 90, '#ffe0a0'); } }
    else if (e.type === 'swing') { A.h = 1; A.aim = e.a; A.idle = 0; A.sd = -(A.sd || 1); if (e.w === 0 || e.w === 3) V.fx.slash(h, e.a, e.r, e.w ? '#5fe8b8' : '#8fdcff', e.w); else if (e.w === 2) { V.fx.lance(h, e.a, e.r * 1.06, 27, '#ffcf6a', .3); V.fx.bits(h.x + Math.cos(e.a) * e.r * .9, h.y + Math.sin(e.a) * e.r * .9 - 12, 4, '#ffe0a0', 130, { z: 12 }); } V.am.play(['chem', 'ban', 'dam', 'quat'][e.w] || 'ban', .1); }
    else if (e.type === 'lien') { V.fx.ring(h.x, h.y, 120 + Math.min(160, e.n), '#ffcf6a'); V.fx.bits(h.x, h.y - 10, 16, '#ffd98a', 190, { up: 90, z: 10 }); shake = Math.max(shake, .15); chime([523, 784, 1047]); feed(mx(0), `Liên trảm ${e.n}, +${num(e.st)}`, '#ffd98a', 'lien' + e.n); }
    else if (e.type === 'great') { V.fx.great(h, e.a, e.r, e.w, ['#8fdcff', '#ffc46a', '#ffcf6a', '#5fe8b8'][e.w] || '#d9a6ff'); shake = Math.max(shake, .12 + rlm() * .07); V.am.play(e.w === 2 ? 'phong' : 'giang', .3); if (e.w === 0) call9('kiem'); }
    else if (e.type === 'ref') V.fx.ring(h.x, h.y, e.r, '#ffb84a');
    else if (e.type === 'bug') add({ d: .3, k: 'bug', x: e.x, y: e.y });
    else if (e.type === 'hutno') { V.fx.bloom(e.x, e.y, e.r, '#c9a6ff', '#ff9fd8'); V.am.play('giang'); shake = .8; }
    else if (e.type === 'cast' && e.kn) { if (e.kn === 'loi') { V.fx.chain(h, e.p, '#ffcf4a'); V.am.play('set'); shake = .5; } else if (e.kn === 'tran') { V.fx.tran7(h.x, h.y, e.r, '#6fffb0'); V.am.play('mua'); } else if (e.kn === 'trang') V.am.play('phong'); else V.am.play('khien'); }
    else if (e.type === 'cast') { if (e.a !== undefined) { A.h = 1; A.aim = e.a; A.idle = 0; } const i = e.i; const c0 = id === 'kiem' ? ['#7fe0ff', '#ffd36a', '#ffd98a', '#6fd0ff', '#8dffdf'][i] : ['#ff9ad0', '#d9a6ff', '#ffc0e4', '#b48cff', '#ff8fc8'][i], x = e.x ?? h.x, y = e.y ?? h.y; if (i === 0) { V.fx.lance({ x: h.x, y: h.y }, e.a, e.len, 34, c0, .36); V.am.play('phong'); } else if (e.k.self) { V.fx.aura(h, c0); V.am.play('khien'); } else if (e.k.one) { V.fx.drop(x, y, e.r, c0); V.am.play('giang'); } else { V.fx.rain(x, y, e.r, c0, id === 'kiem', i === 4 ? 34 : 20); V.am.play('mua'); if (i === 4) shake = .7; } }
    else if (e.type === 'hurt') { A.fl = .08; A.sk = 1; V.am.play('dau', .2); if (h.hp < h.max * .28 && h.hp > 0 && !A.said) { A.said = 1; say1('sap_guc', 1); const m = pal9(); if (m) setTimeout(() => B && V.loi.mate(m, 'lo', 1), 3600); } if (e.big) shake = 1; if (ui.dmg) add({ d: .6, k: 'txt', x: h.x, y: h.y - 58, s: '-' + num(e.d), c: '#ff7b63', z: e.big ? 22 : 14 }); }
    else if (e.type === 'miss') add({ d: .5, k: 'txt', x: h.x, y: h.y - 58, s: 'Né', c: '#d9f3ff', z: 14 });
    else if (e.type === 'heal') { if (e.d > h.max * .03) add({ d: .8, k: 'txt', x: h.x, y: h.y - 70, s: `+${num(e.d)} máu`, c: '#6dff8e', z: e.d > h.max * .1 ? 21 : 15 }); if (e.d > h.max * .1) add({ d: .5, k: 'ring', c: '#6dff8e' }); }
    else if (e.type === 'break') { add({ d: .8, k: 'txt', x: f.x, y: f.y - 70 * f.big, s: 'Phá chiêu', c: '#8df3ff', z: 17 }); V.fx.ring(f.x, f.y, 60, '#8df3ff'); V.am.play('vo'); }
    else if (e.type === 'slam') { shake = Math.max(shake, .5); V.fx.slam(e.ln, '#ff7a4a'); V.am.play('no', .12); }
    else if (e.type === 'phase') { shake = 1.2; V.canh.freeze(.09); flash = .25; V.fx.ring(f.x, f.y, 240, '#ff6a3c'); V.fx.aura(f, '#ff6a3c'); V.fx.bits(f.x, f.y - 30, 26, '#ff9a5a', 260, { up: 240, z: 30 }); note(`${f.f.name} ${e.ph > 1 ? 'liều chết' : 'nổi giận'}`, '#ffb09c'); V.am.play('gam'); V.loi.trum(f.k, 'pha'); }
    else if (e.type === 'boom' && e.small) { V.fx.ring(e.x, e.y, e.r, e.cold ? '#9fe4ff' : '#ff8a5c'); V.fx.puff(e.x, e.y, e.r * .4); V.am.play('no', .2); }
    else if (e.type === 'boom') { shake = Math.max(shake, .5); V.fx.ring(e.x, e.y, e.r, '#ff5a3c'); V.fx.scorch(e.x, e.y, e.r * .8, '#ff5a3c'); V.fx.puff(e.x, e.y, e.r * .5); V.am.play('no', .12); }
    else if (e.type === 'bolt') { V.fx.bolt(e.x, e.y, B.evo.set); V.am.play('set', .12); call9('set'); }
    else if (e.type === 'fire') { V.fx.fire(e.x, e.y, e.r); V.am.play('lua', .12); call9('hoa'); }
    else if (e.type === 'ice') { V.fx.ice(e.x, e.y, e.r); V.am.play('bang'); call9('bang'); }
    else if (e.type === 'sh') V.fx.land(e.el, e.x, e.y, e.a);
    else if (e.type === 'cap') { V.fx.bits(e.c.x, e.c.y - 10, 5, boxC(e.c), 90, { up: 110 }); beep(620, 900, .09); }
    else if (e.type === 'help') { const o = B.mates.find(m => e.h.who === 9 ? m.pet : m.c && m.i === e.h.who); if (o) o.sw = .25; if (o?.c && time - (A.pal ?? 0) > 22) { A.pal = time; V.loi.mate(o.c.look, 'giup', 1); } if (o && f && e.h.fx !== 'cd') add({ d: .22, k: 'orb', x: o.x, y: o.y - 24, tx: f.x, ty: f.y - 16, c: e.h.fx === 'burn' ? '#ff7a4d' : '#e8f7ff' }); }
    else if (e.type === 'box') { const c = e.c; if (c.r > 1) { V.canh.pillar(c.x, c.y, boxC(c), .5 + c.r * .14); V.am.play('hiem', .3); } }
    else if (e.type === 'loot') { const r = e.it.r, mau = e.it.b ? L.SETS[e.it.b].c : V.RC[r]; e.doi ? feed(pic(e.it), 'Túi đầy, đổi linh thạch', mau, 'doi') : feed(pic(e.it), nm(e.it), mau, nm(e.it) + r); if (e.xa) continue; open9(f); if (r > 1 || e.it.b) V.canh.pillar(f.x, f.y, e.it.b ? L.SETS[e.it.b].c : V.RC[r], .75 + r * .12); spill(f, V.RC[r], r, 'M' + V.mon(e.it)); if (r > 2 || e.it.b && r > 1) big({ t: 0, s: nm(e.it), b: e.it.b ? L.SETS[e.it.b].name : L.RARITY[r].name, c: V.RC[r], d: 1.5 }); if (e.it.b) chime([523, 784, 1047, 1319]); if (r) if (r > 2 || e.it.b && r > 1) say1('do_hiem'); r > 1 ? V.am.play('hiem') : chime([659, 880]); }
    else if (e.type === 'seed') { spill(f, '#9be87a', 1, 'P' + seedI(e.k)); feed(vu(seedI(e.k)), L.PLANT[e.k].seed, '#b8f29a'); chime([523, 784]); }
    else if (e.type === 'mat') { spill(f, '#8fd0ff', 1, 'P' + matI(e.k)); feed(vu(matI(e.k)), L.PLANT[e.k].mat, '#bfe4ff'); }
    else if (e.type === 'nl') feed(nlI(e.k), L.NL[e.k].name, '#e6d3b0', 'nl' + e.k, e.n);
    else if (e.type === 'thiet') feed(thI, 'Huyền Thiết', '#b9c9dd', 'thiet', e.n);
    else if (e.type === 'dan') feed({ khi: '<i class="pill" style="--c:#5fc9a4"></i>', dot: '<i class="pill" style="--c:#ff9a6a"></i>', egg: mx(4), lenh: mx(3), dew: vu(15) }[e.k], { khi: 'Tụ Linh Đan', dot: 'Phá Cảnh Đan', egg: 'Trứng linh thú', lenh: 'Chiêu Hiền Lệnh', dew: 'Lục dịch' }[e.k], { khi: '#a6ecd0', dot: '#ffc2a0', egg: '#ffe3a6', lenh: '#ffe3a6', dew: '#a8f5cc' }[e.k], e.k, e.n);
    else if (e.type === 'ct') { spill(f, '#ffd98a', 2, 'C'); feed(ctI, 'Canh Tinh', '#ffe3a6', 'ct', e.n); }
    else if (e.type === 'manh') { spill(f, BAOC[e.k], 3, null); feed(baoI(e.k), `Mảnh ${L.BAO[e.k].name}${e.n > 1 ? ' x' + e.n : ''}`, '#d8fff2'); chime([440, 659, 880, 1175]); }
    else if (e.type === 'bao') { const c = BAOC[e.k]; if (e.k === 'dinh') { A.dinh = .001; V.fx.ice(h.x, h.y, 210); V.fx.ring(h.x, h.y, 210, c); shake = Math.max(shake, .5); V.am.play('bang'); note(L.BAO.dinh.name, '#bfe9ff'); } else if (e.k === 'si') { V.fx.aura(h, c); V.fx.gust && V.am.play('phong'); } else { e.to.forEach((p, i) => setTimeout(() => B && V.fx.drop(p.x + (i > 7 ? (Math.random() - .5) * 30 : 0), p.y, 30, '#d4ece6'), i * 50)); V.am.play('giang', .3); } }
    else if (e.type === 'kl') { spill(f, ['#b9a4ff', '#ff9a7a', '#ffe07a'][e.i], 3, null); feed(kl9(e.i), L.KIEP[e.i], '#d9ccff'); chime([392, 587, 784]); }
    else if (e.type === 'dew') { spill(f, '#7ff0b4', 1, 'P15'); feed(vu(15), 'Lục dịch', '#a8f5cc', 'dew'); }
    else if (e.type === 'soul') { flash = .8; shake = 1; big({ t: 0, s: 'Đệ Nhị Nguyên Anh!', b: 'Còn một mạng, đứng lên', c: '#d9c8ff' }); V.fx.ring(h.x, h.y, 230, '#b79cff'); V.fx.aura(h, '#b79cff'); chime([330, 494, 659, 988]); }
    else if (e.type === 'skin') { open9(f); V.canh.pillar(f.x, f.y, '#ff8fc4', 1.25); V.am.play('hiem'); spill(f, '#ff8fc4', 4, '3,1'); feed('', L.SKINS[e.k], '#ffb3d6'); big({ t: 0, s: L.SKINS[e.k], b: 'Trang phục mới', c: '#ffb3d6', d: 2 }); chime([523, 659, 784, 1047, 1319]); V.canh.pillar(h.x, h.y, '#ff8fc4', 1.7); V.canh.slow(1.5, h); flash = .3; V.fx.aura(h, '#ffb3d6'); if (V.lead.has(st.hero, e.k)) { st.skin = e.k; st.hide = false; V.lead.skin = e.k; } }
    else if (e.type === 'book') { spill(e.f || h, '#5ff0d0', 3, ''); feed(sachI(e.k), L.ARTBOOK[e.k].name, '#9ff2df'); chime([523, 784, 1047]); }
    else if (e.type === 'evo') { big({ t: 0, s: L.EVO[e.k].name, c: '#ffd84a' }); flash = .6; call9(e.k + '_lon', 1); chime([523, 659, 784, 1047, 1319]); }
    else if (e.type === 'vokh') { V.fx.ring(f.x, f.y, 190, '#9fdcff'); V.fx.bits(f.x, f.y - 40, 22, '#cfeeff', 240, { up: 160 }); note('Vỡ khiên', '#bfe6ff'); V.am.play('hiem', .25); shake = .5; }
    else if (e.type === 'hutc') { V.fx.aura(f, '#ff5a6a'); add({ d: .9, k: 'txt', x: f.x, y: f.y - 96, s: '+' + num(e.d), c: '#ff8f9a', z: 15 }); }
    else if (e.type === 'zone') { big(B.tuan ? { t: 0, s: B.tuan.name, b: B.tuan.note, c: '#ffc0a8', d: 2.6 } : B.thap ? { t: 0, s: `Tầng ${B.thap + e.z - 1}`, b: B.def.boss ? 'Trùm trấn tháp' : '', c: '#ffe2a0' } : e.z > 1 ? { t: 0, s: `Đợt ${e.z}`, b: B.def.boss ? 'Trùm sắp tới' : '', c: '#fff' } : { t: 0, s: 'Đợt 1', b: '', c: '#fff' }); }
    else if (e.type === 'sat') { if ((B.satN = (B.satN || 0) + 1) < 3) note('Đứng lâu, khí huyết ngưng trệ', '#c9c4bd'); }
    else if (e.type === 'trung') note('Trúng đòn liên tiếp, né đi!', '#ff9a86');
    else if (e.type === 'tran') { V.fx.ring(h.x, h.y, L.TRAN.r, '#7fe8c4'); V.am.play('khien'); note(ui.tp ? L.TRAN.name : 'Di chuyển trong vòng trận, đòn mạnh dần', '#bff5dc'); if (!ui.tp) { ui.tp = 1; saveUi(); } }
    else if (e.type === 'tranvo') { V.fx.ring(e.x, e.y, e.r, '#ff9a6a'); V.fx.bits(e.x, e.y, 22, '#9ff0cf', 190, { up: 120, z: 6 }); V.am.play('bang'); note('Trận vỡ', '#ffb08a'); }
    else if (e.type === 'nhatphu') feed(phuI(e.k), L.PHU[e.k].name, '#ffdf9a');
    else if (e.type === 'phu') { add({ d: .9, k: 'phu', i: Object.keys(L.PHU).indexOf(e.k) }); note(L.PHU[e.k].name, '#ffe3a6'); V.am.play(e.k === 'hoa' ? 'no' : e.k === 'kim' ? 'khien' : e.k === 'dinh' ? 'bang' : 'giang');
      if (e.k === 'hoa') { shake = 1; V.fx.ring(h.x, h.y, 300, '#ff8a3c'); V.fx.ring(h.x, h.y, 170, '#ffd06a'); for (let i = 0; i < 10; i++) { const a = i * .628, r = i % 2 ? 190 : 110; V.fx.scorch(h.x + Math.cos(a) * r, h.y + Math.sin(a) * r, 46, '#ff7a2c'); V.fx.puff(h.x + Math.cos(a) * r, h.y + Math.sin(a) * r, 30); } B.pools.push(...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ x: h.x + Math.cos(i * .785) * 150, y: h.y + Math.sin(i * .785) * 130, r: 40, t: 1.6, T: 1.6, k: 'lua', d: 0, n: 9 }))); }
      else if (e.k === 'dinh') { V.fx.ring(h.x, h.y, 430, '#9fd4ff'); V.fx.ring(h.x, h.y, 240, '#dff2ff'); } else V.fx.ring(h.x, h.y, e.k === 'kim' ? 90 : 260, e.k === 'kim' ? '#ffd35c' : '#6ff0c0'); }
    else if (e.type === 'tai') { const [s, c] = { suong: ['Huyết vụ dâng lên', '#9ce87a'], song: ['Sóng dữ ập tới', '#8fe0f0'], loc: ['Lốc xoáy kéo đến', '#e8d3a0'], nham: ['Dung nham trào lên', '#ff9a5c'], hon: ['Oan hồn vây tới', '#a8f0d0'], da: ['Núi lở, đá rơi', '#e0d6c4'], tuyet: ['Bão tuyết nổi lên', '#cfeaff'] }[e.k]; note(s, c); V.am.play(e.k === 'song' || e.k === 'loc' || e.k === 'tuyet' ? 'phong' : 'gam', .5); if (e.k === 'da' || e.k === 'nham') shake = Math.max(shake, .5); }
    else if (e.type === 'rush') { note('Cả đàn đang ùa vào', '#ff9a85'); beep(90, 60, .5, 'sawtooth', .06); }
    else if (e.type === 'meet') { big({ t: 0, s: L.MEET[e.k] + (f ? ' ' + f.f.name : '') + '!', b: { dong: 'Theo mũi tên xanh để tới', thuong: 'Theo mũi tên xanh để mua đồ', hiem: 'Hạ nó để lấy đồ bộ', kiep: 'Né các vòng sét' }[e.k], c: e.k === 'kiep' ? '#c9b8ff' : '#8ff0d0', d: 2.4 }); chime(e.k === 'kiep' ? [220, 185, 147] : [523, 659, 988]); }
    else if (e.type === 'poi') { const c0 = { ruong: '#ffd35c', tuyen: '#7ff0c0', bia: '#ff8a4a', thao: '#9be87a' }[e.t]; V.fx.ring(e.x, e.y, 60, c0); feed({ ruong: mx(0), thao: mx(1) }[e.t] || '', { ruong: 'Linh thạch', tuyen: 'Hồi 35% máu', bia: 'Công +50%, 8 giây', thao: 'Linh thảo' }[e.t], c0); chime([523, 784, 1047]); }
    else if (e.type === 'chip') add({ d: .25, k: 'puff', x: e.x, y: e.y + 10, r: 10 });
    else if (e.type === 'gone') { note({ dong: 'Động phủ đã khép lại', thuong: 'Thương nhân đã đi', hiem: 'Dị chủng đã trốn mất' }[e.k] || '', '#d9d3ea'); }
    else if (e.type === 'cave') { V.fx.ring(e.x, e.y, 90, '#7ff0d0'); big({ t: 0, s: 'Vơ được bảo tàng!', b: 'Có kẻ canh giữ, chạy mau', c: '#ffe08a' }); chime([523, 659, 784, 1047]); }
    else if (e.type === 'shop') { if ($('#veil').hidden && !B.choice && !B.over) shopSheet(); else B.meet.seen = 0; }
    else if (e.type === 'sky') { V.fx.bolt(e.x, e.y, 1); V.fx.ring(e.x, e.y, e.r, '#a08cff'); V.am.play('sam', .1); shake = Math.max(shake, .35); }
    else if (e.type === 'pass') { big({ t: 0, s: 'Vượt qua lôi kiếp!', b: e.bad ? 'Tu vi tăng mạnh' : 'Không trúng tia nào, thưởng thêm', c: '#ffe08a' }); chime([392, 523, 784, 1047]); }
    else if (e.type === 'chief' && f.f.boss) { V.canh.boss(f, f.f.name, B.def.name, o => { shake = 1.4; V.fx.ring(o.x, o.y, 210, '#ff8a4a'); V.fx.scorch(o.x, o.y, 110, '#ff5a3c'); V.fx.puff(o.x, o.y, 70); V.fx.bits(o.x, o.y, 24, '#ffb070', 260, { up: 220 }); }); V.am.play('trumra'); tune(); setTimeout(() => V.loi.trum(f.k, 'ra') || say1('boss', 1), 1250); }
    else if (e.type === 'chief') { big({ t: 0, s: 'Thủ lĩnh xuất hiện', b: 'Tránh vòng đỏ', c: '#ffb09c' }); V.am.play('gam'); tune(); }
    else if (e.type === 'clear') { tune(); flash = .35; save(); chime([523, 659, 784]); }
  }
  B.ev = [];
}
// giọng trong trận: gọi tên chiêu, và một người trong đội
const call9 = (k, big) => V.loi.chieu(st.hero ? 'uyen' : 'han', k, big), pal9 = () => { const a = B.mates.filter(m => m.c); return a.length ? a[Math.random() * a.length | 0].c.look : ''; };
const showFps = () => { $('#fps')?.remove(); if (ui.fps && B) $('#who .pw')?.insertAdjacentHTML('beforeend', '<small id="fps">fps</small>'); };
/* chữ trong trận, mỗi loại một chỗ: chuyện lớn ở giữa phía trên nhân vật, từng cái một; đồ nhặt được ở mép phải; lời thoại sát đáy */
const wait9 = []; const big = o => { if (!banner) banner = o; else if (!wait9.some(x => x.s === o.s)) { if (wait9.length > 2) wait9.shift(); wait9.push(o); } };
/* trận pháp: đĩa bát quái chìm trên đất, sáng dần theo thời gian đứng, vành ngoài cạn dần theo giờ còn lại */
function tranVe(c, T) {
  const g = V.get('batquai'), q = Math.min(1, T.a * 4), al = q * Math.min(1, T.t), R = T.r * (.7 + .3 * q), k = T.in ? T.u : 0, N = kyNac(); // N: nấc trận kỳ, mỗi nấc thêm một vành và sáng hơn
  c.save(); c.translate(T.x, T.y); V.fx.glow(c, 0, 0, R * 2.9, '#3fc79a', al * (.28 + .3 * k + .07 * N));
  for (let i = 0; i < N; i++) { const a = (calm ? 0 : T.a * (i % 2 ? -.5 : .4)) + i, r = R * (1.07 + i * .065); c.globalAlpha = al * (.34 + .1 * N); c.strokeStyle = ['#bff7dc', '#8fd8ff', '#ffe09a', '#ffb0e0'][i]; c.lineWidth = 1.6 + N * .25; for (let j = 0; j < 5; j++) { c.beginPath(); c.arc(0, 0, r, a + j * 1.2566, a + j * 1.2566 + .86); c.stroke(); } }
  if (g) { c.save(); c.rotate(calm ? 0 : T.a * (.12 + .3 * k)); c.globalAlpha = al * (.5 + .3 * k); c.drawImage(g, -R * .9, -R * .9, R * 1.8, R * 1.8); if (k > .05) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = al * k * .45; c.drawImage(g, -R * .9, -R * .9, R * 1.8, R * 1.8); } c.restore(); }
  c.globalAlpha = al * (.3 + .1 * N); c.strokeStyle = '#9ff0cf'; c.lineWidth = 1.5 + N * .5; c.beginPath(); c.arc(0, 0, R, 0, 7); c.stroke();
  c.globalAlpha = al * .9; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * T.t / L.TRAN.t); c.stroke(); c.restore();
}
const note = (s, c) => s && big({ t: 0, s, c, sm: 1, d: 1.3 });
/* dòng báo nhặt đồ bên phải: hiện tối đa 5, nhiều hơn thì xếp hàng (cho9) chờ tới lượt chứ không đẩy dòng đang hiện ra ngoài */
const feeds = [], cho9 = [];
const hien9 = (o, box) => { const el = o.el = document.createElement('p'); el.style.setProperty('--c', o.col); el.innerHTML = `${o.icon}<b></b><u></u>`; el.querySelector('b').textContent = o.name; if (o.n > 1) el.querySelector('u').textContent = 'x' + o.n; el.classList.add('hi'); box.append(el); feeds.push(o); };
function feed(icon, name, col, key = name, n = 1) {
  const box = $('#feed'); if (!box) return; const o = feeds.find(x => x.key === key), c = o || cho9.find(x => x.key === key);
  if (o) { o.n += n; o.t = 3.2; o.el.querySelector('u').textContent = 'x' + o.n; o.el.classList.remove('hi', 'out'); void o.el.offsetWidth; o.el.classList.add('hi'); } else if (c) c.n += n;
  else { const m = { key, icon, name, col, n, t: 3.2 }; feeds.length > 4 ? cho9.push(m) : hien9(m, box); }
}
const feedStep = dt => { dt *= 1 + Math.min(2, cho9.length); for (let i = feeds.length; i--;) { const o = feeds[i]; if ((o.t -= dt) < .5) o.el.classList.add('out'); else o.el.classList.remove('out'); if (o.t <= 0) { o.el.remove(); feeds.splice(i, 1); } } const box = $('#feed'); while (box && cho9.length && feeds.length < 5) hien9(cho9.shift(), box); };
const bar = (x, y, w, v, col, h = 6) => { c.fillStyle = '#0c1615cc'; c.beginPath(); c.roundRect(x - 1.5, y - 1.5, w + 3, h + 3, 5); c.fill(); if (v > 0) { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, Math.max(3, w * Math.min(1, v)), h, 4); c.fill(); } };
/* chữ có viền rất tốn khi vẽ lại mỗi khung hình, nên mỗi chữ chỉ vẽ một lần rồi chép ảnh */
const words = new Map(), mc = document.createElement('canvas').getContext('2d');
function txt(s, x, y, z, col, al = 'center') {
  const q = c.getTransform().a, key = s + '|' + Math.round(z * q) + col; let o = words.get(key);
  if (!o) {
    const f = `700 ${z}px "Be Vietnam Pro",sans-serif`; mc.font = f; const w = mc.measureText(s).width + 8, h = z * 1.7, a = document.createElement('canvas'); a.width = Math.ceil(w * q); a.height = Math.ceil(h * q);
    const g = a.getContext('2d'); g.scale(q, q); g.font = f; g.lineWidth = 3.5; g.lineJoin = 'round'; g.strokeStyle = '#12201fdd'; g.strokeText(s, 4, z * 1.2); g.fillStyle = col; g.fillText(s, 4, z * 1.2);
    if (words.size > 260) for (const k of [...words.keys()].slice(0, 90)) words.delete(k);
    words.set(key, o = { a, w, h });
  }
  c.drawImage(o.a, al === 'left' ? x - 4 : x - o.w / 2, y - z * 1.2, o.a.width / q, o.a.height / q);
}

let burst = 0;
/* bảo vật lơ lửng bên vai, sáng theo phẩm chất */
function relic(x, y, s, t) { const it = st.eq[4]; if (!it) return; y += Math.sin(t * 1.6) * s * .12; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .55 + .15 * Math.sin(t * 2.3); c.drawImage(halo(it.b ? L.SETS[it.b].c : V.RC[it.r]).a, x - s, y - s, s * 2, s * 2); c.restore(); const m = V.get('mon'), [u, v] = V.mon(it); if (m) c.drawImage(m, u * 180, v * 180, 180, 180, x - s / 2, y - s / 2, s, s); }
let shd = null; const shade = () => { if (shd) return shd; shd = document.createElement('canvas'); shd.width = 128; shd.height = 32; const g = shd.getContext('2d'); g.scale(1, .25); const G = g.createRadialGradient(64, 64, 4, 64, 64, 62); G.addColorStop(0, '#05080ccc'); G.addColorStop(.5, '#05080c66'); G.addColorStop(1, '#05080c00'); g.fillStyle = G; g.fillRect(0, 0, 128, 128); return shd; };
const scrim = [['tr', [[0, '#070c14b8'], [.14, '#0a121c38'], [.6, '#070c1430'], [.84, '#070c1470'], [1, '#05080ef5']]], ['ai', [[0, '#070c14e0'], [.16, '#0a142070'], [.45, '#0a142048'], [.74, '#070c1466'], [1, '#05080ef5']]], ['dp', [[0, '#04070cc0'], [.16, '#04070c00'], [.8, '#04070c00'], [1, '#04070cf0']]], ['pt', [[0, '#04070cc8'], [.18, '#04070c10'], [.42, '#04070c30'], [.62, '#04070cb8'], [1, '#04070cf5']]], ['x', [[0, '#070c14d8'], [.3, '#0a121c80'], [.6, '#070c1499'], [1, '#05080efa']]]];
/* sức sống trong động phủ: tia trời, lửa, khói đan, linh thạch, mặt nước, đom đóm và nguyên anh thứ hai trên đài sen. Tọa độ theo tranh 390 x 760 */
let naS = {};
const naSp = g => { if (naS[g]) return naS[g]; const im = V.get('na' + g); if (!im) return null; const a = document.createElement('canvas'); a.width = im.width; a.height = im.height; const x = a.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; const G = x.createLinearGradient(0, 0, 0, a.height); G.addColorStop(0, '#34406a38'); G.addColorStop(1, '#2c3566a8'); x.fillStyle = G; x.fillRect(0, 0, a.width, a.height); return naS[g] = a; };
const DPV = { soul: [0, 0, 276, 273, 142, 297.5, 106], 'up:dan': [278, 0, 281, 342, 24, 413, 108], garden: [0, 344, 432, 257, 120, 557, 166], forge: [561, 0, 338, 318, 247, 421, 130] };
function dongVe(g) { // hang trống trước, rồi từng vật một
  const n = V.get('bgd'), a = V.get('dpv'); if (!n || !a) return null; const d = V.san.dp(), q = d.n; g.fillStyle = '#04070a'; g.fillRect(0, 0, W, H); g.drawImage(n, q.x, q.y, 390 * q.s, 390 * q.s * n.height / n.width);
  const co = V.get('co'); if (d.v.ky && co) for (const [i, x, y] of [[1, 0, 0], [0, 28, 0], [3, 56, 0], [2, 14, 16], [4, 42, 16]]) { const b = d.v.ky, w1 = 40 * b.s, h1 = 88 * b.s, X = b.x + x * b.s, Y = b.y + y * b.s; g.save(); g.translate(X + w1 * .18, Y + h1 * .985); g.scale(w1 * .34, h1 * .035); g.fillStyle = '#000a'; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); g.drawImage(co, i * 200, 0, 200, 440, X, Y, w1, h1); } // Trận kỳ
  for (const k in DPV) { const [sx, sy, sw, sh, x, y, w] = DPV[k], b = d.v[k], X = b.x + x * b.s, Y = b.y + y * b.s, w1 = w * b.s, h1 = w1 * sh / sw, G = g.createRadialGradient(0, 0, 0, 0, 0, 1); G.addColorStop(0, '#000c'); G.addColorStop(.6, '#0007'); G.addColorStop(1, '#0000'); g.save(); g.translate(X + w1 / 2, Y + h1 * .93); g.scale(w1 * .62, h1 * .14); g.fillStyle = G; g.fillRect(-1, -1, 2, 2); g.restore(); g.drawImage(a, sx, sy, sw, sh, X, Y, w1, h1); }
  return d;
}
function hang(d, t) {
  let b = d.n;
  const P = (im, x, y, w, h, al) => { if (al > .004) { c.globalAlpha = Math.min(1, al); c.drawImage(im, b.x + (x - w / 2) * b.s, b.y + (y - h / 2) * b.s, w * b.s, h * b.s); } }, lua = i => .72 + .16 * Math.sin(t * 7.3 + i * 2.1) + .12 * Math.sin(t * 12.7 + i * 4.7), mo = V.aura.mote, op = L.gardenOpen(st);
  c.globalCompositeOperation = 'lighter';
  P(halo('#a9cfe6').a, 206, 170, 210, 520, .15 + .05 * Math.sin(t * .5)); P(halo('#d6ecf6').a, 212, 60, 190, 170, .16 + .05 * Math.sin(t * .37 + 1));
  for (let i = 0; i < 14; i++) { const f = (t * (.022 + i % 4 * .006) + i * .381) % 1; P(mo(0), 206 + Math.sin(i * 2.4 + t * .24) * 56, 60 + f * 330, 3 + i % 3, 3 + i % 3, Math.sin(f * Math.PI) * .5); }
  [[32, 309, 1], [358, 312, 1], [114, 319, .55], [266, 319, .55]].forEach(([x, y, k], i) => { P(halo('#ff9c40').a, x, y, 92 * k, 92 * k, .5 * lua(i)); P(halo('#ffd890').a, x, y - 2, 20 * k, 26 * k, .7 * lua(i + 3)); });
  [[93, 361, 1], [73, 388, 1.2], [294, 361, 1.3], [243, 323, .7]].forEach(([x, y, k], i) => P(halo('#3fd9e6').a, x, y, 60 * k, 60 * k, .34 + .16 * Math.sin(t * 1.1 + i * 1.9)));
  for (let i = 0; i < 9; i++) P(halo('#bfeaf0').a, 118 + i * 71 % 160, 404 + i * 5 % 17, 26 + i % 3 * 10, 2.4, .32 * Math.max(0, Math.sin(t * 1.3 + i * 2.2))); // mặt nước lấp lánh
  b = d.v['up:dan']; const l = lua(9); P(halo('#ff7a30').a, 78, 482, 66, 40, .75 * l); P(halo('#ffc070').a, 78, 483, 26, 14, .7 * l); P(halo('#ff7a30').a, 78, 551, 200, 60, .22 * l);
  for (let i = 0; i < 6; i++) { const f = (t * (.4 + i % 3 * .13) + i * .31) % 1; P(mo(2), 78 + Math.sin(i * 3.1 + t) * 9 + f * 5 * (i % 2 ? 1 : -1), 479 - f * 31, 3, 3, (1 - f) * .8); }
  if (op) {
    b = d.v.forge; const m = lua(5); P(halo('#ff4a28').a, 322, 432, 86, 25, .6 * m); P(halo('#ff7a30').a, 315, 485, 124, 58, .13 * m);
    for (let i = 0; i < 8; i++) { const f = (t * (.55 + i % 3 * .2) + i * .29) % 1; P(mo(4), 322 + (i * 13 % 44 - 22) + f * (i % 2 ? 14 : -12), 430 - f * 42 + f * f * 26, 2.6, 2.6, (1 - f) * .85); }
    b = d.v.garden; for (let i = 0; i < 9; i++) { const f = (t * (.05 + i % 3 * .02) + i * .37) % 1; P(mo(1), 195 + Math.sin(i * 2.4 + t * .5) * 72, 635 - f * 84, 4 + i % 3, 4 + i % 3, Math.sin(f * Math.PI) * (.5 + .4 * Math.sin(t * 3 + i * 2))); }
  }
  // khói đan
  b = d.v['up:dan'];
  c.globalCompositeOperation = 'source-over'; for (let i = 0; i < 7; i++) { const f = (t * .085 + i / 7) % 1; P(halo('#b9cfc6').a, 78 + Math.sin(f * 5 + i * 1.7 + t * .3) * (4 + f * 20), 431 - f * 116, 22 + f * 62, 22 + f * 62, Math.sin(f * Math.PI) * .1); }
  // nguyên anh thứ hai: chưa luyện thì chỉ thấy bóng mờ
  b = d.v.soul; const im = naSp(st.hero), n = st.na, co = L.realm(st.lv) >= 3 && st.lv, y = 320 - (n ? 7 : 3) - Math.sin(t * 1.1) * 3.2, w = 104;
  c.globalCompositeOperation = 'lighter'; P(halo('#9c86ff').a, 195, 318, 128, 34, .28 + n * .05); P(halo('#a994ff').a, 195, y - 44, 170 + n * 6, 170 + n * 6, (n ? .3 + n * .05 : co ? .2 : .1) + .05 * Math.sin(t * 1.6));
  if (im) { const h = w * im.height / im.width, k = 1 + Math.sin(t * 1.4) * .007; c.globalCompositeOperation = 'source-over'; P(im, 195, y - h * k / 2, w, h * k, n ? .93 : co ? .42 : .24); c.globalCompositeOperation = 'lighter'; P(im, 195, y - h * k / 2, w, h * k, n ? .1 + .06 * Math.sin(t * 1.6) : .1); }
  for (let i = 0; i < 5 + n * 2; i++) { const a = t * .6 + i * 6.283 / (5 + n * 2), z = 4 + i % 2 * 2; P(mo(3), 195 + Math.cos(a) * 62, y - 34 + Math.sin(a) * 13 - Math.sin(t + i) * 8, z, z, n ? .85 : .35); }
  c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
}
/* cảnh ngoài trận: sân đài trên biển mây, hoặc hang động phủ */
function home(dt) {
  if (DT !== dpi() || D !== DT) { D = DT = dpi(); RK = 1; cv.width = W * D; cv.height = H * D; }
  if (!$('#veil').hidden && $('#veil').classList.contains('hnv')) return; // màn thông tin che kín thì khỏi vẽ phía sau
  if (burst > 0) burst = Math.max(0, burst - dt / 2.3);
  const cave = tab === 'dp', san = tab === 'dh' && mate !== 'thu', key = tab + (san ? 6 : '') + W + 'x' + H + st.lv + (cave ? CAVE.map(c => !!c[6]()).join() : ''), hy = tab === 'ai' ? V.san.o.B - 14 : tab === 'nv' ? V.san.o.B - 22 : tab === 'tui' ? H * .4 - 16 : H * .57;
  if (bgn !== key) {
    bgc = document.createElement('canvas'); bgc.width = cv.width; bgc.height = cv.height; const g = bgc.getContext('2d'); g.scale(D, D); g.imageSmoothingQuality = 'high';
    const ok = san ? V.doi.nen(g, W, H) : cave ? dongVe(g) : V.scene(g, tab === 'pt' ? 'c' : tab === 'tui' ? 'b' : tab === 'tr' ? 'h' : 's', W, H, tab === 'pt' ? .74 : tab === 'tui' ? .7 : tab === 'tr' ? .77 : hy / H); bgn = ok ? key : -1;
    if (cave && ok) for (const [a9, , , , , , open] of CAVE) if (!open() && ok.v[a9]) { const [x9, y9, w9, h9] = ok.v[a9].r, X = x9 + w9 / 2, Y = y9 + h9 / 2, G = g.createRadialGradient(X, Y, 8, X, Y, Math.max(w9, h9) * .95); G.addColorStop(0, '#060a10e8'); G.addColorStop(.6, '#060a10b0'); G.addColorStop(1, '#060a1000'); g.fillStyle = G; g.fillRect(0, 0, W, H); }
    const G = g.createLinearGradient(0, 0, 0, H); for (const [a, b] of (scrim.find(x => x[0] === tab) || scrim[3])[1]) G.addColorStop(a, b); g.fillStyle = G; g.fillRect(0, 0, W, H);
  }
  c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(bgc, 0, 0); c.scale(D, D); c.imageSmoothingQuality = 'high';
  const t = calm ? 2 : time, r = rlm(), q = subq(), dust = V.aura.mote(cave ? 2 : 0);
  c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 16; i++) { const a = i * 137.5, z = 3 + i % 4 * 2; c.globalAlpha = .25 + .25 * Math.sin(t * .8 + i); if (c.globalAlpha > 0) c.drawImage(dust, (a * 3 + t * (3 + i % 5 * 2)) % W, H - (a * 5 + t * (4 + i % 3 * 4)) % H, z, z); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  const TOP = { ai: V.san.o.tren + 8, nv: V.san.o.T + 2, tui: V.san.o.T }[tab]; if (!TOP) V.lead.hide();
  if (TOP) { // cùng một nhân vật động ở Sảnh, Tu luyện và Túi đồ
    const k = (hy - TOP) / 104, x = W / 2;
    if (tab === 'nv') { // dây linh khí nối người với từng điểm
      c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; const n = todoIds(); for (const id in NODE) { if (!document.querySelector(`[data-a="up:${id}"]`)) continue; const [X, Y] = V.san.node[id] || [W * NODE[id][0], H * NODE[id][1]], y0 = hy - k * ({ than: 96, bao: 26, canh: 50, phap: 66, chieu: 60, the: 34, do: 44 }[id]), hot = n.has(id); c.strokeStyle = hot ? '#ffd98a' : auC(); for (const [w, a] of [[5, .07], [1.3, hot ? .75 : .3]]) { c.globalAlpha = a; c.lineWidth = w; c.beginPath(); c.moveTo(x, y0); c.quadraticCurveTo((x + X) / 2, y0 + (Y - y0) * .1, X, Y); c.stroke(); } const f = (t * .45 + X * .01) % 1, u = 1 - f, px = u * u * X + 2 * u * f * (x + X) / 2 + f * f * x, py = u * u * Y + 2 * u * f * (y0 + (Y - y0) * .1) + f * f * y0; c.globalAlpha = hot ? 1 : .5; c.drawImage(V.aura.mote(hot ? 2 : Math.max(0, r)), px - 5, py - 5, 10, 10); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    }
    thu9(() => V.lead.show(c, { hero: st.hero, r, q, t: calm ? 0 : time, dt, calm, burst, W, H, D: slow === 9 ? truoc : net(), foot: hy, top: TOP + (tab === 'ai' ? H * .02 : 0), shade: shade() })) || V.lead.hide(); if (burst > 0) V.canh.rise(c, x, hy, hy, 1 - burst, auC(), time); if (tab === 'tui') relic(x - 34 * k, hy - 66 * k, Math.max(26, 11 * k), t);
  } else if (tab === 'dh') {
    /* hai màn này là bảng ô, người và thú nằm trong bảng; sân khấu chỉ còn nền núi */
  } else if (tab === 'tr') {
    // ánh linh khí trôi ngược dòng sông trong tranh
    c.globalCompositeOperation = 'lighter'; const z = V.aura.mote(2); for (let i = 0; i < 26; i++) { const f = (t * .035 + i / 26) % 1, k = f * (SONG.length - 1), a = Math.min(SONG.length - 2, k | 0), u = k - a, X = SONG[a][0] + (SONG[a + 1][0] - SONG[a][0]) * u, Y = SONG[a][1] + (SONG[a + 1][1] - SONG[a][1]) * u, [px, py] = songXY(X, Y, W, H), r9 = (1 - f * .75) * (9 + i % 3 * 4); c.globalAlpha = Math.sin(f * Math.PI) * (.45 + .3 * Math.sin(t * 2 + i * 2)); c.drawImage(z, px - r9 / 2 + Math.sin(i * 9) * r9 * .5, py - r9 / 2, r9, r9); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  } else if (cave) hang(caveT(), t);
  if (flash > 0) { c.fillStyle = `rgba(255,240,205,${flash * .7})`; c.fillRect(0, 0, W, H); flash = Math.max(0, flash - dt * .8); }
}
let tdK = '', tdV = new Set(); const todoIds = () => { const k = [st.lv, st.xp, st.stone, st.the, st.than, st.bag.length].join(); if (k !== tdK) { tdK = k; tdV = new Set(todo().map(x => x.id)); } return tdV; };
function arena(dt) {
  if (DT !== dpi() || B.hold && D !== DT) sharp(dpi());
  const z = Z(), q = z * D, h = B.hero, n = B.def.bg, id = B.K.id;
  if (!cam || !V.canh.on && Math.abs(cam.x - h.x) + Math.abs(cam.y - h.y) > 260) cam = { x: h.x, y: h.y }; { const g = 1 - Math.exp(-dt * 16); cam.x += (h.x - cam.x) * g; cam.y += (h.y - cam.y) * g; } const eye = V.canh.eye(h); if (eye) cam = eye;
  let cx = cam.x, cy = cam.y - 24; if (shake > 0) { if (!calm) { cx += Math.sin(time * 90) * 5 * shake; cy += Math.cos(time * 70) * 3 * shake; } shake = Math.max(0, shake - dt * 3); }
  const ox = Math.round(W * D / 2 - cx * q), oy = Math.round(H * D * .47 - cy * q), X = x => x * q + ox, Y = y => y * q + oy, vw = W / z / 2 + 80, vh = H / z / 2 + 120;
  c.setTransform(1, 0, 0, 1, 0, 0);
  const T0 = tileSp(n), ts = T0.width, sx = ((ox % ts) + ts) % ts - ts, sy = ((oy % ts) + ts) % ts - ts;
  for (let x = Math.floor(sx); x < W * D; x += ts) for (let y = Math.floor(sy); y < H * D; y += ts) RK === 1 ? c.drawImage(T0, x, y) : c.drawImage(T0, x, y, ts + 2, ts + 2);
  // lớp dưới chân: vùng cảnh báo, linh khí, bóng
  c.setTransform(q, 0, 0, q, ox, oy);
  if (B.tran) tranVe(c, B.tran);
  for (const o of B.pools) V.fx.pool(c, o, calm ? 1 : time);
  for (const o of B.zones) { if (o.wait > 0) continue; const v = 1 - Math.max(0, o.w ?? o.by.wind) / o.T; if (o.ln) V.fx.lane(c, o.ln, v, '#ff3b22'); else V.fx.zone(c, o.x, o.y, o.r, v, o.by?.sky ? '#8a6aff' : o.cold ? '#6fd0ff' : '#ff3b22'); }
  const land = B.world.view(cx - vw - 100, cy - vh - 70, cx + vw + 100, cy + vh + 170), LI = B.map;
  const FL = flat(); if (FL) { c.setTransform(1, 0, 0, 1, 0, 0); for (const d of land) if (low9(d)) blit(flatSp(flatK(d)), X(d.x), Y(d.y - 3), 1, 0, false); c.setTransform(q, 0, 0, q, ox, oy); }
  else for (const d of land) if (d.k === 'p') { c.save(); c.translate(d.x, d.y); V.land(c, 'p', LI); c.restore(); }
  c.setTransform(q, 0, 0, q, ox, oy);
  V.fx.calm = calm; V.fx.under(c, dt); if (B.bk.hoa) V.fx.flames(c, h.x, h.y, 78 * B.area, calm ? 1 : time, 2);
  { const m = V.fx.mote(n === 3 ? '#2fb8d8' : '#6fe8c0'); c.globalCompositeOperation = n === 3 ? 'source-over' : 'lighter'; for (const o of B.orbs) if (!o.t && Math.abs(o.x - cx) < vw && Math.abs(o.y - cy) < vh) { const u = calm ? 0 : Math.sin(time * 3 + o.x * .7 + o.y), z = 11 + u * 2.5; c.globalAlpha = .72 + u * .22; c.drawImage(m, o.x - z / 2, o.y - 7 - u * 2 - z / 2, z, z); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; }
  for (const o of B.orbs) if (o.t && Math.abs(o.x - cx) < vw && Math.abs(o.y - cy) < vh) { const u = calm ? 0 : Math.sin(time * 4 + o.x); blit(halo('#5dff9a'), X(o.x), Y(o.y - 8), 1, 0, false, .75 + .2 * u); blit(fruitSp(), X(o.x), Y(o.y - 3 * (1 + u)), 1, 0, false); }
  c.setTransform(q, 0, 0, q, ox, oy);
  if (B.meet?.f && !B.meet.f.dead) { const f = B.meet.f; c.setTransform(1, 0, 0, 1, 0, 0); blit(halo('#ffd35c'), X(f.x), Y(f.y), 1, 0, false, .9); c.setTransform(q, 0, 0, q, ox, oy); }
  const L0 = [], big = f => f.f.boss ? 1.9 : f.big;
  const SH = shad(); for (const d of land) if (d.k !== 'p' && !(FL && d.k !== 'poi')) { const w = d.k === 'm' ? 150 : d.k === 'b' ? 56 : d.k === 'poi' ? 60 : 90; c.drawImage(SH, d.x - w * .42, d.y - w * .17, w, w * .34); }
  for (const f of B.foes) { if (Math.abs(f.x - cx) > vw || Math.abs(f.y - cy) > vh) continue; const r = 17 * big(f); if (f.f.boss && !f.drop && !f.dead) V.fx.dread(c, f.x, f.y, 40, f.ph > 1 ? '#ff4a2c' : '#ff8a3c', calm ? 1 : time); c.drawImage(SH, f.x - r * .8, f.y - r * .3, r * 2, r * .62); L0.push(f); }
  c.drawImage(SH, h.x - 17, h.y - 6, 40, 14); for (const o of B.mates) c.drawImage(SH, o.x - 19, o.y - 7, 38, 14);
  for (const o of B.mates) L0.push({ mate: o, x: o.x, y: o.y });
  if (B.meet && (B.meet.k === 'dong' || B.meet.k === 'thuong')) L0.push({ meet: B.meet.k === 'dong' ? 0 : 1, x: B.meet.x, y: B.meet.y });
  L0.push({ hero: 1, x: h.x, y: h.y + 30 }); // vẽ sau mấy con đứng sát phía trước để không bị che
  for (const d of land) if (d.k !== 'p' && !(FL && low9(d))) L0.push({ land: d, x: d.x, y: d.y });
  // hào quang dưới chân: nhân vật phụ theo số linh căn, nhân vật chính theo món quý nhất đang mặc
  for (const o of B.mates) if (o.c && o.c.roots.length > 1) blit(halo(QC[o.c.roots.length - 1]), X(o.x), Y(o.y), 1, 0, false, .05 + .035 * o.c.roots.length);
  { const r = Math.max(...st.eq.map(i => i ? i.r : 0)); if (r) blit(halo(V.RC[r]), X(h.x), Y(h.y), 1, 0, false, .18 + .1 * r); }
  V.lead.hide(); const HO = meO(); c.setTransform(1, 0, 0, 1, 0, 0); V.aura.low(c, X(h.x), Y(h.y), q, rlm(), subq(), calm ? 2 : time, st.hero);
  c.setTransform(q, 0, 0, q, ox, oy);
  c.globalCompositeOperation = 'lighter'; for (const [w, k] of [[6, '#ffd35c1c'], [1.2, '#ffe9a88c']]) { c.lineWidth = w; c.strokeStyle = k; c.beginPath(); c.ellipse(h.x, h.y, 25, 10, 0, 0, 7); c.stroke(); } c.globalCompositeOperation = 'source-over';
  for (const d of land) if (d.k === 'poi') blit(halo(d.t === 'tuyen' ? '#5dff9a' : '#ffe58a'), X(d.x), Y(d.y - 8), 1, 0, false, .7 + (calm ? 0 : Math.sin(time * 4) * .2));
  c.setTransform(q, 0, 0, q, ox, oy);
  L0.sort((a, b) => a.y - b.y);
  { const fly = rlm() > 1 && B.over !== 'lose', to = fly ? 1 : 0; if (A.fly === undefined) A.fly = to; A.fly = (A.fly || 0) + (to - (A.fly || 0)) * (1 - Math.exp(-dt * 7)); const d = A.lx === undefined ? 0 : Math.hypot(h.x - A.lx, h.y - A.ly); if (d > .3 && d < 60) A.ang = Math.atan2(h.y - A.ly, h.x - A.lx); A.wd = (A.wd || 0) + Math.min(d, 60); A.lx = h.x; A.ly = h.y; if (h.move && V.lead.skin && A.wd - (A.dv || 0) > 24) { A.dv = A.wd; V.fx.trail(V.lead.skin, h.x, h.y, A.ang || 0); } if (!fly && h.move && A.wd - (A.dw || 0) > 37) { A.dw = A.wd; V.fx.dust(h.x - Math.cos(A.ang || 0) * 8, h.y); } }
  A.h = Math.max(0, (A.h || 0) - dt * 3.6); A.fl = Math.max(0, (A.fl || 0) - dt);
  V.canh.bodies(c, dt, X, Y, q);
  { const on = B.buff.si > 0 ? 1 : 0; A.si = (A.si || 0) + (on - (A.si || 0)) * (1 - Math.exp(-dt * 9)); const im = A.si > .02 && V.get('bao'); if (im) { const f9 = calm ? 1 : .86 + .14 * Math.sin(time * 13), z9 = 108; c.save(); c.setTransform(q, 0, 0, q, ox, oy); c.globalCompositeOperation = 'source-over'; c.globalAlpha = A.si * .95; c.translate(h.x, h.y - 40); c.scale(f9 * A.si, 1); c.drawImage(im, 320, 0, 320, 320, -z9 / 2, -z9 / 2, z9, z9); c.restore(); } } // Phong Lôi Sí xòe sau lưng lúc lướt
  for (const e of L0) {
    const x = X(e.x), y = Y(e.y);
    if (e.land && FL && e.land.k !== 'poi') { const k = flatK(e.land); blit(flatSp(k), x, y - (k === 'nha' ? 8 : 3) * q, 1, 0, false); }
    else if (e.land) { const d = e.land, tall = d.k === 'm' ? 150 : 110, wide = d.k === 'm' ? 72 : 45, hid = d.k !== 'b' && d.k !== 'poi' && e.y > h.y && e.y < h.y + tall && Math.abs(e.x - h.x) < wide; blit(landSp(n, d, LI), x, y, 1, 0, false, hid ? .45 : 1); }
    else if (e.meet !== undefined) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; V.meet(c, e.meet, x, y, 118 * q); } // bỏ phép xoay, dời còn sót của con vẽ ngay trước
    else if (e.hero) { if (posed()) lead(e, h, x, y, q, ox, oy, dt); else { const hk = heroKey(id, 0, HO), fx = turn(A, h.face, dt); let s = heroSp(id, 0, HO), up = 0; A.run = ease(A.run || 0, h.move && B.over !== 'lose' ? 1 : 0, 11, dt); if (B.over !== 'lose') { if (A.fly > .02) { up = A.fly * (13 + (calm ? 0 : Math.sin(time * 3) * 1.6)); ride(e.x, e.y - up + 3, 66, A.fly, q, ox, oy); } else s = stepSp(hk, s, A.wd / 84, A.run); } blit(s, x, y - up * q, fx, B.over === 'lose' ? -1.4 * fx * Math.min(1, endT * 3) : A.run * .06 * fx, A.fl > 0, B.buff.ne > 0 ? .5 : 1); } const it = st.eq[4]; if (it && B.over !== 'lose') { const bx = e.x - 30 * h.face, by = e.y - 62 - (calm ? 0 : Math.sin(time * 2.2) * 4), k = V.RC[it.r]; c.setTransform(q, 0, 0, q, ox, oy); V.fx.glow(c, bx, by, 15, k, .75); V.fx.glow(c, bx, by, 5, '#ffffff', .95); c.setTransform(1, 0, 0, 1, 0, 0); } }
    else if (e.mate) { const o = e.mate, d = o.lx === undefined ? 0 : Math.hypot(e.x - o.lx, e.y - o.ly), key = o.pet ? 'p' + o.pet.k + o.pet.mut : 'm' + o.c.look; let s = o.pet ? petSp(o.pet, 0) : manSp(o.c.look, 0, {}, .56, ''), up = 0; if (Math.abs(e.x - (o.lx ?? e.x)) > .35) o.fc = e.x < o.lx ? -1 : 1; else if (d < .1 && o.sw > 0) o.fc = o.face; o.fc ||= h.face; o.wd = (o.wd || o.i * 20) + d; o.lx = e.x; o.ly = e.y; o.run = ease(o.run || 0, d > .25 ? 1 : 0, 9, dt); o.at = ease(o.at || 0, o.sw > 0 ? 1 : 0, 14, dt);
      if (!o.pet && A.fly > .02) { up = A.fly * (9 + (calm ? 0 : Math.sin(time * 2.4 + o.i * 2) * 1.4)); const v = Math.hypot(o.vx || 0, o.vy || 0); if (v > 14) { const w = Math.atan2(o.vy, o.vx), g = o.ang ?? w; o.ang = g + Math.atan2(Math.sin(w - g), Math.cos(w - g)) * (1 - Math.exp(-dt * 9)); } ride(e.x, e.y - up + 2, 40, A.fly * .34, q, ox, oy, 0, { a: o.ang ?? (o.fc < 0 ? Math.PI : 0), v: Math.min(1, v / 215) }); } else s = o.pet ? thuSp(o.pet, 0) ? thuSp(o.pet, petK(o.pet) === 'f' ? THUN[(time * (o.pet.k ? 2.6 : 5) + o.i * .3) % 1 * 4 | 0] : o.run > .3 ? THUN[(o.wd / 58 % 1 + 1) % 1 * 4 | 0] : 0) : petK(o.pet) === 'f' ? gait(key + 0, s, 'f', time * 1.1 + o.i * .3) : o.run > .3 ? gait(key + 0, s, petK(o.pet), o.wd / 58) : s : buoc('dh_' + o.c.look) ? o.run > .3 ? buocMan(o.c.look, 1 + (o.wd / 62 % 1 * 4 | 0)) : s : stepSp(key, s, o.wd / 52, o.run); const fx = turn(o, o.fc, dt); if (dt > 0) { const vx = o.vx || 0, ac = (vx - (o.pv ?? vx)) / dt; o.pv = vx; o.tl = ease(o.tl || 0, Math.max(-.34, Math.min(.34, vx * .0008 + ac * .00022)), 9, dt); } // nghiêng người theo đà, hãm lại thì ngả về sau
      if (o.pet) { const u = o.lu > 0 ? Math.sin((1 - o.lu / .3) * 3.14) : 0, px = x + Math.cos(o.la || 0) * u * 24 * q, py = y + (Math.sin(o.la || 0) * u * 18 - u * 5) * q; blit(halo('#ffd98a'), x, y, .8, 0, false, .28); blit(s, px, py, fx, o.tl * .7 + u * .22 * fx, false); (o.bag || []).forEach((b, j) => { const r = Math.min(3, b.r), yy = py - ([46, 50, 34, 46, 54, 44][o.pet.k] + j * 19) * q; blit(halo(boxC(b)), px, yy - 8 * q, 1, 0, false, .28); blit(boxSp(r, 0), px, yy, 1, o.tl * (.6 + j * .5), false); }); }
      else { let an = 1; for (const f of B.foes) if (!f.dead && f.y < e.y && e.y - f.y < 44 && Math.abs(f.x - e.x) < 20) { an = .5; break; } o.mo = ease(o.mo ?? 1, an, 9, dt); blit(s, x, y - up * q, fx, (up ? o.tl : o.run * .06 * fx) + o.at * .05 * fx, false, o.mo); } }
    else { e.fl = Math.max(0, (e.fl || 0) - dt); const bg = e.f.boss ? 1 : e.big, d = e.lx === undefined ? 0 : Math.hypot(e.x - e.lx, e.y - e.ly); e.lx = e.x; e.ly = e.y; e.wd = (e.wd ?? e.id * 13) + d; e.go = d > .15 ? .12 : Math.max(0, (e.go || 0) - dt); const vr = foeV(e); let s = foeSp(e.k, 0, bg, vr); const kd = V.chay.KIND[e.k] || 2; if (buoc(foeK(e.k, vr))) { const i = (e.wd / ((kd === 4 ? 56 : 46) * (e.f.boss ? 1.7 : bg)) % 1 * 4) | 0; const dai = e.f.boss || DAI.has(foeK(e.k, vr)); if ((i & 1 || dai) && e.go > 0 && !(e.stun > 0)) s = buocFoe(e.k, bg, vr, dai ? 2 - (i & 1) : i > 1 ? 2 : 1) || s; } else { const T = (kd === 4 ? 78 : kd === 6 ? 40 : 62) * (e.f.boss ? 1.7 : bg); if (e.go <= 0 && kd !== 'f' && kd !== 's') { const c = e.wd / T - .25, to = Math.round(c * 2) / 2; e.wd += (to - c) * T * (1 - Math.exp(-dt * 9)); } /* dừng thì hai chân về thế đứng */ if (kd === 2) { e.run = ease(e.run ?? 1, e.go > 0 && e.stun <= 0 ? 1 : 0, 9, dt); s = stepSp(e.k + bg + 'v' + vr, s, e.wd / T, e.run); } else s = gait(e.k + bg + 'v' + vr, s, kd, kd === 'f' ? time * 1.1 + e.id * .3 : kd === 's' ? time * .5 + e.wd / T : e.wd / T); } // lấy đà, lao tới, giật lùi khi trúng đòn
      if (e.hc > (e.h0 ?? 0) + .1) e.at = 1; e.h0 = e.hc; e.at = Math.max(0, (e.at || 0) - dt * 3.6); e.rc = Math.max(0, (e.rc || 0) - dt * 6); let mx = 0, my = 0, tl = 0; if (!calm) { const w = e.f.boss ? .45 : 1; if (e.wind > 0 || e.mv && !e.mv.go && !e.f.boss) tl = -e.face * .2 * w; else if (e.at > 0) { const u = Math.sin(e.at * e.at * 3.14), a = Math.atan2(h.y - e.y, h.x - e.x); mx = Math.cos(a) * u * 13 * w; my = Math.sin(a) * u * 9 * w; tl = e.face * u * .3 * w; } if (e.rc > 0) { const u = e.rc * e.rc * w, a = e.ra || 0; mx += Math.cos(a) * u * 14; my += Math.sin(a) * u * 9; tl += (Math.cos(a) < 0 ? -1 : 1) * u * .24; } if (d > .15 && kd !== 'f' && e.id % 3 === 0 && e.wd - (e.dw || 0) > 46) { e.dw = e.wd; V.fx.dust(e.x, e.y); } }
      tl = e.tl = ease(e.tl || 0, tl, 16, dt); mx = e.ex = ease(e.ex || 0, mx, 22, dt); my = e.ey = ease(e.ey || 0, my, 22, dt); if (e.hid || e.ghost > 0) { if (e.hid && !calm && Math.random() < .25) V.fx.dust(e.x, e.y); } const az = (e.air || 0) * (e.f.boss ? 110 : 52); if (e.mv?.go && !az) tl += e.face * .22;
      blit(s, x + mx * q, y + (my - (e.drop || 0) * 700 - az) * q, turn(e, e.face, dt), tl, e.fl > 0 || e.inv > 0 && time * 12 & 1, e.hid ? .28 : e.ghost > 0 ? .5 : e.stun > 0 ? .75 : 1); }
  }
  drawSpoils(dt, X, Y);
  c.setTransform(q, 0, 0, q, ox, oy);
  for (const f of L0) if (f.k) { if (f.kh > 0) { const v = f.kh / f.khM, y = f.y - 48; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = .16 + .2 * v + .04 * Math.sin(time * 5); c.drawImage(halo('#7fc4e8').a || halo('#7fc4e8'), f.x - 82, y - 90, 164, 180); c.restore(); c.strokeStyle = '#cfeeff'; c.globalAlpha = .55; c.lineWidth = 2; c.beginPath(); c.ellipse(f.x, y, 62, 74, 0, -1.57, -1.57 + 6.283 * v); c.stroke(); c.globalAlpha = 1; } if (f.stun > 0) { c.fillStyle = '#ffe58a'; for (let i = 0; i < 2; i++) { c.beginPath(); c.arc(f.x + Math.cos(time * 6 + i * 3.1) * 11, f.y - 58 * big(f), 2.6, 0, 7); c.fill(); } } if (f.elite && !f.chief) bar(f.x - 24, f.y - 54 * f.big, 48, f.hp / f.max, '#ffc53d', 5); }
  // phi kiếm, đạn
  c.setTransform(q, 0, 0, q, ox, oy); for (const o of B.kns) if (o.kn === 'tran') V.fx.ring7(c, h.x, h.y - 10, o.r, o.t, o.d, '#6fffb0'); else if (o.kn === 'trang') { V.fx.moon(c, o.x, o.y - 12, o.r, o.t * 15, '#cfd6ff'); if (dt && (o.v9 = (o.v9 || 0) + dt) > .04) { o.v9 = 0; V.fx.moonT(o.x, o.y, '#cfd6ff'); } } else V.fx.pull(c, o.x, o.y, o.r, Math.min(1, o.t / o.d), '#c9a6ff', o.t); if (B.nk) V.fx.orbit(c, h.x, h.y - 10, B.blade, B.spin, B.nk, B.evo.kiem);
  for (const s of B.shots) if (!s.mul) s.w === 9 ? V.fx.gust(c, s.x, s.y, s.a, 64, '#7fe8c4') : V.fx.streak(c, s.x, s.y, s.a, s.w === 1 ? 84 : 60, 15, s.w === 1 ? '#ffc46a' : '#ff8fc8');
  for (const s of B.shots) if (!s.mul && s.w === 1) blit(shotSp(1), X(s.x), Y(s.y), 1, s.a);
  c.setTransform(q, 0, 0, q, ox, oy);
  for (const s of B.shots) if (s.mul) V.fx.shot(c, s, s.col, time);
  V.fx.tro(c, B.tro, time, calm); for (const o of B.zones) if (o.da) V.fx.roi(c, o, time);
  for (const b of B.bolts) V.fx.glow(c, b.x, b.y - 14, b.k === 'tac' ? 40 : 58, BC[b.k] || '#ff2f4f', .9);
  c.globalCompositeOperation = 'lighter'; for (const b of B.bolts) { const k = BC[b.k] || '#ff4f5a', a = Math.atan2(b.vy, b.vx); V.fx.streak(c, b.x, b.y - 14, a, 44, 18, k); if (b.k === 'tac') { V.fx.blade(c, b.x, b.y - 14, a + time * 16, 34); continue; } c.globalCompositeOperation = 'lighter'; c.drawImage(V.fx.mote(k), b.x - 13, b.y - 27, 26, 26); } c.globalCompositeOperation = 'source-over';
  if (A.dinh > 0) { // Hư Thiên Đỉnh giáng xuống trên đầu rồi tan
    A.dinh += dt; const p = A.dinh / 1.5, im = V.get('bao'); if (p >= 1) A.dinh = 0; else if (im) { const y9 = h.y - 78 - Math.max(0, 1 - p * 5) ** 2 * 170, z9 = 96; c.globalAlpha = Math.min(1, p * 8, (1 - p) * 3) * .92; c.drawImage(im, 640, 0, 320, 320, h.x - z9 / 2, y9 - z9 / 2, z9, z9); c.globalAlpha = 1; } }
  if (B.buff.thu > 0 || B.buff.no > 0 || h.sh > 0) V.fx.shield(c, h.x, h.y - 40, B.buff.thu > 0 ? '#ffcf5a' : '#7fc4ff', time, calm ? 0 : A.sk || 0); A.sk = Math.max(0, (A.sk || 0) - dt * 2.6);
  // vòng lửa đã vẽ trọn dưới chân, xem trên
  V.fx.over(c, dt); V.canh.light(c, dt, calm);
  for (let i = fx.length; i--;) { const e = fx[i]; e.t += dt; const p = e.t / e.d; if (p >= 1) { fx.splice(i, 1); continue; } drawFx(e, p); }
  c.globalAlpha = 1;
  // HUD
  c.setTransform(D, 0, 0, D, 0, 0); air(cx, cy); V.canh.D(D); V.canh.weather(c, W, H, cx, cy, z, time, L.MAPS[B.map].id, calm); if (B.tro?.k === 'tuyet') V.fx.bao(c, W, H, time, Math.min(1, B.tro.t, 6.5 - B.tro.t));
  if (B.chief) { bar(W / 2 - WD() * .2, 62, WD() * .4, B.chief.hp / B.chief.max, '#e2553d', 9); if (B.chief.kh > 0) { c.fillStyle = '#a9dcf5'; c.beginPath(); c.roundRect(W / 2 - WD() * .2, 62, Math.max(3, WD() * .4 * B.chief.kh / B.chief.khM), 4, 2); c.fill(); } txt(B.chief.f.boss ? B.chief.f.name : 'Thủ lĩnh ' + B.chief.f.name, W / 2, 88, 13, '#fff'); }
  for (const f of B.foes) if (f.chief || f.elite) { const dx = f.x - cx, dy = f.y - cy; if (Math.abs(dx) > W / z / 2 || Math.abs(dy) > H / z / 2) { const a = Math.atan2(dy, dx), x = Math.min(W - 24, Math.max(24, W / 2 + Math.cos(a) * W)), y = Math.min(H - 150, Math.max(110, H * .47 + Math.sin(a) * H * .4)); c.save(); c.translate(x, y); c.rotate(a); V.f(c, 'M12 0L-8 -9L-3 0L-8 9Z', f.chief ? '#ff5a3c' : '#ffc53d', 2); c.restore(); } }
  if (B.meet && (B.meet.k === 'dong' || B.meet.k === 'thuong')) { const dx = B.meet.x - cx, dy = B.meet.y - cy, l = Math.hypot(dx, dy); if (l > 130) { const a = Math.atan2(dy, dx), R = Math.min(l * z - 50, WD() * .33), x = W / 2 + Math.cos(a) * R, y = H * .47 + Math.sin(a) * R; c.save(); c.translate(x, y); c.rotate(a); V.f(c, 'M18 0L-12 -13L-5 0L-12 13Z', '#5ff0c0', 3); c.restore(); } }
  if (h.hp < h.max * .45 && !B.over) { // máu thấp: mũi tên xanh lá chỉ tới linh quả hoặc linh tuyền gần nhất
    if (!(time < A.hs)) { A.hs = time + .4; let d = 950 * 950; A.hp = null; for (const o of B.orbs) if (o.t) { const e = (o.x - h.x) ** 2 + (o.y - h.y) ** 2; if (e < d) { d = e; A.hp = o; } } for (const o of B.world.view(h.x - 950, h.y - 950, h.x + 950, h.y + 950)) if (o.k === 'poi' && o.t === 'tuyen') { const e = (o.x - h.x) ** 2 + (o.y - h.y) ** 2; if (e < d) { d = e; A.hp = o; } } }
    if (A.hp && !A.hp.off && A.hp.v !== 0) { const dx = A.hp.x - cx, dy = A.hp.y - cy, l = Math.hypot(dx, dy); if (l > 150) { const a = Math.atan2(dy, dx), R = Math.min(l * z - 55, WD() * .26); c.save(); c.translate(W / 2 + Math.cos(a) * R, H * .47 + Math.sin(a) * R); c.rotate(a); V.f(c, 'M27 0L-3 -17Q-16 0 -3 17Z', '#2fae55', 3); c.rotate(-a); c.translate(Math.cos(a) * 4, Math.sin(a) * 4); c.scale(.72, .72); V.f(c, 'M-3.500 -10h7v6.500h6.500v7h-6.500v6.500h-7v-6.500h-6.500v-7h6.500z', '#fff', 0); c.restore(); } }
  }
  if (joy.on) { c.globalAlpha = .4; c.fillStyle = '#0c1615'; c.beginPath(); c.arc(joy.x0, joy.y0, 46, 0, 7); c.fill(); c.globalAlpha = .85; c.fillStyle = '#f3f0e2'; c.beginPath(); c.arc(joy.x0 + joy.x * 46, joy.y0 + joy.y * 46, 20, 0, 7); c.fill(); c.globalAlpha = 1; }
  if (!ui.keo && st.wins < 1 && !joy.on && !B.over) { // trận đầu: ngón tay kéo mẫu, mất hẳn khi người chơi kéo lần đầu
    const u = time % 2.2, k = u < .35 ? 0 : u < 1.3 ? 1 - (1 - (u - .35) / .95) ** 3 : 1, al = Math.min(1, u * 5, (2.2 - u) * 3), x = W / 2 - 40, y = H * .7, X = x + 84 * k, Y = y - 26 * k;
    c.globalAlpha = al * .5; c.fillStyle = '#0c1615'; c.beginPath(); c.arc(x, y, 46, 0, 7); c.fill(); c.globalAlpha = al * .8; c.strokeStyle = '#ffe3a6'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke();
    c.save(); c.translate(X, Y); c.scale(1.9, 1.9); c.rotate(-.25); c.globalAlpha = al; c.fillStyle = '#fff'; c.strokeStyle = '#1a2a2c'; c.lineWidth = 1.1; c.lineJoin = 'round'; c.fill(TAY); c.stroke(TAY); c.restore(); c.globalAlpha = 1; txt('Kéo để chạy', W / 2, y + 78, 18, '#fff');
  }
  if (!banner && wait9.length && !V.canh.on) banner = wait9.shift();
  if (banner && !V.canh.on) { banner.t += dt; const p = banner.t / (banner.d || 1.5); if (p >= 1) banner = null; else { const y = H * .25, z = banner.sm ? 17 : Math.min(25, W / banner.s.length * 1.4), k = Math.min(1, p * 9); c.globalAlpha = Math.min(1, 3.4 - 3.4 * p, k); txt(banner.s, W / 2, y - (1 - k) * 8, z, banner.c); if (banner.b) txt(banner.b, W / 2, y + 22, 14, '#fff'); c.globalAlpha = 1; } }
  if (h.hp < h.max * .3 && B.over !== 'lose') { c.strokeStyle = `rgba(255,60,40,${.35 + .2 * Math.sin(time * 7)})`; c.lineWidth = 14; c.strokeRect(0, 0, W, H); }
  V.fx.screen(c, W, H, dt);
  if (flash > 0) { c.fillStyle = `rgba(255,229,138,${flash * .7})`; c.fillRect(0, 0, W, H); flash = Math.max(0, flash - dt * 1.2); }
}
function drawFx(e, p) {
  const h = B.hero; c.globalAlpha = 1;
  if (e.k === 'phu') { const g = V.get('phu'); if (g) { const q = Math.min(1, p * 5), s = (.5 + .5 * q) * (1 + p * .25), w = 44 * s, H = 66 * s; c.save(); c.translate(h.x, h.y - 84 - p * 26); c.globalAlpha = Math.min(1, (1 - p) * 2.4); V.fx.glow(c, 0, 0, 130 * s, '#ffb84a', .6 * (1 - p)); c.globalAlpha = Math.min(1, (1 - p) * 2.4); c.drawImage(g, e.i * 160, 0, 160, 240, -w / 2, -H / 2, w, H); c.restore(); } return; }
  if (e.k === 'txt') { c.globalAlpha = Math.min(1, 2.4 - 2.4 * p); txt(e.s, e.x, e.y - 22 * p, e.z / SZ * .92, e.c); }
  if (e.k === 'puff') { c.globalAlpha = .7 * (1 - p); c.fillStyle = '#f3f0e2'; c.beginPath(); for (let i = 0; i < 4; i++) { const a = i * 1.57 + .6, x = e.x + Math.cos(a) * e.r * p * 1.3, y = e.y - 18 + Math.sin(a) * e.r * p; c.moveTo(x + 7, y); c.arc(x, y, 7 * (1 - p * .6), 0, 7); } c.fill(); }
  if (e.k === 'arc') { c.globalAlpha = .8 * (1 - p); c.save(); c.translate(h.x, h.y - 16); c.rotate(e.a); c.scale(e.r / 100, e.r / 100); c.rotate(-.35 + p * .7); if (e.w) for (const q of [-1, 1]) { c.save(); c.rotate(q * 1.05); V.f(c, 'M30 -60Q104 -40 100 0Q104 40 30 60Q76 30 74 0Q76 -30 30 -60Z', e.c, 0); c.restore(); } else V.f(c, 'M30 -88Q104 -52 100 0Q104 52 30 88Q76 40 74 0Q76 -40 30 -88Z', e.c, 0); c.restore(); }
  if (e.k === 'jab') { const l = e.r * Math.min(1, .5 + p * 1.5), dx = Math.cos(e.a), dy = Math.sin(e.a); c.lineCap = 'round'; for (const [w, k] of [[20, '#fff4c4'], [7, '#fff']]) { c.globalAlpha = (w > 9 ? .45 : .95) * (1 - p); c.strokeStyle = k; c.lineWidth = w * (1 - p * .6); c.beginPath(); c.moveTo(h.x + dx * 26, h.y - 16 + dy * 26); c.lineTo(h.x + dx * l, h.y - 16 + dy * l); c.stroke(); } }
  if (e.k === 'bug') { c.fillStyle = '#ffd35c'; c.strokeStyle = V.INK; c.lineWidth = 1.5; for (let i = 0; i < 4; i++) { const a = i * 1.7 + p * 9, r = 20 * (1 - p); c.beginPath(); c.ellipse(e.x + Math.cos(a) * r, e.y - 16 + Math.sin(a) * r, 4.5, 3, a, 0, 7); c.fill(); c.stroke(); } }
  if (e.k === 'boom') { c.globalAlpha = (e.r > 110 ? .1 : .32) * (1 - p); c.fillStyle = e.c; c.beginPath(); c.arc(e.x, e.y, e.r * (.5 + .5 * p), 0, 7); c.fill(); c.globalAlpha = 1 - p; c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); }
  if (e.k === 'bolt') { c.globalAlpha = 1 - p; const x = e.x, y = e.y; c.lineJoin = 'miter'; for (const [w, k] of [[7, '#8fc7ff'], [2.6, '#fff']]) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(x + 26, y - 330); c.lineTo(x - 10, y - 190); c.lineTo(x + 14, y - 170); c.lineTo(x - 8, y - 70); c.lineTo(x + 9, y - 60); c.lineTo(x, y); c.stroke(); } }
  if (e.k === 'ring') { c.globalAlpha = 1 - p; c.strokeStyle = e.c; c.lineWidth = 4; c.beginPath(); c.arc(h.x, h.y - 20, 16 + 34 * p, 0, 7); c.stroke(); }
  if (e.k === 'orb') { c.fillStyle = e.c; c.beginPath(); c.arc(e.x + (e.tx - e.x) * p, e.y + (e.ty - e.y) * p, 5, 0, 7); c.fill(); }
  if (e.k === 'cast') {
    c.strokeStyle = c.fillStyle = e.c; c.lineCap = 'round';
    if (e.i === 0) { c.globalAlpha = 1 - p; const l = e.len * Math.min(1, p * 3), dx = Math.cos(e.a), dy = Math.sin(e.a); for (const [w, k] of [[54, V.INK], [44, e.c], [18, '#fff']]) { c.globalAlpha = (k === '#fff' ? .95 : k === e.c ? .75 : .4) * (1 - p); c.strokeStyle = k; c.lineWidth = w * (1 - p * .6); c.beginPath(); c.moveTo(e.x0 + dx * 20, e.y0 - 16 + dy * 20); c.lineTo(e.x0 + dx * l, e.y0 - 16 + dy * l); c.stroke(); } }
    else if (e.s.self) { c.globalAlpha = 1 - p; c.lineWidth = 4; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(h.x, h.y - (p * 60 + i * 12), 26, 8, 0, 0, 7); c.stroke(); } }
    else if (e.s.one) { c.globalAlpha = 1 - p * p; c.save(); c.translate(e.x, e.y - Math.max(0, 1 - p * 4) * 300); c.scale(2.1, 2.1); V.f(c, 'M-6 -80L6 -80L6 -14L0 0L-6 -14Z', e.c, 2); V.f(c, 'M-15 -80L15 -80M0 -80L0 -98', null, 5, '#d9a63a'); c.restore(); if (p > .25) { c.lineWidth = 5; c.beginPath(); c.arc(e.x, e.y, e.r * (p - .25) / .75, 0, 7); c.stroke(); } }
    else { const col = e.i === 3 ? (e.id === 'kiem' ? '#8fe0ff' : '#c9a6ff') : e.c; c.fillStyle = col; c.globalAlpha = .07 * (1 - p); c.beginPath(); c.arc(e.x, e.y, e.r, 0, 7); c.fill(); c.globalAlpha = 1 - p; for (const [w, k] of [[8, V.INK], [4, col]]) { c.lineWidth = w; c.strokeStyle = k; c.beginPath(); c.arc(e.x, e.y, e.r * Math.min(1, .3 + p * 2), 0, 7); c.stroke(); } c.globalAlpha = 1 - p; for (let i = 0; i < 14; i++) { const a = i * 2.4 + e.i, d = e.r * (.25 + .7 * ((i * 37 % 14) / 14)), x = e.x + Math.cos(a) * d, y = e.y + Math.sin(a) * d, v = Math.min(1, p * 2.6 - (i % 4) * .15); if (v < 0) continue; c.save(); c.translate(x, y - (1 - v) * 90); if (e.id === 'kiem') { V.f(c, 'M-4 -46L4 -46L4 -9L0 0L-4 -9Z', e.i === 3 ? '#9fe6ff' : e.c, 1.6); V.f(c, 'M-9 -46L9 -46', null, 3, '#d9a63a'); } else { c.rotate(v * 6 + i); V.f(c, 'M0 0Q9 -11 18 0Q9 7 0 0Z', e.i === 3 ? '#c9a6ff' : e.c, 1); } c.restore(); } }
  }
}
/* đo nhịp khung hình. Máy không kịp thì giảm độ nét của nền vẽ, hiệu ứng giữ nguyên; nếu giảm mà không nhanh hơn (máy khóa 30 khung) thì trả lại độ nét cũ */
let heavy = 0, fN = 0, fT = 0, fMax = 0, tryT = 0, tryN = 0, was = 0, truoc = 0;
/* hạ nét giữa trận: hình đã dựng giữ nguyên ở độ nét D, chỉ mặt vẽ nhỏ lại và mọi nét vẽ co theo RK, nên không phải dựng lại hình nào */
const sharp = d => { const r = cv.getBoundingClientRect(); if (B.hold) { D = d; RK = 1; sprites.clear(); } else RK = d / D; DT = d; cv.width = r.width * d; cv.height = r.height * d; words.clear(); if (B.hold) warm(); };
/* ảnh vừa tải xong giữa trận: dựng bộ hình mới dần dần, mỗi khung một ít, xong hết mới thay một lượt */
let net9 = null, khung0 = 0; // khung0: lúc bắt đầu khung này
const dungLai = () => { net9 = { b: B, S: steps(), i: 0, nghi: 0, m: new Map() }; };
function dungDan() {
  const n = net9, t = performance.now(), cu = sprites; if (!n) return; if (n.b !== B) { net9 = null; return; } if (t - khung0 > 10 && ++n.nghi < 4 || n.vua) { n.vua = 0; return; } n.nghi = 0; n.vua = 1; // khung nào đã nặng thì để khung sau, và không dựng hai khung liền
  sprites = n.m; try { do n.S[n.i++]?.(); while (n.i < n.S.length && performance.now() - t < 4); } finally { sprites = cu; }
  if (n.i >= n.S.length) { net9 = null; sprites = n.m; }
}
function pace(raw) {
  if (raw <= 0 || raw > .4) return;
  fN++; fT += raw; fMax = Math.max(fMax, raw);
  if (fT >= .5) { const e = $('#fps'); if (e) { const n = Math.round(fN / fT); e.textContent = `fps - ${n}`; e.classList.toggle('cham', n < 50); } fN = fT = fMax = 0; }
  if (net9) { tryN = tryT = 0; return; } if (slow === 9 || raw > .1) return; // khung kẹt lẻ tẻ (đang tải ảnh) thì bỏ qua
  tryT += raw; if (++tryN < 100) return; const tb = tryT / tryN; tryN = tryT = 0;
  if (truoc) { const t = truoc; truoc = 0; if (tb > was * .93) { slow = 9; truoc = t; ui.net = [BAN.n, Math.max(0, ui.net[1] - 1)]; saveUi(); if (B) sharp(t); return; } } // hạ nét mà không nhanh hơn: máy khóa 30 khung, trả lại nét cũ
  heavy = tb > .0186 ? heavy + 1 : 0; if (heavy > 1 && D > 1.4 && slow < 3) { truoc = net(); was = tb; slow++; heavy = 0; ui.net = [BAN.n, slow]; saveUi(); if (B) sharp(net()); }
}
let last = 0, che9 = 0; /* che9: cảnh truyện hay màn thông tin đã che kín màn hình được bao lâu */
function frame(now) {
  if (V.kiep.on) { last = now; return requestAnimationFrame(frame); } // đang độ kiếp thì sảnh nghỉ
  requestAnimationFrame(frame);
  khung0 = performance.now(); const raw = (now - last) / 1000 || 0, dt = Math.min(.05, raw); last = now; time += dt;
  if (!W || V.trieu.on) return;
  if (B?.hold) return arena(0);
  if (B?.xem) { if (!$('#hud .tipp')) B.xem = 0; return arena(0); } /* đang đè giữ xem công dụng phù */
  if (B && $('#veil').hidden) {
    const sp = B.over ? 1 : V.canh.step(dt); acc += dt * sp; let mx = joy.x, my = joy.y; if (!joy.on) { mx = (keys.r || 0) - (keys.l || 0); my = (keys.d || 0) - (keys.u || 0); }
    while (acc >= 1 / 60 && !B.over && !B.choice) { mark(); B.step(1 / 60, mx, my); acc -= 1 / 60; }
    if (B.choice) acc = 0;
    if (st.auto && !B.over) auto();
    events(); tick(); feedStep(dt);
    pace(raw); dungDan(); luuTran(raw);
    B.hero.px === undefined ? arena(dt) : between2(Math.min(1, acc * 60), () => arena(dt * Math.max(.3, sp)));
    if (B.over && (endT += dt) > 1.2) finish(); else if (B.choice && !B.over && !V.canh.on) milestone();
    return;
  }
  che9 = $('#veil').matches('.cine:not([hidden]),.hnv:not([hidden])') ? che9 + raw : 0;
  if (che9 > .3) { if (burst > 0) burst = Math.max(0, burst - dt / 2.3); return; } /* che kín rồi thì phía sau nghỉ vẽ, máy đỡ nóng */
  B ? arena(0) : home(dt);
}
// lỗi ở một phần thì ghi lại và chạy tiếp, không để cả màn đen
const loi9 = new Set(), thu9 = (f, khac) => { try { return f(); } catch (e) { if (!loi9.has(e.message)) { loi9.add(e.message); console.error(e); } return khac; } };
function auto() { // tự tung chiêu khi đáng dùng
  const h = B.hero, m = B.near(h.x, h.y, 200).length, w = B.foes.some(f => f.wind > 0), big = B.foes.some(f => (f.chief || f.elite) && Math.hypot(f.x - h.x, f.y - h.y) < 330);
  if (w || m > 4) B.cast(0); if (m > 6 || big) { B.cast(1); B.cast(3); B.cast(4); B.cast(6); } if (m > 3 || big) B.cast(5); if (h.hp < h.max * .6) B.cast(2);
}
/* ---------- bế quan lúc vắng mặt ---------- */
let quan = null, xaT = 0;
function moQuan() {
  const dd = st.chosen && st.wins && L.ddOk(st, dstr()); if (!quan && !dd) return; if (B || !$('#veil').hidden || V.trieu.on || V.kiep.on) return setTimeout(moQuan, 1500); // đang bận thì chờ
  if (!quan) return ddSheet(); if (dd) setTimeout(moQuan, 1500);
  const q = quan; quan = null; L.xuatQuan(st, q); save(); // cộng ngay, đóng kiểu nào cũng không mất
  const m = Math.round(q.h * 60), o = (i, n, t) => `<div>${i}<b>+${n}</b><small>${t}</small></div>`;
  openSheet(`<h2 class="mid">Xuất quan</h2><p class="mid sub">Bế quan ${m >= 60 ? (m / 60 | 0) + ' giờ' : ''}${m % 60 ? ' ' + m % 60 + ' phút' : ''}${q.day ? ', đã đầy' : ''}</p><div class="hold vat9 quan9">${q.xp ? o('<i class="pill" style="--c:#5fc9a4"></i>', Math.max(1, q.p) + '%', 'Tu vi') : ''}${o(mx(0), num(q.stone), 'Linh thạch')}${q.herb ? o(mx(1), num(q.herb), 'Linh thảo') : ''}</div><button class="big" style="margin-top:12px" data-a="xuatquan">Nhận</button>`);
}
// chỉ ghi khi bản trong máy là của chính tab này, kẻo tab cũ đè lên bản mới hơn
document.addEventListener('visibilitychange', () => { if (B) { if (document.hidden) luuAn(); return; } if (document.hidden) { xaT = nay(); let t = 0; try { t = JSON.parse(localStorage.getItem(slot()))?.t; } catch {} if (st.t && t === st.t) save(); } else if (xaT) { const t = xaT; xaT = 0; gioMang().then(() => { const q = L.beQuan({ ...st, t }, nay()); if (q) quan = q; moQuan(); }); } });
requestAnimationFrame(frame); thu9(draw); if (!st.chosen) chooseSheet(); else if (st.path < 0) pathSheet(); else { const t = st.t, s0 = st; gioMang().then(() => { quan = L.beQuan(s0 === st ? { ...st, t } : st, nay()); setTimeout(moQuan, 500); }); }
if ('serviceWorker' in navigator && location.protocol === 'https:' || /[?&]sw\b/.test(location.search)) addEventListener('load', () => setTimeout(() => navigator.serviceWorker.register('sw.js').then(r => r.update()).catch(() => {}), 3000)); // sau khi vào game mới cất dần
window.__game = { get st() { return st; }, set st(v) { st = v; draw(); }, get B() { return B; }, get D() { return D; }, arena };
}
