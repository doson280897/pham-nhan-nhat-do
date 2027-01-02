/* Âm thanh game: Am.mo() trong lần chạm đầu, Am.tieng('danh'), Am.nhac('boss'), Am.nhac(''), Am.im(true) */
const Am = (() => {
  const DIR = 'audio/', PAD = .25;
  // tên: [số bản, âm lượng, cách nhau ít nhất (giây)]
  const T = { danh: [4, .42, .09], trung: [3, .5, .07], phi: [2, .5, .12], kiemi: [3, .5, .08], van: [1, .85, .8], setc: [1, .6, .2], seti: [3, .9, .1], sam: [1, 1, .8],
    hoac: [1, .6, .12], hoai: [2, .8, .12], bang: [1, .65, .15], chet: [3, .48, .1], lencap: [1, .6, .5], hiem: [1, .75, .5], dau: [2, .8, .15], dotpha: [1, .9, 2],
    danhcung: [3, .42, .09], danhthuong: [3, .42, .09], danhquat: [3, .42, .09], chimang: [3, .75, .12], nhat: [4, .3, .06], cothiem: [1, .6, .4],
    trumra: [1, 1, 2], trumha: [1, 1, 2], cotsang: [1, .95, 2], kiepden: [1, .8, 2], kiep1: [1, .7, .2], kiep2: [1, .82, .3], kiep3: [1, .92, .4], kiep4: [1, 1, .6] };
  const N = { sanh: 90, 'thien-nam': 128 * 60 / 98, boss: 160 * 60 / 140, 'huyet-sac': 96 * 60 / 84, 'loan-tinh': 96 * 60 / 88, 'mo-lan': 160 * 60 / 126, 'truy-ma': 96 * 60 / 92, 'dai-tan': 96 * 60 / 76, 'con-ngo': 96 * 60 / 80, 'tieu-cuc': 96 * 60 / 72,
    'nen-gio': 24, 'nen-rung': 24, 'nen-bien': 24, 'nen-luanen': 24, 'nen-mua': 24, 'nen-tuyet': 24 };   // độ dài đúng một vòng, giây
  let C, sfx, mus, amb, voi, all, G; const lv = { m: 1, s: 1, v: 1 }; const cur = { mus: null, amb: null }, want = { mus: '', amb: '' }; let live = 0, muted = false; const dangNap = {}, lai = {}, TO = 1.05, NHUONG = .5; const buf = {}, last = {}, turn = {};
  const names = k => T[k][0] > 1 ? Array.from({ length: T[k][0] }, (_, i) => k + (i + 1)) : [k];
  let khoanM = null, xong = null; const khoan = v => { if (v && !khoanM) khoanM = new Promise(y => { xong = y; setTimeout(y, 12000); }); else if (!v && khoanM) { xong(); khoanM = null; } }; // đang nạp trận thì tiếng nhường mạng cho hình
  let pack; const slice = async f => { const [j, b] = await (pack ||= Promise.resolve(performance.now() < 4000 ? new Promise(y => setTimeout(y, 1200)) : 0).then(() => khoanM).then(() => Promise.all([fetch(DIR + 'tran.json').then(r => r.json()), fetch(DIR + 'tran.mp3').then(r => r.arrayBuffer())])).catch(e => { pack = null; throw e; })); return j[f] && b.slice(j[f][0], j[f][0] + j[f][1]); }; // mọi tiếng ngắn gộp trong một file
  const load = f => buf[f] ||= (f in N ? fetch(DIR + f + '.mp3').then(r => { if (!r.ok) throw Error(f); return r.arrayBuffer(); }) : slice(f)).then(b => new Promise((y, n) => C.decodeAudioData(b, y, n))).then(b => (buf[f].b = b)).catch(e => { delete buf[f]; throw e; });
  function mo() {
    if (C) { if (C.state !== 'running') C.resume().catch(() => {}); return soi(); }
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}   // iPhone: vẫn kêu khi gạt nút im lặng
    C = new (window.AudioContext || window.webkitAudioContext)();
    all = C.createGain(); all.gain.value = muted ? 0 : 1; const lim = C.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 9; lim.attack.value = .003; lim.release.value = .16; all.connect(lim).connect(C.destination);
    sfx = C.createGain(); mus = C.createGain(); mus.gain.value = TO; amb = C.createGain(); amb.gain.value = .5; voi = C.createGain(); G = { m: C.createGain(), s: C.createGain(), v: C.createGain() }; for (const k in G) { G[k].gain.value = lv[k]; G[k].connect(all); } amb.connect(G.s); sfx.connect(G.s); mus.connect(G.m); voi.connect(G.v); C.resume();
    for (const k in T) for (const f of names(k)) load(f).catch(() => {}); for (const o in want) if (want[o]) lap(o, want[o]);
  }
  /* iPhone: ra ngoài rồi vào lại, có cuộc gọi, quay màn hình... thì loa của trang có khi kẹt: báo đang chạy mà đồng hồ đứng yên, hoặc gọi mãi không dậy.
     Sau mỗi lần chạm hay quay lại thì nhìn đồng hồ, đứng yên là bỏ bộ cũ, dựng bộ mới rồi mở lại đúng bản nhạc đang cần. */
  let hen = 0, dung = 0;
  function soi() { if (hen || document.hidden) return; const c = C, t = c.currentTime; hen = setTimeout(() => { hen = 0; if (c !== C || document.hidden || c.state === 'running' && c.currentTime > t) return; if (performance.now() - dung > 4000) dungLai(); }, 900); }
  function dungLai() { dung = performance.now(); const c = C; C = null; for (const o in cur) cur[o] = null; live = 0; for (const k in last) delete last[k]; try { c.close().catch(() => {}); } catch {} mo(); }
  function tieng(k, o = {}) {           // o.g âm lượng nhân thêm, o.pan -1..1, o.sau trễ (giây)
    if (!C || !T[k]) return; const n = C.currentTime + (o.sau || 0), [m, g, gap] = T[k]; if (n - (last[k] ?? -9) < gap || live > 14) return;
    let i = 0; if (m > 1) { do i = Math.random() * m | 0; while (i === turn[k]); turn[k] = i; }
    const f = names(k)[i], p = load(f), go = b => { const s = C.createBufferSource(), v = C.createGain(); s.buffer = b; s.playbackRate.value = m > 1 ? .94 + Math.random() * .12 : 1; v.gain.value = g * (o.g ?? 1) * (m > 1 ? .85 + Math.random() * .15 : 1); let e = v; if (o.pan && C.createStereoPanner) { e = C.createStereoPanner(); e.pan.value = o.pan; v.connect(e); } s.connect(v); e.connect(sfx); live++; s.onended = () => live--; s.start(Math.max(n, C.currentTime));
      if (g > .8) { const q = mus.gain, t = Math.max(n, C.currentTime); q.cancelScheduledValues(t); q.setTargetAtTime(NHUONG, t, .03); q.setTargetAtTime(TO, t + .35, .4); } };   // tiếng lớn thì nhạc nhường một nhịp
    last[k] = n; if (p.b) go(p.b); else if (buf[f].b) go(buf[f].b); else p.then(go).catch(() => {});
  }
  async function lap(o, k) { // o: 'mus' nhạc, 'amb' tiếng nền
    want[o] = k; clearTimeout(lai[o]); if (!C || k && dangNap[o] === k) return; if (cur[o]?.k === k) return;
    const end = () => { const old = cur[o]; if (old) { const t = C.currentTime; old.v.gain.cancelScheduledValues(t); old.v.gain.setTargetAtTime(0, t, .25); old.s.stop(t + 1.5); cur[o] = null; if (old.k !== k) delete buf[old.k]; } };
    if (!k) return end();
    let b; const c = C; dangNap[o] = k; try { b = await load(k); } catch { if (want[o] === k) lai[o] = setTimeout(() => want[o] === k && lap(o, k), 5000); return; } finally { if (dangNap[o] === k) dangNap[o] = ''; } // mạng chập chờn thì 5 giây sau thử lại
    if (want[o] !== k) return; if (c !== C) return lap(o, k); end();
    const s = C.createBufferSource(), v = C.createGain(); s.buffer = b; s.loop = true; s.loopStart = PAD; s.loopEnd = PAD + N[k]; v.gain.value = 0; v.gain.setTargetAtTime(1, C.currentTime, .15); s.connect(v).connect(o === 'mus' ? mus : amb); s.start(0, PAD); cur[o] = { k, s, v };
  }
  const nhac = k => lap('mus', k), nen = k => lap('amb', k && 'nen-' + k);
  const ve = () => { if (!C) return; if (document.hidden) C.suspend().catch(() => {}); else mo(); }; document.addEventListener('visibilitychange', ve); addEventListener('pageshow', ve); addEventListener('focus', ve);
  return { mo, tieng, nhac, nen, khoan, get C() { return C; }, get out() { return sfx; }, get voi() { return voi; }, to(k, x) { lv[k] = x; if (G) G[k].gain.setTargetAtTime(x, C.currentTime, .03); }, // to: âm lượng m nhạc, s hiệu ứng, v giọng nói
    nho(x) { if (mus) mus.gain.setTargetAtTime(x ? .32 : TO, C.currentTime, .12); }, im(x) { muted = x; if (all) all.gain.setTargetAtTime(x ? 0 : 1, C.currentTime, .05); }, get dang() { return cur.mus?.k || ''; }, T, N };
})();
