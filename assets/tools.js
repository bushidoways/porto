/* tools.js - perilaku bareng buat halaman /tools: tema sore/malem, nav ngambang, jam Bekasi.
   Kuncinya sama kayak beranda ("nang-theme"), jadi pilihan tema ikut kebawa antar halaman. */
(() => {
  'use strict';
  const root = document.documentElement;
  const KEY = 'nang-theme';
  const THEME_BG = { sore: '#f1e9dc', malem: '#0c0f1b' };
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- tema ---------- */
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const meta = document.createElement('meta');
  meta.name = 'theme-color';
  document.head.appendChild(meta);
  let cur = read() === 'malem' ? 'malem' : 'sore';

  function paint(name) {
    cur = name;
    root.dataset.theme = name;
    meta.content = THEME_BG[name];
    $$('#tTheme button').forEach(b => {
      const on = b.dataset.tset === name;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    document.dispatchEvent(new CustomEvent('nang-theme', { detail: name }));
  }
  function save(name) {
    try { localStorage.setItem(KEY, name); } catch (e) { /* mode privat, gak masalah */ }
    paint(name);
  }
  function themeTo(name, x, y) {
    if (name === cur) return;
    if (REDUCED) { save(name); return; }
    // sapuan lingkaran dari tombol, sama persis kayak di beranda
    const wipe = document.createElement('div');
    wipe.setAttribute('aria-hidden', 'true');
    wipe.style.cssText = 'position:fixed;inset:0;z-index:500;pointer-events:none;background:' + THEME_BG[name] +
      ';clip-path:circle(0px at ' + x + 'px ' + y + 'px);transition:clip-path .75s cubic-bezier(.22,1,.36,1);';
    document.body.appendChild(wipe);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
      wipe.style.clipPath = 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)';
    }));
    setTimeout(() => save(name), 380);
    setTimeout(() => {
      wipe.style.transition = 'opacity .3s';
      wipe.style.opacity = '0';
      setTimeout(() => wipe.remove(), 320);
    }, 800);
  }

  /* ---------- nav ---------- */
  function initNav() {
    const nav = $('#tNav');
    if (!nav) return;
    const panel = $('#tPanel'), links = $('#tLinks'), ham = $('#tHam');
    const veil = $('#tVeil'), dropTg = $('#tToolTg'), item = $('#tToolItem');

    const onScroll = () => {
      nav.classList.toggle('stuck', scrollY > 24);
      const hero = $('.t-hero');
      const over = hero ? scrollY < hero.offsetHeight - 80 : false;
      document.body.classList.toggle('t-onhero', over);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setMenu = open => {
      links.classList.toggle('open', open);
      panel.classList.toggle('menu-open', open);
      ham.setAttribute('aria-expanded', String(open));
    };
    let timer = 0;
    const setDrop = open => {
      clearTimeout(timer);
      panel.classList.toggle('drop-open', open);
      veil.classList.toggle('on', open);
      dropTg.setAttribute('aria-expanded', String(open));
    };
    ham.addEventListener('click', () => setMenu(!links.classList.contains('open')));
    dropTg.addEventListener('click', () => setDrop(!panel.classList.contains('drop-open')));
    if (FINE) {
      item.addEventListener('mouseenter', () => { if (innerWidth > 820) setDrop(true); });
      panel.addEventListener('mouseenter', () => clearTimeout(timer));
      panel.addEventListener('mouseleave', () => { timer = setTimeout(() => setDrop(false), 180); });
    }
    veil.addEventListener('click', () => setDrop(false));
    $$('#tPanel a').forEach(a => a.addEventListener('click', () => { setMenu(false); setDrop(false); }));
    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (panel.classList.contains('drop-open')) { setDrop(false); dropTg.focus(); }
      if (links.classList.contains('open')) { setMenu(false); ham.focus(); }
    });

    $$('#tTheme button').forEach(b => b.addEventListener('click', () => {
      const r = b.getBoundingClientRect();
      themeTo(b.dataset.tset, r.left + r.width / 2, r.top + r.height / 2);
    }));
  }

  /* ---------- jam Bekasi di penutup ---------- */
  function initClock() {
    const el = $('#tClock');
    if (!el) return;
    const fmt = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jakarta' });
    const tick = () => { el.textContent = fmt.format(new Date()).replace('.', ':'); };
    tick();
    setInterval(tick, 15000);
  }

  paint(cur);
  const start = () => { initNav(); initClock(); paint(cur); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
  addEventListener('storage', e => { if (e.key === KEY || e.key === null) paint(read() === 'malem' ? 'malem' : 'sore'); });
  addEventListener('pageshow', () => paint(read() === 'malem' ? 'malem' : 'sore'));
})();
