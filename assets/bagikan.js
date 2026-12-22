/* bagikan.js - panel "Bagikan" di semua halaman jurnal.
   Kartunya digambar di canvas 1080x1920 (ukuran Stories): kota tempat ceritanya di atas,
   kartu judul di bawah. Judul, pembuka, waktu baca, dan tanggal diambil dari halamannya,
   jadi tulisan baru otomatis dapet kartu asal punya data-kota dan #shareBtn.

   Web gak bisa membuka editor Stories langsung (itu cuma buat aplikasi), jadi tombol
   Instagram mengirim file gambarnya lewat menu bagikan HP. */
(() => {
  const tombol = document.querySelector('#shareBtn');
  if (!tombol) return;
  const root = document.documentElement, $ = s => document.querySelector(s);
  const L = 1080, T = 1920;

  const KATA = {
    id: {
      judul: 'Bagikan', tutup: 'Tutup', gagal: 'Gambarnya gagal dibuat. Link-nya tetap bisa dibagikan.',
      alt: j => `Kartu bergambar untuk tulisan "${j}"`,
      wa: 'WhatsApp', ig: 'Instagram Stories', gambar: 'Kirim gambar', simpan: 'Simpan gambar', salin: 'Salin link', lain: 'Lainnya',
      igHp: 'Pilih Instagram, lalu Stories. Link sudah disalin, tempel lewat stiker Tautan.',
      igSimpan: 'Gambar disimpan dan link disalin. Unggah ke Stories dari HP, lalu tempel link di stiker Tautan.',
      disalin: 'Link disalin.', gagalSalin: 'Browser menolak menyalin. Salin link dari bilah alamat, ya.', disimpan: 'Gambar disimpan.',
    },
    en: {
      judul: 'Share', tutup: 'Close', gagal: 'The image could not be made. You can still share the link.',
      alt: j => `Picture card for "${j}"`,
      wa: 'WhatsApp', ig: 'Instagram Stories', gambar: 'Send image', simpan: 'Save image', salin: 'Copy link', lain: 'More',
      igHp: 'Pick Instagram, then Stories. The link is copied, paste it with the Link sticker.',
      igSimpan: 'Image saved and link copied. Upload it to Stories from your phone, then paste the link in the Link sticker.',
      disalin: 'Link copied.', gagalSalin: 'The browser blocked copying. Please copy the link from the address bar.', disimpan: 'Image saved.',
    },
  };
  const bahasa = () => root.lang === 'en' ? 'en' : 'id';
  const kata = () => KATA[bahasa()];
  const rapi = s => s.replace(/\s+/g, ' ').trim();
  const kalimat = s => { s = rapi(s).toLowerCase(); return s.charAt(0).toUpperCase() + s.slice(1); };

  function tulisan() {
    const j = $('#artTitle').dataset;
    return {
      judul: (bahasa() === 'en' && j.titleEn) || j.titleId,
      pembuka: rapi($('.art-lead')?.textContent || ''),
      baca: kalimat(($('#readTime')?.textContent || '').replace('±', '')),
      tanggal: kalimat($('.meta-date')?.textContent || ''),
      link: location.origin + location.pathname,
    };
  }

  /* ───────── kartu ───────── */
  const JUDUL = 'Newsreader, Georgia, serif', UI = '"Plus Jakarta Sans", system-ui, sans-serif';
  const RUPA = {
    sore: { kertas: '#f9f7ee', tinta: '#23281f', tinta2: '#575c4f' },
    malem: { kertas: '#19262a', tinta: '#dfe8e2', tinta2: '#a0b1ac' },
  };

  function gambarKota(g, tema, atasKartu) {
    const wadah = $('[data-kota]'), t = wadah && Kota.tempat[wadah.dataset.kota];
    if (!t) return;
    const n = tema === 'malem' ? 'malam' : 'siang', d = Math.min(devicePixelRatio || 1, 2), w = L / d, h = T / d;
    const cv = document.createElement('canvas');
    /* kota.js ngukur kanvas dari layar, padahal yang ini gak pernah ditempel ke halaman */
    cv.getBoundingClientRect = () => ({ width: w, height: h });
    const v = Kota.pandang(cv);
    v.ukur();
    /* titik tempat ada di pucuk bangunannya, jadi sisain ruang buat badannya di atas kartu */
    Kota.lengkapi(n);
    v.kam = Panggung.batasi({ x: t.x, y: t.y, k: t.k * 1.5 / d, fx: .5, fy: Math.max(110, atasKartu - 420) / T }, w, h);
    v.malam = tema === 'malem' ? 1 : 0;
    v.lukis(20, true);
    g.drawImage(cv, 0, 0, L, T);
  }

  /* baris sesedikit mungkin, dengan panjang serata mungkin: dari semua cara memotong,
     ambil yang jumlah kuadrat sisa ruangnya paling kecil */
  function rata(g, teks, lebar) {
    const k = teks.split(' '), n = k.length, terbaik = [{ baris: 0, sisa: 0 }];
    for (let j = 1; j <= n; j++) {
      for (let i = j - 1; i >= 0; i--) {
        const w = g.measureText(k.slice(i, j).join(' ')).width;
        if (w > lebar && i < j - 1) break;
        const a = terbaik[i], c = { baris: a.baris + 1, sisa: a.sisa + (lebar - w) ** 2, dari: i }, b = terbaik[j];
        if (!b || c.baris < b.baris || c.baris === b.baris && c.sisa < b.sisa) terbaik[j] = c;
      }
    }
    const hasil = [];
    for (let j = n; j > 0; j = terbaik[j].dari) hasil.unshift(k.slice(terbaik[j].dari, j).join(' '));
    return hasil;
  }

  async function gambarKartu(isi, tema) {
    const semua = Object.values(isi).join('') + 'AnangJurnal';
    await Promise.all([`380 90px ${JUDUL}`, `480 60px ${JUDUL}`, `500 32px ${UI}`].map(f => document.fonts.load(f, semua))).catch(() => {});
    const cv = document.createElement('canvas');
    cv.width = L; cv.height = T;
    const g = cv.getContext('2d'), r = RUPA[tema];

    const x = 84, lebar = L - x * 2, kolom = 124, pad = 52, kepala = 104, kaki = 132, bawah = T - 300;
    const ruang = lebar - kolom - pad * 2;
    /* judul panjang mengecil sampai muat 4 baris, kalau tetap gak muat baru 5 */
    let uk = 100, judul;
    do { uk -= 4; g.font = `380 ${uk}px ${JUDUL}`; judul = rata(g, isi.judul, ruang); }
    while (uk > 56 && (judul.length > (uk > 72 ? 4 : 5) || judul.some(b => g.measureText(b).width > ruang)));
    g.font = `400 40px ${JUDUL}`;
    const pembuka = rata(g, isi.pembuka, ruang);
    const tj = uk * 1.06, tp = 54, tinggiIsi = judul.length * tj + 34 + pembuka.length * tp;
    const badan = Math.max(480, tinggiIsi + 128), y = bawah - kaki - badan - kepala, y1 = y + kepala, y2 = y1 + badan, xk = x + lebar - kolom;

    gambarKota(g, tema, y);
    g.fillStyle = r.kertas; g.fillRect(x, y, lebar, bawah - y);
    g.strokeStyle = r.tinta; g.lineWidth = 3.5;
    g.strokeRect(x, y, lebar, bawah - y);
    g.beginPath();
    g.moveTo(x, y1); g.lineTo(x + lebar, y1);
    g.moveTo(x, y2); g.lineTo(x + lebar, y2);
    g.moveTo(xk, y1); g.lineTo(xk, y2);
    g.stroke();

    g.textBaseline = 'middle'; g.fillStyle = r.tinta; g.font = `500 32px ${UI}`;
    g.fillText(isi.baca, x + pad, y + kepala / 2 + 2);
    g.save();
    g.translate(xk + kolom / 2, (y1 + y2) / 2); g.rotate(Math.PI / 2); g.textAlign = 'center';
    g.fillText('ananglesmana.my.id', 0, 2);
    g.restore();
    g.textAlign = 'right';
    g.fillText(['Jurnal', 'Journal'][+(bahasa() === 'en')] + (isi.tanggal ? ', ' + isi.tanggal : ''), x + lebar - pad, y2 + kaki / 2 + 4);
    g.textAlign = 'left'; g.font = `480 60px ${JUDUL}`;
    g.fillText('Anang', x + pad, y2 + kaki / 2 + 4);

    g.textBaseline = 'alphabetic';
    let yy = y1 + (badan - tinggiIsi) / 2 + uk * .82;
    g.font = `380 ${uk}px ${JUDUL}`;
    for (const b of judul) { g.fillText(b, x + pad, yy); yy += tj; }
    yy += 34 - uk * .82 + 38;
    g.font = `400 40px ${JUDUL}`; g.fillStyle = r.tinta2;
    for (const b of pembuka) { g.fillText(b, x + pad, yy); yy += tp; }

    const blob = await new Promise(ok => cv.toBlob(ok, 'image/png'));
    if (!blob) throw new Error('kanvas kosong');
    const nama = location.pathname.split('/').pop().replace(/\.html$/, '') || 'jurnal';
    return new File([blob], `anang-${nama}.png`, { type: 'image/png' });
  }

  /* ───────── panel ───────── */
  const garis = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IKON = {
    wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
    ig: garis('<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.3" cy="6.7" r=".7" fill="currentColor"/>'),
    gambar: garis('<rect x="2.5" y="4" width="19" height="16"/><circle cx="16" cy="9" r="1.8"/><path d="m3 17 6-6 8.5 8.5"/>'),
    simpan: garis('<path d="M12 3v12m-5-5 5 5 5-5M4 20.5h16"/>'),
    salin: garis('<path d="M10 13.5a4.6 4.6 0 0 0 6.9.5l3-3a4.6 4.6 0 0 0-6.5-6.5l-1.6 1.6"/><path d="M14 10.5a4.6 4.6 0 0 0-6.9-.5l-3 3a4.6 4.6 0 0 0 6.5 6.5l1.6-1.6"/>'),
    lain: garis('<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8 15.6 6.2M8.2 13.2l7.4 4.6"/>'),
    tutup: garis('<path d="m5 5 14 14M19 5 5 19"/>'),
  };

  let panel, isi, file = null, url = null, kunci = '';
  const bisaKirim = () => !!(file && navigator.canShare && navigator.canShare({ files: [file] }));
  const el = s => panel.querySelector(s);
  const kabari = s => { el('.bg-kabar').textContent = s; };

  function bikinPanel() {
    panel = document.createElement('dialog');
    panel.className = 'bagikan';
    panel.setAttribute('aria-labelledby', 'bagikanJudul');
    const aksi = a => a === 'wa'
      ? `<a data-aksi="wa" target="_blank" rel="noopener">${IKON.wa}<span></span></a>`
      : `<button type="button" data-aksi="${a}">${IKON[a]}<span></span></button>`;
    panel.innerHTML = `<div class="bg-isi">
      <header><h2 id="bagikanJudul"></h2><button type="button" class="bg-tutup">${IKON.tutup}</button></header>
      <div class="bg-kartu"><img hidden></div>
      <div class="bg-bawah"><p class="bg-kabar" role="status"></p>
      <div class="bg-aksi">${['wa', 'ig', 'gambar', 'simpan', 'salin', 'lain'].map(aksi).join('')}</div></div></div>`;
    document.body.append(panel);
    el('.bg-tutup').addEventListener('click', () => panel.close());
    panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });
    panel.addEventListener('close', () => root.classList.remove('bagikan-buka'));
    panel.querySelectorAll('button[data-aksi]').forEach(b => b.addEventListener('click', () => AKSI[b.dataset.aksi]()));
  }

  function segarkanTombol() {
    ['ig', 'gambar', 'simpan'].forEach(a => { el(`[data-aksi="${a}"]`).disabled = !file; });
    el('[data-aksi="gambar"]').hidden = !!file && !bisaKirim();
    el('[data-aksi="lain"]').hidden = !navigator.share;
    el('.bg-aksi').dataset.jumlah = panel.querySelectorAll('[data-aksi]:not([hidden])').length;
  }

  async function siapkanGambar() {
    const tema = root.dataset.theme === 'malem' ? 'malem' : 'sore', k = tema + bahasa(), gbr = el('img');
    if (k === kunci && file) return;
    kunci = k; file = null; gbr.hidden = true; segarkanTombol();
    /* panelnya tampil dulu, baru menggambar */
    await new Promise(ok => setTimeout(ok, 60));
    let baru = null;
    try { baru = await gambarKartu(isi, tema); } catch (e) { console.warn('kartu bagikan:', e); }
    if (kunci !== k) return;
    if (!baru) { kunci = ''; kabari(kata().gagal); return; }
    file = baru;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(file);
    gbr.src = url; gbr.alt = kata().alt(isi.judul); gbr.hidden = false;
    segarkanTombol();
  }

  function buka() {
    if (!panel) bikinPanel();
    isi = tulisan();
    const k = kata();
    el('h2').textContent = k.judul;
    el('.bg-tutup').setAttribute('aria-label', k.tutup);
    panel.querySelectorAll('[data-aksi]').forEach(b => { b.lastElementChild.textContent = k[b.dataset.aksi]; });
    el('[data-aksi="wa"]').href = 'https://wa.me/?text=' + encodeURIComponent(`*${isi.judul}*\n${isi.pembuka}\n\n${isi.link}`);
    kabari('');
    root.classList.add('bagikan-buka');
    panel.showModal();
    segarkanTombol();
    siapkanGambar();
  }

  async function salin() {
    try { await navigator.clipboard.writeText(isi.link); return true; } catch (e) { /* coba cara lama */ }
    const ta = document.createElement('textarea');
    ta.value = isi.link; ta.style.cssText = 'position:fixed;opacity:0';
    panel.append(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { /* ya sudah */ }
    ta.remove();
    return ok;
  }
  function unduh() {
    const a = document.createElement('a');
    a.href = url; a.download = file.name;
    panel.append(a); a.click(); a.remove();
  }
  /* pembaca nutup menu bagikan = bukan error */
  const kirim = data => navigator.share(data).catch(() => {});

  const AKSI = {
    ig() {
      salin();
      /* cuma file, tanpa teks: kalau dicampur, sebagian aplikasi malah membuang gambarnya */
      if (bisaKirim()) { kabari(kata().igHp); kirim({ files: [file] }); }
      else { unduh(); kabari(kata().igSimpan); }
    },
    gambar() { kirim({ files: [file] }); },
    simpan() { unduh(); kabari(kata().disimpan); },
    async salin() { kabari(await salin() ? kata().disalin : kata().gagalSalin); },
    lain() { kirim({ title: isi.judul, url: isi.link }); },
  };

  tombol.setAttribute('aria-haspopup', 'dialog');
  tombol.addEventListener('click', buka);

  /* tombol kedua di dekat judul, biar gak harus baca sampai habis dulu */
  const meta = $('.meta-row');
  if (meta) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'bagikan-atas'; b.setAttribute('aria-haspopup', 'dialog');
    const tulis = () => { b.innerHTML = `${IKON.lain}<span>${kata().judul}</span>`; };
    tulis();
    new MutationObserver(tulis).observe(root, { attributes: true, attributeFilter: ['lang'] });
    b.addEventListener('click', buka);
    meta.append(b);
  }
})();
