/* Arshi — personal site. Vanilla JS: magic mode, typewriter, stars, scroll UI. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));
  const listen = (target, type, fn, opts) => target.addEventListener(type, fn, opts);

  const hero = $('.hero');
  const head = $('.site-head');
  const bar = $('.progress__bar');
  const lightEls = $$('[data-theme="light"]');
  const toggle = $('#magic-toggle');
  const stateEl = $('#magic-state');
  const typingEl = $('#typing');
  const cursor = $('.cursor');
  const dot = $('.cursor__dot');
  const ring = $('.cursor__ring');
  const toast = $('#toast');

  /* ---------------------------------------------------------- magic state */
  const PHRASES = [
    'web developer — building Safhe',
    'React · TypeScript · Vite · Node.js',
    'also working on Dashto — open-world game',
    'exploring Salam & Sialk languages',
  ];
  let stored = null;
  try {
    stored = localStorage.getItem('arshi-magic');
  } catch (e) {}
  let userChosen = stored !== null;
  let magic = stored ? stored === 'on' : !reduce;
  let typeTimer = 0;
  let typeGen = 0;

  function stopTyping() {
    typeGen += 1;
    clearTimeout(typeTimer);
    if (typingEl) typingEl.textContent = PHRASES[0];
  }

  function startTyping() {
    if (!typingEl) return;
    typeGen += 1;
    clearTimeout(typeTimer);
    const gen = typeGen;
    let i = 0;
    let j = 0;
    let deleting = false;
    const tick = () => {
      if (gen !== typeGen) return;
      const phrase = PHRASES[i];
      if (!deleting) {
        j += 1;
        typingEl.textContent = phrase.slice(0, j);
        if (j >= phrase.length) {
          deleting = true;
          typeTimer = setTimeout(tick, 1900);
          return;
        }
        typeTimer = setTimeout(tick, 40 + Math.random() * 32);
      } else {
        j -= 1;
        typingEl.textContent = phrase.slice(0, j);
        if (j <= 0) {
          deleting = false;
          i = (i + 1) % PHRASES.length;
          typeTimer = setTimeout(tick, 300);
          return;
        }
        typeTimer = setTimeout(tick, 18);
      }
    };
    typingEl.textContent = '';
    typeTimer = setTimeout(tick, 350);
  }

  function clearTilt(el) {
    el.style.removeProperty('--rx');
    el.style.removeProperty('--ry');
    el.style.removeProperty('--mx');
    el.style.removeProperty('--my');
  }

  function applyMagic(on, persist) {
    magic = on;
    root.classList.toggle('magic-off', !on);
    root.classList.toggle('has-cursor', on && fine && !!cursor);
    if (toggle) {
      toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      toggle.title = on
        ? 'Magic mode is on — click to turn the animation layer off'
        : 'Magic mode is off — click to turn the animation layer on';
    }
    if (stateEl) stateEl.textContent = on ? 'on' : 'off';
    if (on) {
      startTyping();
    } else {
      stopTyping();
      if (cursor) cursor.classList.remove('is-live');
      $$('[data-tilt]').forEach(clearTilt);
      $$('[data-magnetic]').forEach((el) => {
        el.style.transform = '';
      });
    }
    if (persist) {
      userChosen = true;
      try {
        localStorage.setItem('arshi-magic', on ? 'on' : 'off');
      } catch (e) {}
    }
  }

  /* ---------------------------------------------------------- decorative stars & dust */
  const starsBox = $('#stars');
  if (starsBox) {
    let html = '';
    for (let i = 0; i < 36; i += 1) {
      const left = (Math.random() * 100).toFixed(1);
      const top = (Math.random() * 90).toFixed(1);
      const size = (Math.random() * 2.2 + 1).toFixed(1);
      const dur = (Math.random() * 3.4 + 2.6).toFixed(1);
      const delay = (Math.random() * 6).toFixed(1);
      html += `<span style="left:${left}%;top:${top}%;--s:${size}px;--d:${dur}s;--dl:-${delay}s"></span>`;
    }
    starsBox.innerHTML = html;
  }
  const dustBox = $('#dust');
  if (dustBox) {
    let html = '';
    for (let i = 0; i < 18; i += 1) {
      const left = (Math.random() * 100).toFixed(1);
      const size = (Math.random() * 1.4 + 1.2).toFixed(1);
      const dur = (Math.random() * 7 + 11).toFixed(1);
      const delay = (Math.random() * 16).toFixed(1);
      const drift = Math.round(Math.random() * 70 - 35);
      html += `<span style="--l:${left}%;--s:${size}px;--d:${dur}s;--dl:-${delay}s;--x:${drift}px"></span>`;
    }
    dustBox.innerHTML = html;
  }

  /* ---------------------------------------------------------- scroll reveal */
  const pending = $$('[data-reveal]');
  function revealInView() {
    if (!pending.length) return;
    const vh = window.innerHeight;
    for (let i = pending.length - 1; i >= 0; i -= 1) {
      const r = pending[i].getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > 0) {
        pending[i].classList.add('is-in');
        pending.splice(i, 1);
      }
    }
  }

  /* ---------------------------------------------------------- scroll UI */
  let anchorY = window.scrollY;
  let queued = false;
  function paintScroll() {
    queued = false;
    revealInView();
    const y = window.scrollY;
    const max = root.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)).toFixed(4) : '0'})`;
    if (head) {
      head.classList.toggle('is-stuck', y > 28);
      if (y <= 340) {
        head.classList.remove('is-hidden');
        anchorY = y;
      } else if (y > anchorY + 10) {
        head.classList.add('is-hidden');
        anchorY = y;
      } else if (y < anchorY - 10) {
        head.classList.remove('is-hidden');
        anchorY = y;
      }
      const light = lightEls.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 40 && r.bottom >= 40;
      });
      head.classList.toggle('is-light', light);
    }
  }
  function queueScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paintScroll);
  }
  listen(window, 'scroll', queueScroll, { passive: true });
  listen(window, 'resize', queueScroll);

  /* ---------------------------------------------------------- spotlight */
  if (hero) {
    listen(
      hero,
      'pointermove',
      (e) => {
        if (!magic) return;
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
        hero.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
      },
      { passive: true }
    );
  }

  /* ---------------------------------------------------------- custom cursor */
  if (cursor && dot && ring && fine) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight * 0.4;
    let rx = mx;
    let ry = my;
    const render = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
    listen(
      window,
      'pointermove',
      (e) => {
        if (!magic) return;
        mx = e.clientX;
        my = e.clientY;
        cursor.classList.add('is-live');
      },
      { passive: true }
    );
    listen(document, 'pointerover', (e) => {
      const t = e.target;
      if (magic && t instanceof Element && t.closest('a, button, [data-tilt]')) ring.classList.add('is-hover');
    });
    listen(document, 'pointerout', (e) => {
      const t = e.target;
      if (t instanceof Element && t.closest('a, button, [data-tilt]')) ring.classList.remove('is-hover');
    });
    listen(window, 'pointerdown', () => {
      if (magic) cursor.classList.add('is-down');
    });
    listen(window, 'pointerup', () => cursor.classList.remove('is-down'));
  }

  /* ---------------------------------------------------------- magnetic buttons */
  if (fine) {
    $$('[data-magnetic]').forEach((el) => {
      let raf = 0;
      let tx = 0;
      let ty = 0;
      const apply = () => {
        raf = 0;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      };
      listen(
        el,
        'pointermove',
        (e) => {
          if (!magic) return;
          const r = el.getBoundingClientRect();
          tx = Math.max(-8, Math.min(8, (e.clientX - (r.left + r.width / 2)) * 0.22));
          ty = Math.max(-6, Math.min(6, (e.clientY - (r.top + r.height / 2)) * 0.3));
          if (!raf) raf = requestAnimationFrame(apply);
        },
        { passive: true }
      );
      listen(el, 'pointerleave', () => {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        el.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------- 3D tilt cards */
  if (fine) {
    $$('[data-tilt]').forEach((el) => {
      listen(
        el,
        'pointermove',
        (e) => {
          if (!magic) return;
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          el.style.setProperty('--ry', ((px - 0.5) * 7).toFixed(2) + 'deg');
          el.style.setProperty('--rx', ((0.5 - py) * 7).toFixed(2) + 'deg');
          el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
          el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        },
        { passive: true }
      );
      listen(el, 'pointerleave', () => clearTilt(el));
    });
  }

  /* ---------------------------------------------------------- toast, copy link, to-top, toggle */
  let toastTimer = 0;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2400);
  }

  const copyBtn = $('#copy-link');
  if (copyBtn) {
    listen(copyBtn, 'click', async () => {
      const url = 'https://uiarshi.github.io/arshi/';
      let ok = false;
      try {
        await navigator.clipboard.writeText(url);
        ok = true;
      } catch (e) {
        ok = false;
      }
      if (!ok) {
        try {
          const ta = document.createElement('textarea');
          ta.value = url;
          ta.setAttribute('readonly', '');
          ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand('copy');
          ta.remove();
        } catch (e) {
          ok = false;
        }
      }
      showToast(ok ? 'Link copied — thanks for sharing!' : 'Could not copy the link');
    });
  }

  const toTop = $('#to-top');
  if (toTop) {
    listen(toTop, 'click', () => {
      window.scrollTo({ top: 0, behavior: magic ? 'smooth' : 'auto' });
    });
  }

  if (toggle) {
    listen(toggle, 'click', () => applyMagic(!magic, true));
  }

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', (e) => {
      if (!userChosen) applyMagic(!e.matches, false);
    });
  }

  /* ---------------------------------------------------------- boot */
  applyMagic(magic, false);
  queueScroll();
  listen(window, 'load', queueScroll);
  window.addEventListener('pageshow', queueScroll);
})();
