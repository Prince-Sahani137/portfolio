/* joke cookie banner: sets no cookies, only remembers that you answered */
(() => {
  const show = () => {
  if (document.getElementById('ck')) return;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const lines = {
    allow: ['W rizz. +1000 aura 🗿', 'skibidi accepted. the cookies were in ohio all along.', 'no cap you just ate. (i already ate.)', 'gyatt, such trust. fanum tax applied: 1 invisible cookie.'],
    reject: ['bro said no to nothing. sigma behaviour.', '-500 aura. the void is crying.', 'ok that was lowkey mid of you.'],
    fr: ['REAL ONE. rejected fr fr, on god 🙏', 'you listened?? in this economy?? goated.', 'certified W. the rizzler approves.']
  };
  const el = document.createElement('div');
  el.id = 'ck';
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', 'Cookie joke');
  el.innerHTML = `<style>
#ck{position:fixed;left:12px;right:12px;bottom:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:1000;display:flex;flex-wrap:wrap;gap:10px 24px;align-items:center;justify-content:space-between;background:#fffaf0;color:#33211a;border:1px solid #6e461933;border-radius:16px;padding:14px 18px;box-shadow:0 18px 50px -16px #0008;font:14px/1.5 Manrope,sans-serif}
#ck b{display:block;font-size:15px}
#ck div{display:flex;flex-wrap:wrap;gap:8px}
#ck button,#ck a{font:700 13px Manrope,sans-serif;color:inherit;background:none;border:1px solid #33211a55;border-radius:40px;padding:8px 14px;cursor:pointer;text-decoration:none}
#ck .go{background:#a4301f;border-color:#a4301f;color:#fff}
</style>
<p><b>ALLOW COOKIES?</b>(there's no cookies, i ate them all :3)</p>
<div>
  <button class="go" data-a="allow">allow cookies</button>
  <button data-a="reject">reject</button>
  <button data-a="fr">reject fr (please reject)</button>
  <a href="/guestbook">drop a crumb in the guestbook 🍪</a>
</div>`;
  const remember = () => { try { localStorage.setItem('cookieJoke', '1'); } catch {} };
  el.addEventListener('click', e => {
    if (e.target.closest('a')) return remember();
    const b = e.target.closest('button');
    if (!b) return;
    remember();
    el.innerHTML = el.querySelector('style').outerHTML + `<p role="status"><b>${pick(lines[b.dataset.a])}</b></p>`;
    setTimeout(() => el.remove(), 4000);
  });
  document.body.appendChild(el);
  };
  let seen = false;
  try { seen = !!localStorage.getItem('cookieJoke'); } catch {}
  if (!seen) show();

  const foot = document.querySelector('.end__footer');
  if (foot) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '🍪';
    b.title = 'cookies';
    b.setAttribute('aria-label', 'Show the cookie popup again');
    b.style.cssText = 'font-size:16px;line-height:1;background:none;border:1px solid currentColor;border-radius:50%;width:32px;height:32px;cursor:pointer';
    b.addEventListener('click', show);
    foot.appendChild(b);
  }
})();
(() => {
  const s = document.createElement('style');
  s.textContent = '@media (max-width:600px){body #ck{padding:10px 12px;gap:8px;font-size:12px}body #ck b{font-size:13px}body #ck div{display:grid;grid-template-columns:1fr 1fr;width:100%}body #ck button,body #ck a{font-size:11px;padding:7px 8px;text-align:center}}';
  document.head.appendChild(s);
})();
