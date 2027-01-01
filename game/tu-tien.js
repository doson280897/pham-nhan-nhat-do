/* TU TIÊN: màu mạ vàng cho hình nét, và vòng sáng nhỏ nơi ngón tay chạm */
(() => {
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="tt-vang" gradientUnits="userSpaceOnUse" x1="4" y1="2" x2="18" y2="22"><stop offset="0" stop-color="#fff1c9"/><stop offset=".45" stop-color="#e2b866"/><stop offset=".7" stop-color="#a87a34"/><stop offset="1" stop-color="#ecca86"/></linearGradient></defs></svg>');
  const app = document.getElementById('app'); if (!app || !app.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const o = Array.from({ length: 3 }, () => { const e = document.createElement('i'); e.className = 'tt-cham'; app.append(e); return e; }); let n = 0;
  app.addEventListener('pointerdown', e => {
    if (!e.target.closest('button,[data-a]') || app.classList.contains('bat')) return; // trong trận không vẽ thêm gì
    const r = app.getBoundingClientRect(), t = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`;
    o[n++ % 3].animate([{ transform: t + ' scale(.25)', opacity: .9 }, { transform: t + ' scale(1.25)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.15,.7,.3,1)' });
  }, { passive: true });
})();
/* MỤC 31: lời thoại theo đúng màn, và chuột trên máy tính */
(() => {
  const app = document.getElementById('app'), veil = document.getElementById('veil'), sheet = document.getElementById('sheet'), panel = document.getElementById('panel'); if (!app || !veil || !sheet) return;
  // sang màn khác thì câu đang nói của màn cũ dừng lại, khỏi đè lên chữ màn mới. Trong trận thì để nguyên
  const man = () => [veil.hidden ? '' : (sheet.firstElementChild?.className || '') + (sheet.querySelector('h2')?.textContent || ''), app.className.replace(/\s*(home|bat)\b/g, ''), panel?.querySelector('.pt8')?.className || ''].join('|');
  let noi = null, luc = 0, cu = man();
  new MutationObserver(() => {
    const s = document.getElementById('sub'), on = s?.classList.contains('on') && !app.classList.contains('bat'), m = man(), t = performance.now();
    if (!on) { noi = null; cu = m; return; }
    if (noi !== s.textContent) { noi = s.textContent; luc = t; cu = m; return; }
    if (m === cu) return; if (t - luc < 500) { cu = m; return; } cu = m; noi = null; window.Ve?.loi?.hush();
  }).observe(app, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
  // chọn map bằng chuột: mũi tên hai bên, chấm tròn, lăn chuột, phím trái phải
  const di = d => { const e = sheet.querySelector('.maps'); if (!e || veil.hidden) return false; const b = [...e.children], i = b.findIndex(x => x.classList.contains('on')), k = d === null ? i : i + d; if (b[k] && k !== i) b[k].click(); return true; };
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const lui = '<svg class="i" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
    const mui = () => { const k = sheet.querySelector('.bd9'); if (!k) return; if (!k.querySelector('.hnq')) for (const d of [-1, 1]) { const b = document.createElement('button'); b.className = 'hnq' + (d > 0 ? ' r' : ''); b.setAttribute('aria-label', d > 0 ? 'Map sau' : 'Map trước'); b.innerHTML = lui; b.onclick = () => di(d); k.append(b); }
      const b = [...k.querySelectorAll('.maps button')], i = b.findIndex(x => x.classList.contains('on')), q = k.querySelectorAll('.hnq'); if (q[0].disabled !== (i <= 0)) q[0].disabled = i <= 0; if (q[1].disabled !== (i >= b.length - 1)) q[1].disabled = i >= b.length - 1; };
    new MutationObserver(mui).observe(sheet, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    sheet.addEventListener('click', e => { const c = e.target.closest('.cham9 i'); if (c) sheet.querySelectorAll('.maps button')[[...c.parentNode.children].indexOf(c)]?.click(); });
    let nghi = 0; app.addEventListener('wheel', e => {
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (e.target.closest('.bd9')) { e.preventDefault(); if (Math.abs(d) > 8 && performance.now() - nghi > 380) { nghi = performance.now(); di(d > 0 ? 1 : -1); } return; }
      for (let x = e.target; x && x !== app; x = x.parentElement) { const s = getComputedStyle(x); if (/auto|scroll/.test(s.overflowY) && x.scrollHeight > x.clientHeight + 3) return; if (/auto|scroll/.test(s.overflowX) && x.scrollWidth > x.clientWidth + 3) { x.scrollLeft += d; e.preventDefault(); return; } }
    }, { passive: false });
    addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d || veil.hidden || e.target.matches('input')) return; if (!di(d)) sheet.querySelectorAll('.hnq')[d > 0 ? 1 : 0]?.click(); });
  }
})();
