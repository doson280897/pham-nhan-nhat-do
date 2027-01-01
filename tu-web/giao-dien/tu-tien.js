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
