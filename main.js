/* ═══════════════════════════════════════════════════════════════════════
   Prince Sahani — "From the Start"
   scroll-driven 2.5D engine: smooth scroll, sticky scenes, parallax depths,
   kinetic lyric typography, project deck, petals, tilt. No dependencies.
   ═══════════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const html = document.documentElement;
  const body = document.body;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) html.classList.add('reduced');

  const scenes = [...document.querySelectorAll('[data-scene]')];
  const intro = document.getElementById('oh');
  const railNum = document.getElementById('railNum');
  const chapterLabel = document.getElementById('chapterLabel');
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  const workScene = document.getElementById('work');
  const projs = [...document.querySelectorAll('.proj')];
  const workBtns = [...document.querySelectorAll('.work__nav button')];

  let vh = innerHeight;
  let flowMode = false;
  let sceneTops = [];
  let activeProjIdx = -1;
  let lastKey = '';

  /* ── document offset helper (ignores transforms) ─────────────────── */
  const docTop = el => {
    let t = 0, n = el;
    while (n) { t += n.offsetTop; n = n.offsetParent; }
    return t;
  };

  /* ── split kinetic lyric words (keeps <em> and <br>) ─────────────── */
  const wordEls = [];
  document.querySelectorAll('[data-kinetic]').forEach(el => {
    const [a, b] = (el.dataset.kinetic || '0.05,0.5').split(',').map(Number);
    const words = [];
    const walk = node => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = part;
          w.appendChild(wi); frag.appendChild(w); words.push(wi);
        });
        node.replaceWith(frag);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        [...node.childNodes].forEach(walk);
      }
    };
    [...el.childNodes].forEach(walk);
    const n = words.length;
    words.forEach((wi, i) => {
      wi.style.setProperty('--i', i);
      wordEls.push({ wi, scene: el.closest('[data-scene]'), start: a + (b - a) * (n ? i / n : 0), t: -1 });
    });
  });

  /* ── confess letters ─────────────────────────────────────────────── */
  const letterEls = [];
  document.querySelectorAll('[data-letters]').forEach(el => {
    [...el.querySelectorAll('span')].forEach((sp, i) => {
      sp.style.setProperty('--dx', (i % 2 ? '' : '-') + (80 + i * 16) + 'px');
      sp.style.setProperty('--sk', (i % 2 ? '-' : '') + '16deg');
      letterEls.push({ el: sp, scene: el.closest('[data-scene]'), start: 0.035 + i * 0.032, fade: 0.11, t: -1 });
    });
  });

  /* ── scroll-driven reveals ───────────────────────────────────────── */
  const rvEls = [...document.querySelectorAll('[data-rv]')].map(el => {
    const [a, b] = (el.dataset.rv || '0.2,0.45').split(',').map(Number);
    return { el, a, b, scene: el.closest('[data-scene]'), t: -1 };
  });

  /* ── parallax layers ─────────────────────────────────────────────── */
  const parEls = [...document.querySelectorAll('[data-par]')].map(el => {
    const v = (el.dataset.par || '').split(',').map(x => parseFloat(x) || 0);
    el.style.setProperty('--px', v[0] || 0);
    el.style.setProperty('--py', v[1] || 0);
    el.style.setProperty('--rot', v[2] || 0);
    el.style.setProperty('--pz', v[3] || 0);
    const sc = parseFloat(el.dataset.scale);
    if (sc) el.style.setProperty('--sc', sc);
    return { el, scene: el.closest('[data-scene]'), base: 0 };
  });

  /* ── petals ──────────────────────────────────────────────────────── */
  const petalWrap = document.getElementById('petals');
  if (petalWrap && !reduced) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('span');
      p.className = 'petal';
      p.style.setProperty('--x', (Math.random() * 100).toFixed(1) + 'vw');
      p.style.setProperty('--s', (7 + Math.random() * 9).toFixed(1) + 'px');
      p.style.setProperty('--dur', (9 + Math.random() * 11).toFixed(1) + 's');
      p.style.setProperty('--delay', (-Math.random() * 20).toFixed(1) + 's');
      p.style.setProperty('--drift', ((Math.random() * 2 - 1) * 22).toFixed(1) + 'vw');
      p.style.setProperty('--spin', (360 + Math.random() * 600).toFixed(0) + 'deg');
      frag.appendChild(p);
    }
    petalWrap.appendChild(frag);
  }

  /* ── flow reveal observer ────────────────────────────────────────── */
  const io = new IntersectionObserver(entries => {
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target;
      el.classList.add('is-in');
      if (el.hasAttribute('data-rv')) el.style.setProperty('--t', 1);
      if (el.hasAttribute('data-kinetic')) el.querySelectorAll('.wi').forEach(w => w.style.setProperty('--t', 1));
      io.unobserve(el);
    }
  }, { threshold: 0.16, rootMargin: '0px 0px -6% 0px' });

  function observeFlow() {
    io.disconnect();
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
    if (flowMode) {
      document.querySelectorAll('[data-rv], [data-kinetic]').forEach(el => {
        const sc = el.closest('[data-scene]');
        if (sc && sc.classList.contains('is-flow')) io.observe(el);
      });
    }
  }

  /* ── flow / pinned mode ──────────────────────────────────────────── */
  function setFlow() {
    flowMode = reduced || matchMedia('(max-width: 820px)').matches;
    for (const s of scenes) {
      const pinned = s.hasAttribute('data-pin') && !flowMode;
      s.classList.toggle('is-flow', !pinned);
    }
    if (flowMode) {
      projs.forEach(card => {
        card.classList.add('is-active');
        card.style.transform = '';
        card.style.opacity = '';
        card.style.filter = '';
        card.style.zIndex = '';
      });
      activeProjIdx = -1;
    }
    measure();
    observeFlow();
  }

  function measure() {
    vh = innerHeight;
    sceneTops = scenes.map(s => ({ s, top: docTop(s), h: s.offsetHeight }));
    for (const pe of parEls) {
      const sc = pe.scene;
      const pinned = sc && sc.hasAttribute('data-pin') && !sc.classList.contains('is-flow');
      if (pinned || flowMode) continue;
      pe.base = docTop(pe.el) + (pe.el.offsetHeight || 0) * 0.5;
    }
  }

  /* ── smooth wheel scroll (native on touch / reduced motion) ──────── */
  let targetY = scrollY;
  let currentY = scrollY;
  let lastY = scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);

  const canSmooth = () => !reduced;
  addEventListener('wheel', e => {
    if (!canSmooth() || e.ctrlKey) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; /* let sideways swipes reach the slides */
    if (flowMode && matchMedia('(pointer: coarse)').matches) return;
    e.preventDefault();
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 34;
    else if (e.deltaMode === 2) dy *= innerHeight;
    targetY = clamp(targetY + dy * 0.8, 0, maxScroll()); /* gentler step per notch */
  }, { passive: false });

  addEventListener('scroll', () => {
    if (Math.abs(scrollY - currentY) > 2) { currentY = targetY = scrollY; }
  }, { passive: true });

  const scrollToDoc = y => {
    y = clamp(y, 0, maxScroll());
    if (!canSmooth() || (flowMode && matchMedia('(pointer: coarse)').matches)) window.scrollTo({ top: y, behavior: 'auto' });
    else targetY = y;
  };

  document.querySelectorAll('a[data-scroll]').forEach(a => {
    a.addEventListener('click', e => {
      const hash = a.getAttribute('href');
      if (!hash || !hash.startsWith('#')) return;
      const el = document.querySelector(hash);
      if (!el) return;
      e.preventDefault();
      scrollToDoc(hash === '#top' ? 0 : docTop(el));
      history.replaceState(null, '', hash);
    });
  });

  /* ── work nav buttons ────────────────────────────────────────────── */
  workBtns.forEach((b, i) => b.addEventListener('click', () => {
    if (!workScene) return;
    if (workScene.classList.contains('is-flow')) {
      scrollToDoc(docTop(projs[i]) - vh * 0.12);
    } else {
      const top = docTop(workScene);
      const range = workScene.offsetHeight - vh;
      scrollToDoc(top + ((i + 0.5) / projs.length) * range);
    }
  }));

  /* ── pointer tilt (2.5D stages) ──────────────────────────────────── */
  let tTX = 0, tTY = 0, cTX = 0, cTY = 0;
  addEventListener('pointermove', e => {
    if (reduced || flowMode || e.pointerType === 'touch') return;
    const mx = (e.clientX / innerWidth - 0.5) * 2;
    const my = (e.clientY / innerHeight - 0.5) * 2;
    tTX = mx * 4.5;
    tTY = -my * 3.2;
  }, { passive: true });

  /* ── main loop ───────────────────────────────────────────────────── */
  let lastT = 0;
  function frame(now = performance.now()) {
    requestAnimationFrame(frame);
    const dt = lastT ? Math.min(now - lastT, 50) : 16.7;
    lastT = now;
    /* same glide on 60, 90, 120 or 144 Hz screens */
    const ease = 1 - Math.pow(1 - 0.11, dt / 16.7);
    const vhNow = innerHeight;

    if (!reduced) {
      if (Math.abs(targetY - currentY) > 0.1) {
        currentY = lerp(currentY, targetY, ease);
        if (Math.abs(targetY - currentY) < 0.35) currentY = targetY;
        window.scrollTo(0, currentY);
      } else if (Math.abs(scrollY - currentY) > 2) {
        currentY = scrollY;
      }
    } else {
      currentY = scrollY;
    }

    const v = currentY - lastY;
    lastY = currentY;

    if (!reduced) {
      const skew = clamp(v * 0.045, -2.4, 2.4);
      const blur = clamp(Math.abs(v) * 0.03, 0, 2.2);
      html.style.setProperty('--vel-skew', skew.toFixed(2) + 'deg');
      html.style.setProperty('--vel-blur', blur.toFixed(2) + 'px');
      cTX = lerp(cTX, tTX, 0.07);
      cTY = lerp(cTY, tTY, 0.07);
      html.style.setProperty('--tiltx', cTX.toFixed(2));
      html.style.setProperty('--tilty', cTY.toFixed(2));
    }

    const max = maxScroll();
    html.style.setProperty('--prog', max > 0 ? (clamp(currentY / max, 0, 1)).toFixed(4) : '0');

    if (!reduced && intro) {
      intro.style.setProperty('--ip', clamp(currentY / vhNow, 0, 1).toFixed(4));
    }

    /* scroll positions of pinned scenes */
    const sceneP = new Map();
    if (!flowMode) {
      for (const s of scenes) {
        if (!s.hasAttribute('data-pin')) continue;
        const rect = s.getBoundingClientRect();
        const range = s.offsetHeight - vhNow;
        const p = range > 0 ? clamp(-rect.top / range, 0, 1) : 0;
        sceneP.set(s, p);
        s.style.setProperty('--p', p.toFixed(4));
      }
    }

    /* parallax depth */
    if (!flowMode) {
      const center = currentY + vhNow * 0.5;
      for (const pe of parEls) {
        let q;
        if (pe.scene && sceneP.has(pe.scene)) q = sceneP.get(pe.scene) * 2 - 1;
        else q = clamp((center - pe.base) / (vhNow * 0.8), -1.15, 1.15);
        pe.el.style.setProperty('--q', q.toFixed(4));
      }
    }

    /* pinned-scene reveals, lyric words, confess letters, project deck */
    if (!flowMode) {
      for (const rv of rvEls) {
        if (!rv.scene || !sceneP.has(rv.scene)) continue;
        const t = clamp((sceneP.get(rv.scene) - rv.a) / (rv.b - rv.a), 0, 1);
        if (Math.abs(t - rv.t) > 0.002) { rv.t = t; rv.el.style.setProperty('--t', t.toFixed(3)); }
      }
      for (const w of wordEls) {
        if (!w.scene || !sceneP.has(w.scene)) continue;
        const t = clamp((sceneP.get(w.scene) - w.start) / 0.055, 0, 1);
        if (Math.abs(t - w.t) > 0.002) { w.t = t; w.wi.style.setProperty('--t', t.toFixed(3)); }
      }
      for (const L of letterEls) {
        if (!L.scene || !sceneP.has(L.scene)) continue;
        const t = clamp((sceneP.get(L.scene) - L.start) / L.fade, 0, 1);
        if (Math.abs(t - L.t) > 0.002) { L.t = t; L.el.style.setProperty('--t', t.toFixed(3)); }
      }

      if (workScene && sceneP.has(workScene)) {
        const t = clamp(sceneP.get(workScene) * projs.length - 0.5, 0, projs.length - 1);
        projs.forEach((card, i) => {
          const pos = i - t;
          let y, z, sc, rot, op, blur;
          if (pos >= 0) {
            y = pos * vhNow * 0.27; z = -pos * 220; sc = 1 - pos * 0.06;
            rot = pos * -2.2; op = clamp(1 - pos * 0.55, 0, 1); blur = pos * 3.5;
          } else {
            y = pos * vhNow * 0.6; z = -Math.abs(pos) * 120; sc = 1 + pos * 0.03;
            rot = pos * 3; op = clamp(1 + pos * 2.4, 0, 1); blur = -pos * 16;
          }
          card.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
          card.style.opacity = op.toFixed(3);
          card.style.filter = blur > 0.15 ? `blur(${Math.min(blur, 14).toFixed(1)}px)` : 'none';
          card.style.zIndex = String(100 - Math.round(Math.abs(pos) * 10));
          card.classList.toggle('is-active', Math.abs(pos) <= 0.5);
        });
        const idx = clamp(Math.round(t), 0, projs.length - 1);
        if (idx !== activeProjIdx) {
          activeProjIdx = idx;
          workBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
        }
      }
    }

    /* chapter chrome */
    let cur = sceneTops[0] || null;
    for (const it of sceneTops) {
      const end = it.top + (it.s.hasAttribute('data-pin') && !it.s.classList.contains('is-flow') ? it.h - vhNow : it.h * 0.5);
      if (it.top <= currentY + vhNow * 0.4) cur = it;
    }
    if (cur) {
      const s = cur.s;
      const key = (s.dataset.chapter || '') + (s.dataset.name || '');
      if (key !== lastKey) {
        lastKey = key;
        railNum.textContent = s.dataset.chapter || '01';
        chapterLabel.textContent = `${s.dataset.chapter || '01'} — ${s.dataset.name || ''}`;
        navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + s.id));
      }
    }
  }

  /* ── resize / boot ───────────────────────────────────────────────── */
  let resizeRaf = 0;
  const onResize = () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => {
      targetY = currentY = scrollY;
      setFlow();
    });
  };
  addEventListener('resize', onResize);
  addEventListener('orientationchange', onResize);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', e => {
    if (e.matches) html.classList.add('reduced'); else html.classList.remove('reduced');
    location.reload();
  });
  addEventListener('load', () => { measure(); });

  setFlow();
  requestAnimationFrame(frame);

  const reveal = () => {
    body.classList.add('is-ready');
    setTimeout(() => body.classList.remove('is-loading'), 80);
    measure();
  };
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(r => setTimeout(r, 1200))]).then(() => requestAnimationFrame(reveal));
  setTimeout(reveal, 1600);
})();

