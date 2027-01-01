// Sau khi đẩy: node cong-cu/kiem-mang.js. Đợi trang trên mạng lên đúng bản, soát đủ file trong tai.json, rồi mở trang thật bằng bản lưu mới và bản lưu đủ đồ.
const fs = require('fs'), path = require('path'), { chromium } = require('playwright'), { createHash } = require('crypto');
const U = 'https://doson280897.github.io/pham-nhan-nhat-do/game/', G = path.join(__dirname, '../game/'), ban = +fs.readFileSync(G + 'ban.js', 'utf8').match(/n: (\d+)/)[1], nghi = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let n = 0; for (let i = 0; i < 40 && n !== ban; i++) { n = +((await (await fetch(U + 'ban.js?' + Math.random())).text()).match(/n: (\d+)/) || [])[1]; if (n !== ban) await nghi(6000); } if (n !== ban) throw Error(`trên mạng mới là bản ${n}, đợi bản ${ban}`);
  const so = await (await fetch(U + 'tai.json?' + Math.random())).json(), L = Object.keys(so), hong = [];
  await Promise.all(Array.from({ length: 12 }, async () => { for (let p; p = L.pop();) { const r = await fetch(U + encodeURI(p) + '?' + so[p][0]), b = Buffer.from(await r.arrayBuffer()); if (!r.ok || createHash('sha1').update(b).digest('hex').slice(0, 8) !== so[p][0]) hong.push(p + ' ' + r.status); } })); if (hong.length) throw Error('file thiếu hoặc sai: ' + hong);
  const b = await chromium.launch(); let loi = 0;
  for (const k of ['bản lưu mới', 'đủ đồ', 'trống đồ']) {
    const p = await (await b.newContext({ viewport: { width: 393, height: 852 } })).newPage(); p.on('pageerror', e => { loi++; console.log(k, 'LỖI', e.message); }); p.on('response', r => { if (r.status() > 399) { loi++; console.log(k, r.status(), r.url()); } }); p.on('console', m => { if (m.type() === 'error' && !/Failed to load/.test(m.text())) { loi++; console.log(k, m.text()); } });
    await p.goto(U); await p.evaluate(k => { const s = k === 'bản lưu mới' ? { ...Luat.newState(), chosen: 1 } : Luat.testSave(28, 0); if (k === 'bản lưu mới') Luat.setPath(s, 0); s.seen = Object.keys(Truyen.scenes); s.t = Date.now(); if (k === 'trống đồ') s.eq = s.eq.map(() => null); localStorage.daocun1 = JSON.stringify(s); }, k); await p.reload(); await p.waitForTimeout(9000);
    const ok = await p.evaluate(() => { const a = document.querySelector('#dan'), c = document.querySelector('#cv'), d = c.getContext('2d').getImageData(c.width / 2, c.height * .3, 1, 1).data; return { nguoi: !!a && !a.hidden, nen: d[0] + d[1] + d[2] > 20 }; }); console.log(k, ok); if (!ok.nguoi || !ok.nen) { loi++; await p.screenshot({ path: '/tmp/mang-hong.png' }); } await p.close();
  }
  await b.close(); if (loi) throw Error(loi + ' lỗi'); console.log(`Bản ${ban} trên mạng mở được, đủ ${Object.keys(so).length} file`);
})().catch(e => { console.log('HỎNG:', e.message); process.exit(1); });
