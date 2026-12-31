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

/* recent notes beside the guestbook link */
(() => {
  const host = document.querySelector('.scene--guest .end__inner');
  if (!host) return;
  const side = document.createElement('aside');
  side.className = 'guest-side';
  side.innerHTML = '<figure><video src="/assets/video/hamburger.mp4" aria-label="Reze hamburger and soda meme, tap to play" loop playsinline preload="none" poster="/assets/img/hamburger-poster.jpg" style="display:block;width:100%;cursor:pointer"></video>tap to play 🍔</figure><p class="joke" style="text-align:center;margin:0 0 18px">sign the guestbook for a free hamburger :3 🍔<br><small>(hamburger is imaginary. i ate that too.)</small></p>';
  host.insertBefore(side, host.querySelector('.end__footer'));
  const best = document.createElement('div');
  side.querySelector('.joke').after(best);
  const starred = fetch('/api/star').then(r => r.json()).then(d => d.top).catch(() => null);
  starred.then(top => {
    if (!top) return;
    const card = document.createElement('a');
    card.className = 'guest-note';
    card.href = '/guestbook';
    const name = document.createElement('b');
    name.textContent = `★ ${top.stars} most starred · ${top.name}`;
    card.append(name, top.message.length > 120 ? top.message.slice(0, 120) + '…' : top.message);
    best.appendChild(card);
  });
  const clip = side.querySelector('video');
  clip.addEventListener('click', () => { if (clip.paused) clip.play(); else clip.pause(); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) clip.pause(); }).observe(clip);
  Promise.all([fetch('/api/guestbook').then(r => r.json()), starred]).then(([d, top]) => {
    for (const e of d.entries.filter(x => x.id !== top?.id).slice(0, 2)) {
      const note = document.createElement('a');
      note.className = 'guest-note';
      note.href = '/guestbook';
      const name = document.createElement('b');
      name.textContent = e.name;
      note.append(name, e.message.length > 90 ? e.message.slice(0, 90) + '…' : e.message);
      side.appendChild(note);
    }
  }).catch(() => {});
})();

/* cinematic entrance + petals */
(() => {
  const scene = document.querySelector('.scene--guest');
  if (!scene) return;
  new IntersectionObserver(([e]) => { if (e.isIntersecting) scene.classList.add('lit'); }, { threshold: 0.2 }).observe(scene);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('i');
    p.className = 'petal';
    p.setAttribute('aria-hidden', 'true');
    p.style.cssText = `left:${10 + Math.random() * 95}%;animation-duration:${9 + Math.random() * 9}s;animation-delay:-${Math.random() * 18}s`;
    scene.appendChild(p);
  }
})();
