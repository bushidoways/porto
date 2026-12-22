/* panggung.js - naro kota (kota.js) ke halaman dan ngatur kameranya.
   wadah [data-kota="gudang"] otomatis dapet kanvas yang diarahin ke gudang.
   tambahan: data-kota-malam  = selalu malam, gak ikut tema
             data-kota-kanan  = objeknya digeser ke kanan, kirinya buat tulisan
             data-kota-skala  = pengali zoom
             data-kota-fy     = titik objeknya jatuh di ketinggian berapa (0 atas, 1 bawah).
   halaman utama pakai Panggung.terbang() buat pindah tempat pas di-scroll. */
const Panggung = (() => {
  const root = document.documentElement;
  const tenang = matchMedia('(prefers-reduced-motion:reduce)');
  const hp = matchMedia('(max-width:820px)');
  const simpanan = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
  const semua = [];
  const temaMalam = () => root.dataset.theme === 'malem';

  const gerakSimpan = simpanan('nang-gerak');
  let jeda = gerakSimpan ? gerakSimpan === 'diam' : tenang.matches;
  let waktu = 20, lalu = 0, kotor = true, jalan = false, mulai = 0;
  let sasaran = temaMalam() ? 1 : 0, malam = sasaran;

  /* kunjungan pertama kota digambar pelan dari ufuk, halaman berikutnya cepat */
  let pernah = null;
  try { pernah = sessionStorage.getItem('nang-kota'); sessionStorage.setItem('nang-kota', '1'); } catch (e) { /* mode privat */ }
  const lamaGambar = pernah ? .8 : 1.9;

  const halus = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  /* kamera gak boleh lihat ke luar peta */
  function batasi(c, w, h) {
    const l = w / c.k, t = h / c.k;
    c.x = Math.max(c.fx * l, Math.min(Kota.W - (1 - c.fx) * l, c.x));
    c.y = Math.max(c.fy * t, Math.min(Kota.H - (1 - c.fy) * t, c.y));
    return c;
  }
  function kamera(id, { skala = 1, fx = .5, fy = .55 } = {}) {
    return v => {
      const t = Kota.tempat[id], k = Math.max(t.k * skala, v.w / Kota.W, v.h / Kota.H);
      return batasi({ x: t.x, y: t.y - 20, k, fx, fy }, v.w, v.h);
    };
  }

  const ukur = v => {
    if (v.cv.offsetParent === null || !v.ukur()) return;
    v.arah = null; v.kam = v.bidik(v); kotor = true; bangun();
  };
  const ubah = new ResizeObserver(es => es.forEach(e => ukur(semua.find(v => v.cv === e.target))));
  const lihat = new IntersectionObserver(es => {
    es.forEach(e => { semua.find(v => v.cv === e.target).tampak = e.isIntersecting; });
    kotor = true; bangun();
  });

  function pasang(wadah, { bidik, tetapMalam = false, sesudah = null }) {
    const cv = document.createElement('canvas');
    cv.className = 'kota-kanvas';
    cv.setAttribute('aria-hidden', 'true');
    wadah.prepend(cv);
    const v = Kota.pandang(cv);
    Object.assign(v, { cv, bidik, tetapMalam, sesudah, tampak: false, arah: null });
    semua.push(v); ubah.observe(cv); lihat.observe(cv);
    return v;
  }

  function terbang(v, bidik, ms = 1500) {
    v.bidik = bidik;
    if (!v.w) return;
    const ke = bidik(v), d = v.kam;
    if (!d || jeda || !v.tampak || Math.hypot(d.x - ke.x, d.y - ke.y) < 1 && Math.abs(d.k - ke.k) < .01) { v.kam = ke; v.arah = null; }
    else v.arah = { dari: { ...d }, ke, t: 0, ms, jauh: Math.min(1, Math.hypot(d.x - ke.x, d.y - ke.y) / 900) };
    kotor = true; bangun();
  }
  function geser(v, dt) {
    const a = v.arah;
    if (!a) return false;
    a.t = Math.min(1, a.t + dt * 1000 / a.ms);
    const e = halus(a.t), antara = p => a.dari[p] + (a.ke[p] - a.dari[p]) * e;
    v.kam = { x: antara('x'), y: antara('y'), k: antara('k') * (1 - .3 * a.jauh * Math.sin(Math.PI * e)), fx: antara('fx'), fy: antara('fy') };
    if (a.t >= 1) { v.kam = { ...a.ke }; v.arah = null; }
    return true;
  }

  function bingkai(now) {
    const dt = Math.min(.05, (now - lalu) / 1000 || 0), ada = semua.some(v => v.tampak && v.kam);
    lalu = now;
    let hidup = false;
    if (!jeda) waktu += dt;
    const lembar = temaMalam() ? 'malam' : 'siang';
    if (ada && !Kota.siap(lembar)) {
      mulai ||= now;
      if (jeda || now - mulai > lamaGambar * 1400) Kota.lengkapi(lembar);
      else Kota.lengkapi(lembar, Math.ceil(Kota.jumlah * dt / lamaGambar) + 1);
      hidup = true;
    }
    if (malam !== sasaran) {
      malam = jeda ? sasaran : sasaran > malam ? Math.min(1, malam + dt / 2) : Math.max(0, malam - dt / 1.6);
      hidup = true;
    }
    for (const v of semua) {
      if (!v.kam || !v.w) continue;
      let g = geser(v, dt);
      if (!v.tampak) continue;
      /* tiap(): animasi tambahan. 'kamera' = pandangannya geser, true = masih ada yang gerak */
      const h = v.tiap && v.tiap(v, dt, waktu);
      if (h) hidup = true;
      if (h === 'kamera') g = true;
      if (v.tetapMalam && !Kota.siap('malam')) { Kota.lengkapi('malam', jeda ? undefined : 40); hidup = true; }
      if (g) hidup = true;
      if (!jeda || kotor || hidup) {
        v.malam = v.tetapMalam ? 1 : malam;
        v.lukis(waktu, !g && Kota.siap(v.tetapMalam ? 'malam' : lembar) && (v.tetapMalam || malam === sasaran));
        if (v.sesudah) v.sesudah(v);
      }
    }
    kotor = hidup && jeda;
    /* gak ada yang kelihatan atau lagi dijeda: berhenti, jangan ngabisin baterai */
    if (ada && (!jeda || hidup)) requestAnimationFrame(bingkai); else jalan = false;
  }
  function bangun() { if (!jalan) { jalan = true; lalu = performance.now(); requestAnimationFrame(bingkai); } }

  /* ganti tema: gelap merambat dari timur, kayak senja beneran */
  new MutationObserver(() => {
    const s = temaMalam() ? 1 : 0;
    if (s !== sasaran) { Kota.lengkapi('siang'); Kota.lengkapi('malam'); sasaran = s; kotor = true; bangun(); }
    tulisJeda();
  }).observe(root, { attributes: true, attributeFilter: ['data-theme', 'lang'] });

  const tombol = [];
  function tulisJeda() {
    const en = root.lang === 'en';
    tombol.forEach(b => { b.textContent = jeda ? (en ? 'Play motion' : 'Jalankan gerak') : (en ? 'Pause motion' : 'Jeda gerak'); });
  }
  function pasangJeda(wadah) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'jeda';
    b.addEventListener('click', () => {
      jeda = !jeda; simpanan('nang-gerak', jeda ? 'diam' : 'jalan'); tulisJeda(); kotor = true; bangun();
    });
    wadah.append(b); tombol.push(b); tulisJeda();
  }

  document.querySelectorAll('[data-kota]').forEach(w => {
    const d = w.dataset, kanan = 'kotaKanan' in d;
    pasang(w, {
      tetapMalam: 'kotaMalam' in d,
      bidik: v => kamera(d.kota, { skala: (+d.kotaSkala || 1) * Math.max(hp.matches ? .72 : .85, Math.min(1.3, v.w / 1300)), fx: kanan && !hp.matches ? .7 : .5, fy: +d.kotaFy || .48 })(v),
    });
    pasangJeda(w);
  });

  return { pasang, pasangJeda, terbang, kamera, batasi, hp, halus, segarkan() { kotor = true; bangun(); }, get jeda() { return jeda; } };
})();
