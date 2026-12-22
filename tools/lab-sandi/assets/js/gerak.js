/*
 * Gerak peta cara kerja. Tiap fungsi memperagakan langkah sandinya di atas peta
 * yang sudah jadi, jadi tanpa animasi pun petanya tetap lengkap.
 */
(function () {
  'use strict';
  const tenang = matchMedia('(prefers-reduced-motion: reduce)');
  const PETAK = 32; // lebar sel 30px + celah 2px, sama dengan .strip .row di CSS
  const PUTARAN = 26 * PETAK;

  // Kurva pegas teredam: x(t) = 1 - e^(-ζωt) · (cos ωd·t + (ζω/ωd) · sin ωd·t)
  function pegas(redam, omega = 9) {
    const wd = omega * Math.sqrt(1 - redam * redam);
    const titik = Array.from({ length: 41 }, (_, i) => {
      const t = i / 40;
      const x = 1 - Math.exp(-redam * omega * t) * (Math.cos(wd * t) + ((redam * omega) / wd) * Math.sin(wd * t));
      return i === 40 ? 1 : +x.toFixed(4);
    });
    return `linear(${titik.join(',')})`;
  }
  const adaLinear = CSS.supports('transition-timing-function', 'linear(0, 1)');
  const PEGAS = adaLinear ? pegas(0.72) : 'cubic-bezier(.2,.9,.3,1)';
  const HALUS = 'cubic-bezier(.25,.8,.3,1)';

  /* Animasi peta ditahan sampai petanya masuk layar, supaya tidak habis sebelum dilihat. */
  const peta = document.getElementById('viz');
  let terlihat = false;
  new IntersectionObserver(([e]) => {
    terlihat = e.isIntersecting;
    if (terlihat) peta.getAnimations({ subtree: true }).forEach((a) => a.playState === 'paused' && a.play());
  }, { threshold: 0.2 }).observe(peta);

  function gerakkan(el, frames, opsi) {
    if (!el || tenang.matches) return;
    const a = el.animate(frames, { duration: 520, easing: HALUS, fill: 'backwards', ...opsi });
    if (!terlihat && peta.contains(el)) a.pause();
  }

  const semua = (sel) => Array.from(peta.querySelectorAll(sel));
  const muncul = (el, delay, dy = -10) =>
    gerakkan(el, [{ opacity: 0, transform: `translateY(${dy}px)` }, { opacity: 1, transform: 'none' }], { delay, duration: 320 });

  /* ---------- hero: roda huruf ---------- */
  function hero(wadah, dari) {
    Array.from(wadah.children).slice(dari).forEach((p, i) => {
      gerakkan(p.querySelector('.plain'), [{ backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%' }], { duration: 240, delay: i * 55 });
      gerakkan(p.querySelector('.roda'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-60%)' }], {
        duration: 1000, delay: 140 + i * 55, easing: PEGAS,
      });
    });
  }

  /* ---------- Caesar: pita alfabet meluncur ---------- */
  const posisiPita = () => {
    const p = peta.querySelector('.pita');
    return p ? new DOMMatrix(getComputedStyle(p).transform).m41 : 0;
  };

  function caesar(geserLama, geserBaru, sisa) {
    const x = (geserBaru - geserLama) * PETAK + sisa;
    // Pita berulang tiap 26 huruf, jadi ambil jarak terpendek.
    const mulai = ((((x + PUTARAN / 2) % PUTARAN) + PUTARAN) % PUTARAN) - PUTARAN / 2;
    if (Math.abs(mulai) < 0.5) return;
    gerakkan(peta.querySelector('.pita'), [{ transform: `translateX(${mulai}px)` }, { transform: 'none' }], {
      duration: 650 + Math.min(Math.abs(mulai), 400), easing: PEGAS,
    });
  }

  /* Tarik pita untuk mengganti kunci. `saatGeser(n)` dipanggil tiap pita lewat n petak, `lepas(n)` di akhir. */
  function pasangTarikan(saatGeser, lepas) {
    let t = null;
    peta.addEventListener('pointerdown', (e) => {
      const klip = e.target.closest('.pita-klip');
      if (!klip || e.button !== 0) return;
      const awal = posisiPita();
      const pita = klip.firstElementChild;
      pita.getAnimations().forEach((a) => a.cancel());
      t = { id: e.pointerId, pita, x0: e.clientX - awal, dx: awal, n: 0, laju: 0, waktu: e.timeStamp };
      pita.style.transform = `translateX(${awal}px)`;
      klip.setPointerCapture(e.pointerId);
      klip.classList.add('ditarik');
    });
    peta.addEventListener('pointermove', (e) => {
      if (!t || e.pointerId !== t.id) return;
      const batas = 25 * PETAK;
      const dx = Math.max(-batas, Math.min(batas, e.clientX - t.x0));
      const dt = e.timeStamp - t.waktu;
      if (dt > 0) t.laju = 0.6 * ((dx - t.dx) / dt) + 0.4 * t.laju;
      t.dx = dx;
      t.waktu = e.timeStamp;
      t.pita.style.transform = `translateX(${dx}px)`;
      const n = Math.round(dx / PETAK);
      if (n !== t.n) saatGeser((t.n = n), t.pita);
    });
    const selesai = (e) => {
      if (!t || e.pointerId !== t.id) return;
      const diam = e.type === 'pointercancel' || e.timeStamp - t.waktu > 80;
      const lempar = t.dx + (diam ? 0 : t.laju * 140);
      t.pita.parentElement.classList.remove('ditarik');
      t = null;
      lepas(Math.max(-25, Math.min(25, Math.round(lempar / PETAK))));
    };
    peta.addEventListener('pointerup', selesai);
    peta.addEventListener('pointercancel', selesai);
  }

  /* ---------- Atbash dan Substitusi: huruf pindah kursi ---------- */
  function susunUlang(urutanLama) {
    const sel = semua('.strip .row:last-child .cell');
    sel.forEach((c, i) => {
      const jarak = (urutanLama.indexOf(c.textContent) - i) * PETAK;
      if (!jarak) return;
      // Yang bergerak ke kanan lewat bawah supaya dua arus tidak bertabrakan.
      const lengkung = jarak < 0 ? 14 : 0;
      gerakkan(c, [
        { transform: `translate(${jarak}px,0)` },
        { transform: `translate(${jarak / 2}px,${lengkung}px)` },
        { transform: 'none' },
      ], { duration: 800, delay: i * 14, easing: PEGAS });
    });
  }

  /* ---------- Vigenère: kata kunci dibagikan berulang ---------- */
  function vigenere(dari) {
    const kunci = semua('[data-ki]');
    const angka = semua('.row:last-child .cell');
    const panjang = Number(peta.querySelector('.strip').dataset.kunci);
    const kolom = kunci.map((c) => Array.from(c.parentElement.children).indexOf(c));
    kunci.forEach((c, i) => {
      if (kolom[i] < dari) return;
      const asal = kunci[i % panjang];
      const tunda = dari ? 0 : Math.floor(i / panjang) * 130;
      if (asal === c) muncul(c, i * 40);
      else gerakkan(c, [
        { transform: `translateX(${asal.offsetLeft - c.offsetLeft}px)`, opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { transform: 'none', opacity: 1 },
      ], { duration: 620, delay: tunda + (dari ? 0 : 180), easing: PEGAS });
      muncul(angka[kolom[i]], (dari ? 160 : 620) + (kolom[i] - dari) * 28, -14);
    });
  }

  /* ---------- Rail Fence: huruf turun ke relnya ---------- */
  function rail(dari) {
    const strip = peta.querySelector('.strip');
    const sel = semua('.cell.in').sort((a, b) => a.dataset.kol - b.dataset.kol);
    const garis = strip.querySelector('polyline');
    garis.setAttribute('points', sel.map((c) => `${c.offsetLeft + c.offsetWidth / 2},${c.offsetTop + c.offsetHeight / 2}`).join(' '));
    if (!sel.length) return;
    const atas = Math.min(...sel.map((c) => c.offsetTop));
    const baru = sel.slice(dari);
    baru.forEach((c, i) => {
      gerakkan(c, [{ transform: `translateY(${atas - c.offsetTop}px)` }, { transform: 'none' }], {
        duration: 640, delay: i * 26, easing: PEGAS,
      });
    });
    if (dari) return;
    const turun = baru.length * 26 + 420;
    gerakkan(garis, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: turun, easing: 'linear' });
    // Setelah semua turun, tunjukkan urutan bacanya: rel demi rel.
    semua('.cell.in').forEach((c, i) => {
      const tinta = { background: 'var(--merah)', color: 'var(--card)' };
      gerakkan(c, [{}, { ...tinta, offset: 0.3 }, {}], { duration: 420, delay: turun + i * 32, fill: 'none' });
    });
  }

  /* ---------- Base64: bit yang sama, dikelompokkan ulang ---------- */
  function base64() {
    const dari = semua('[data-bit="8"] i');
    const ke = semua('[data-bit="6"] i');
    const asal = dari.map((b) => b.getBoundingClientRect());
    const tujuan = ke.map((b) => b.getBoundingClientRect());
    ke.forEach((b, i) => {
      if (!asal[i]) return muncul(b, 500 + i * 22); // nol tambahan, bukan bit dari pesan
      gerakkan(b, [
        { transform: `translate(${asal[i].left - tujuan[i].left}px,${asal[i].top - tujuan[i].top}px)`, opacity: 0 },
        { opacity: 1, offset: 0.1 },
        { transform: 'none', opacity: 1 },
      ], { duration: 640, delay: i * 22, easing: PEGAS });
    });
    semua('.result span').forEach((c, i) => muncul(c, 560 + i * 132));
  }

  /* ---------- SHA-256: bit yang berubah membalik ---------- */
  function sha256() {
    semua('.bit-peta i').forEach((b, i) => {
      if (b.className) gerakkan(b, [{ background: 'var(--card)', transform: 'rotateY(180deg)' }, { transform: 'none' }], {
        duration: 380, delay: (i % 32) * 14 + (i >> 5) * 22,
      });
    });
    semua('.hashrow mark').forEach((m, i) => {
      gerakkan(m, [{ transform: 'rotateX(90deg)' }, { transform: 'none' }], { duration: 260, delay: i * 9 });
    });
  }

  /* Huruf yang baru diketik menekan pasangannya di peta. */
  function ketuk(huruf) {
    const [atas, bawah] = semua('.strip .row');
    if (!bawah) return;
    const i = Array.from(atas.children).findIndex((c) => c.textContent === huruf.toUpperCase());
    if (i < 0) return;
    const pita = bawah.querySelector('.pita');
    const hasil = pita ? pita.children[26 + i] : bawah.children[i];
    const tekan = [{ transform: 'none' }, { transform: 'translateY(4px)', offset: 0.35 }, { transform: 'none' }];
    gerakkan(atas.children[i], tekan, { duration: 260, fill: 'none' });
    gerakkan(hasil, tekan, { duration: 260, delay: 90, fill: 'none' });
  }

  /* Hasil baru ditulis dari kiri ke kanan. */
  const tulis = (el) =>
    gerakkan(el, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 420 });

  window.Gerak = { tenang, hero, posisiPita, caesar, pasangTarikan, susunUlang, vigenere, rail, base64, sha256, ketuk, tulis };
})();
