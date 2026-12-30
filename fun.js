(() => {
  /* tab title */
  const title = document.title;
  document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'come back 🥺' : title; });

  const box = css => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;z-index:900;background:#fffaf0;color:#33211a;border:1px solid #6e461933;border-radius:14px;box-shadow:0 14px 34px -14px #0008;font:700 13px Manrope,sans-serif;' + css; return d; };

  /* right-click on the art */
  document.addEventListener('contextmenu', e => {
    const img = e.target.closest('img');
    if (!img || !/reze|gb-shift|chainsaw/i.test(img.src)) return;
    e.preventDefault();
    const t = box(`left:${Math.min(e.clientX, innerWidth - 240)}px;top:${e.clientY}px;padding:10px 14px`);
    t.textContent = 'bro tried to steal the art 💀';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  });

  /* now playing: edit now-playing.json */
  fetch('/now-playing.json', { cache: 'no-store' }).then(r => r.json()).then(s => {
    const foot = document.querySelector('.end__footer');
    if (!foot || !s.song) return;
    const c = document.createElement('span');
    c.style.cssText = 'display:inline-flex;align-items:center;gap:8px';
    const disc = document.createElement('i');
    disc.style.cssText = 'width:22px;height:22px;border-radius:50%;background:conic-gradient(#222,#666,#222,#666,#222);border:7px solid #222;box-sizing:border-box;outline:1px solid #a4301f';
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) disc.animate({ rotate: ['0deg', '360deg'] }, { duration: 2500, iterations: Infinity });
    c.append(disc, `now playing: ${s.song} · ${s.artist}`);
    foot.appendChild(c);
  }).catch(() => {});

  /* visitor counter */
  let mine = null;
  try { mine = localStorage.getItem('thief'); } catch {}
  fetch('/api/visits', { method: mine ? 'GET' : 'POST' }).then(r => r.json()).then(d => {
    if (!mine) { mine = d.count; try { localStorage.setItem('thief', mine); } catch {} }
    const foot = document.querySelector('.end__footer');
    if (!foot || !mine) return;
    const c = document.createElement('span');
    c.textContent = `you're cookie thief #${mine}`;
    foot.appendChild(c);
  }).catch(() => {});
})();