/* play clips only while on screen; with reduced motion, show controls instead */
(() => {
  const vids = document.querySelectorAll('video');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { vids.forEach(v => v.controls = true); return; }
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: 0.25 });
  vids.forEach(v => io.observe(v));
})();

/* friends and cats slides; use the live copy if a picture is not downloaded yet */
document.querySelectorAll('img[data-live]').forEach(img => {
  const useLive = () => { if (img.src !== img.dataset.live) img.src = img.dataset.live; };
  img.addEventListener('error', useLive, { once: true });
  if (img.complete && !img.naturalWidth) useLive();
});
document.querySelectorAll('[data-slide]').forEach(btn => btn.addEventListener('click', () => {
  const strip = btn.closest('section').querySelector('.strip');
  strip.scrollBy({ left: btn.dataset.slide * strip.clientWidth * 0.8, behavior: 'smooth' });
}));

/* wheel over the pictures moves the pictures; anywhere else moves the page */
document.querySelectorAll('.strip').forEach(strip => {
  let target = 0, running = false;
  const step = () => {
    const d = target - strip.scrollLeft;
    const before = strip.scrollLeft;
    strip.scrollLeft += Math.abs(d) < 2 ? d : d * 0.18 + Math.sign(d);
    if (Math.abs(d) >= 2 && strip.scrollLeft !== before) return requestAnimationFrame(step);
    running = false;
  };
  strip.addEventListener('wheel', e => {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const max = strip.scrollWidth - strip.clientWidth;
    const from = running ? target : strip.scrollLeft;
    /* at either end, hand the wheel back to the page so nobody gets stuck */
    if (max <= 0 || (e.deltaY > 0 && from >= max - 2) || (e.deltaY < 0 && from <= 2)) return;
    e.preventDefault();
    e.stopPropagation();
    const dy = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaY;
    target = Math.max(0, Math.min(max, from + dy));
    strip.style.scrollSnapType = 'none';
    if (!running) { running = true; requestAnimationFrame(step); }
  }, { passive: false });
});
