/* easter egg: type "reze" or tap the name five times */
(() => {
  let typed = '', taps = 0, timer, busy = false;
  const rain = () => {
    if (busy) return;
    busy = true;
    for (let i = 0; i < 40; i++) {
      const s = document.createElement('span');
      s.textContent = Math.random() < 0.5 ? '🍪' : '🌸';
      s.setAttribute('aria-hidden', 'true');
      s.style.cssText = `position:fixed;top:-40px;left:${Math.random() * 100}vw;font-size:${18 + Math.random() * 22}px;z-index:1001;pointer-events:none`;
      document.body.appendChild(s);
      s.animate([{ transform: 'none' }, { transform: `translateY(${innerHeight + 80}px) rotate(${Math.random() * 720 - 360}deg)` }],
        { duration: 2200 + Math.random() * 1800, delay: Math.random() * 900, fill: 'forwards' }).onfinish = () => s.remove();
    }
    setTimeout(() => { busy = false; }, 5000);
  };
  addEventListener('keydown', e => {
    if (e.key.length !== 1 || e.target.closest('input, textarea')) return;
    typed = (typed + e.key.toLowerCase()).slice(-4);
    if (typed === 'reze') rain();
  });
  document.querySelector('.brand')?.addEventListener('click', () => {
    clearTimeout(timer);
    timer = setTimeout(() => { taps = 0; }, 1500);
    if (++taps === 5) { taps = 0; rain(); }
  });
})();
