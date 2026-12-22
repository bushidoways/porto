/* grafik-gudang.js - GUDANG JADI DASHBOARD
   pas lewat "Dari gudang ke dashboard", gudangnya bongkar. isinya terbang jadi kardus,
   lalu numpuk jadi grafik penjualan 2024. satu kardus = Rp1 juta. */
const grafikGudang = ({ tur, layarKota, bidikTur, henti }) => {
  const { P } = Kota, lerp = (a, b, t) => a + (b - a) * t, jepit = t => Math.max(0, Math.min(1, t));
  /* juta rupiah: website, event, toko, e-commerce, total. sumbernya studi-kasus/sales-2024 (data simulasi) */
  const DATA = [
    ['Jan', 13.9, 12.4, 8.2, 1.7, 36.2], ['Feb', 9.7, 24, 4.6, .4, 38.7], ['Mar', 15.5, 8.2, 5.9, 1.7, 31.2], ['Apr', 8.1, 6.8, 1.9, .8, 17.6],
    ['Mei', 8.8, 0, 3.4, 2, 14.2], ['Jun', 26.3, 0, 4.1, 1.9, 32.2], ['Jul', 23.9, 9.7, 4.8, 1.2, 39.6], ['Agu', 23.9, 6.5, 5.3, 1.1, 36.8],
    ['Sep', 23.4, 5.5, 7.7, .5, 37.1], ['Okt', 19, 2.6, 2.6, 0, 24.2], ['Nov', 20.4, 4.9, 0, 0, 25.3], ['Des', 22.6, 11.2, 0, 0, 33.8],
  ];
  const EN = { Mei: 'May', Agu: 'Aug', Okt: 'Oct', Des: 'Dec' };
  /* warna malam kotanya terlalu redup buat dibaca sebagai grafik, jadi dinaikin */
  const CAT = { siang: ['genteng', 'tangki', 'air', 'terang'].map(c => Kota.WARNA.siang[c]), malam: ['#c9643f', '#dba544', '#5b98a5', '#dfe8e2'] };
  const X0 = 1.8, BARIS = 7.7, LEBAR = .74, TINGGI = 5;
  const acak = i => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };

  const kardus = [];
  DATA.forEach(([, ...a], c) => {
    const total = Math.round(a[4]);
    for (let l = 0; l < total; l++) {
      let jumlah = 0, warna = 0;
      while (warna < 3 && l + .5 > (jumlah += a[warna])) warna++;
      const i = kardus.length;
      kardus.push({ c, l, warna, mulai: .1 + l * .0125 + c * .017 + acak(i) * .008, dari: [5.4 + acak(i + 9) * 4, 8.6 + acak(i + 5) * .5], lambung: 90 + acak(i + 3) * 110 });
    }
  });
  const LAMA = .2;

  /* daerah yang dikosongin buat grafik. makin jauh dari gudang makin telat rebah */
  const daerah = b => b.x > .95 && b.x < 15.2 && b.y > 4 && b.y < 12.9;
  let e = 0, kini = 'semua';
  const lentur = b => daerah(b) ? 1 - Panggung.halus(jepit((e - Math.hypot(b.x - 7.5, b.y - 7.5) * .012) / .34)) : 1;

  const bidikGrafik = v => {
    const hp = Panggung.hp.matches;
    return Panggung.batasi({ x: 1392, y: 1105, k: Math.min(v.w * (hp ? .94 : .52) / 600, v.h * (hp ? .88 : .8) / 500), fx: hp ? .5 : .72, fy: hp ? .49 : .55 }, v.w, v.h);
  };
  const campur = v => {
    const a = bidikTur('gudang')(v), b = bidikGrafik(v), t = Panggung.halus(jepit(e / .55)), c = {};
    for (const n in b) c[n] = lerp(a[n], b[n], t);
    return Panggung.batasi(c, v.w, v.h);
  };

  function posisi() {
    const acuan = innerHeight * (Panggung.hp.matches ? .62 : .5);
    const [g, k] = [henti[2], henti[3]].map(el => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - acuan; });
    return jepit(-g / ((k - g) * .86));
  }

  const gaya = document.createElement('style');
  gaya.textContent = `.kunci-grafik{position:absolute;z-index:3;right:var(--tepi);top:78px;max-width:330px;padding:12px 14px;background:var(--kertas);border:1.25px solid var(--tinta);
    font:500 .875rem/1.45 var(--ui);color:var(--tinta);opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;pointer-events:none}
    .kunci-grafik.on{opacity:1;visibility:visible;transition-delay:0s}
    .kunci-grafik strong{display:block;font:450 1.35rem/1.15 var(--judul);margin-bottom:4px}
    .kunci-grafik ul{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:8px}
    .kunci-grafik li{display:flex;align-items:center;gap:6px}
    .kunci-grafik i{width:11px;height:11px;border:1px solid var(--tinta)}
    @media(max-width:820px){.kunci-grafik{right:12px;top:10px;padding:7px 10px;font-size:.75rem;max-width:62%}.kunci-grafik strong{font-size:1.05rem}.kunci-grafik p{display:none}.kunci-grafik ul{gap:0 10px;margin-top:2px}
      .ada-grafik .jeda{right:auto;left:12px}}`;
  document.head.append(gaya);
  const kunci = document.createElement('div');
  kunci.className = 'kunci-grafik'; layarKota.append(kunci);
  let tulisan = '';
  function tulis(n) {
    const en = document.documentElement.lang === 'en', tanda = en + n;
    kunci.classList.toggle('on', e > .5); layarKota.classList.toggle('ada-grafik', e > .5);
    if (tanda === tulisan) return;
    tulisan = tanda;
    const nama = en ? ['Website', 'Event', 'Store', 'E-commerce'] : ['Website', 'Event', 'Toko', 'E-commerce'];
    kunci.innerHTML = `<strong>${en ? 'One box = Rp1 million' : 'Satu kardus = Rp1 juta'}</strong><p>${en ? 'Monthly net sales, 2024. Simulated data from the case study below.' : 'Penjualan bersih per bulan, 2024. Data simulasi dari studi kasus di bawah.'}</p>`
      + `<ul>${nama.map((x, i) => `<li><i style="background:${CAT[n][i]}"></i>${x}</li>`).join('')}</ul>`;
  }

  tur.tiap = (v, dt) => {
    Kota.siapkanPotongan(v.malam > .5 ? 'malam' : 'siang');
    const mau = Panggung.jeda ? Math.round(posisi()) : posisi(), dulu = e;
    e = Panggung.jeda || Math.abs(mau - e) < .001 ? mau : e + (mau - e) * (1 - Math.exp(-dt * 5));
    v.lentur = e > 0 ? lentur : null;
    v.kunciLentur = e === 1 ? 'grafik' : null;
    v.tanpaForklift = e > .02;
    tulis(v.malam > .5 ? 'malam' : 'siang');
    let geser = false;
    if (!v.arah && (kini === 'gudang' || kini === 'kos')) {
      const c = campur(v), f = Panggung.jeda ? 1 : 1 - Math.exp(-dt * 7);
      for (const n in c) { const s = c[n] - v.kam[n]; if (Math.abs(s) > (n === 'x' || n === 'y' ? .05 : .0005)) { v.kam[n] += s * f; geser = true; } else v.kam[n] = c[n]; }
    }
    return geser ? 'kamera' : e !== dulu;
  };
  addEventListener('scroll', () => { if (Panggung.jeda) Panggung.segarkan(); }, { passive: true });

  function kotak(g, w, x, y, z, f, l = LEBAR, h = TINGGI, tutup = true) {
    const A = P(x, y + l, z), B = P(x + l, y + l, z), C = P(x + l, y, z), D = P(x, y, z);
    const sisi = (a, b, c, d, isi) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.lineTo(d[0], d[1]); g.closePath(); for (const i of isi) { g.fillStyle = i; g.fill(); } g.stroke(); };
    const u = p => [p[0], p[1] - h];
    sisi(A, B, u(B), u(A), [f]); sisi(B, C, u(C), u(B), [f, '#0000003a']); if (tutup) sisi(u(A), u(B), u(C), u(D), [f, '#ffffff38']);
  }

  function grafik(g, k, n) {
    const w = Kota.WARNA[n], en = document.documentElement.lang === 'en';
    g.lineCap = g.lineJoin = 'round';
    /* lantai grafik */
    g.globalAlpha = jepit((e - .12) / .2);
    const x1 = X0 + 12, lantai = [P(X0 - .4, BARIS - .5), P(x1 + .2, BARIS - .5), P(x1 + .2, BARIS + 2.1), P(X0 - .4, BARIS + 2.1)];
    g.beginPath(); lantai.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = w.kertas; g.fill(); g.lineWidth = 1.2; g.strokeStyle = w.tinta; g.stroke();
    g.beginPath(); for (let c = 1; c < 12; c++) { g.moveTo(...P(X0 + c - .13, BARIS - .5)); g.lineTo(...P(X0 + c - .13, BARIS + 2.1)); } g.lineWidth = .6; g.strokeStyle = w.tipis; g.stroke();
    g.globalAlpha = 1;

    /* yang sudah mendarat dulu, baru yang masih terbang */
    g.lineWidth = .7; g.strokeStyle = n === 'malam' ? '#0c1417' : w.tinta;
    const terbang = [];
    kardus.forEach((b, i) => {
      const t = (e - b.mulai) / LAMA;
      if (t <= 0) return;
      const atas = kardus[i + 1], ketumpuk = atas && atas.c === b.c && e >= atas.mulai + LAMA;
      if (t >= 1) kotak(g, w, X0 + b.c, BARIS, b.l * TINGGI, CAT[n][b.warna], LEBAR, TINGGI, !ketumpuk); else terbang.push([b, Panggung.halus(t)]);
    });
    /* pas terbang bentuknya kardus, pas mendarat gepeng jadi satu lapis grafik */
    for (const [b, t] of terbang) {
      const g4 = t ** 4;
      kotak(g, w, lerp(b.dari[0], X0 + b.c, t), lerp(b.dari[1], BARIS, t), lerp(4, b.l * TINGGI, t) + Math.sin(Math.PI * t) * b.lambung, CAT[n][b.warna], lerp(.36, LEBAR, g4), lerp(15, TINGGI, g4));
    }

    /* nama bulan di lantai, nilainya di puncak tumpukan */
    const a = jepit((e - .8) / .18), huruf = Math.max(12, 12.5 / k.k);
    if (!a) return;
    g.globalAlpha = a; g.textAlign = 'center';
    DATA.forEach(([bulan, , , , , nilai], c) => {
      const p = P(X0 + c + LEBAR / 2, BARIS + 1.55), q = P(X0 + c + LEBAR / 2, BARIS + LEBAR / 2, Math.round(nilai) * TINGGI + 19);
      g.fillStyle = w.tinta; g.font = `600 ${huruf}px "Plus Jakarta Sans",sans-serif`; g.fillText(en ? EN[bulan] || bulan : bulan, p[0], p[1] + 4);
      g.lineWidth = 4 / k.k; g.strokeStyle = w.kertas; g.font = `650 ${huruf}px "Plus Jakarta Sans",sans-serif`;
      const s = nilai.toFixed(1).replace('.', en ? '.' : ','); g.strokeText(s, ...q); g.fillText(s, ...q);
    });
    g.globalAlpha = 1;
  }

  /* kalau grafiknya sudah jadi dan kameranya diam, cukup digambar sekali */
  const simpan = document.createElement('canvas');
  let kunciSimpan = '';
  tur.atas = (g, { k, d, T, n }) => {
    if (e < .02) return;
    if (e < 1) { T(); grafik(g, k, n); return; }
    const c = g.canvas, tanda = [k.x, k.y, k.k, c.width, c.height].map(v => v.toFixed(2)) + n + document.documentElement.lang + document.fonts.status;
    if (tanda !== kunciSimpan) {
      kunciSimpan = tanda; simpan.width = c.width; simpan.height = c.height;
      const q = simpan.getContext('2d'), s = d * k.k;
      q.setTransform(s, 0, 0, s, d * (k.fx * tur.w - k.x * k.k), d * (k.fy * tur.h - k.y * k.k)); grafik(q, k, n);
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(simpan, 0, 0);
  };

  return { henti(id) { kini = id; if (id !== 'kos') return false; tur.bidik = campur; return true; } };
};
