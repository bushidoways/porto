/* jejak.js - tepuk tangan (maks. 50 per pembaca, bisa ditahan) dan komentar di bawah tulisan.
   nempel sendiri setelah badan tulisan, jadi halamannya cukup memuat jejak.css dan file ini. */
(() => {
  const badan = document.querySelector('.read-layout');
  if (!badan) return;
  const root = document.documentElement, MAKS = 50, PANJANG = 500;

  const KATA = {
    id: {
      ajak: 'tinggalin jejak dong biar gue semangat nulis',
      tepuk: 'Tepuk tangan buat tulisan ini', kosongTepuk: 'Belum ada yang tepuk. Tahan tombolnya kalau suka banget.',
      saya: n => n >= MAKS ? 'Lima puluh, mentok. Makasih banyak ya!' : `${n} dari kamu. Tahan buat nambah terus.`, ajakTepuk: 'tepuk tangan. Tahan tombolnya kalau suka banget.',
      nama: 'Nama (boleh kosong)', isi: 'Komentar', kirim: 'Kirim komentar', anonim: 'Anonim',
      aturan: 'Gue baca dulu sebelum tampil. Yang disimpan cuma nama, komentar, dan nomor acak browser ini.', perlu: 'Komentarnya masih kosong.',
      makasih: 'Makasih, udah masuk. Tinggal nunggu gue baca.', gagal: 'Belum terkirim. Tulisanmu masih ada di atas, coba kirim lagi.', penuh: 'Antreannya lagi penuh. Tunggu gue baca yang sebelumnya dulu ya.',
      judul: n => n ? `${n} komentar` : 'Komentar', kosong: 'Belum ada komentar. Yang pertama selalu paling gue inget.',
      tunggu: 'Nunggu dibaca Nang', penulis: 'Penulis',
    },
    en: {
      ajak: 'leave a trace, it keeps me writing',
      tepuk: 'Clap for this piece', kosongTepuk: 'No claps yet. Hold the button if you really liked it.',
      saya: n => n >= MAKS ? 'Fifty, that is the limit. Thank you!' : `${n} from you. Hold to keep going.`, ajakTepuk: 'claps. Hold the button if you really liked it.',
      nama: 'Name (optional)', isi: 'Comment', kirim: 'Send comment', anonim: 'Anonymous',
      aturan: 'I read each one before it shows. Only your name, comment, and a random browser number are stored.', perlu: 'The comment is still empty.',
      makasih: 'Thank you, it is in. I just need to read it first.', gagal: 'Not sent. Your text is still above, please try again.', penuh: 'The queue is full. Let me read the earlier ones first.',
      judul: n => n ? `${n} comment${n > 1 ? 's' : ''}` : 'Comments', kosong: 'No comments yet. I always remember the first one.',
      tunggu: 'Waiting for Nang to read', penulis: 'Author',
    },
  };
  const kata = () => KATA[root.lang === 'en' ? 'en' : 'id'];

  /* nomor acak, cuma buat ngitung batas 50 dan nampilin komentar sendiri yang masih antre */
  let pembaca;
  try { pembaca = localStorage.getItem('nang-pembaca'); if (!pembaca) localStorage.setItem('nang-pembaca', pembaca = crypto.randomUUID()); }
  catch (e) { pembaca = pembaca || crypto.randomUUID(); }
  const alamat = '/api/jejak/' + location.pathname.split('/').pop().replace(/\.html$/, '');
  async function minta(isi) {
    const r = await fetch(alamat, { method: isi ? 'POST' : 'GET', keepalive: !!isi, headers: { 'x-pembaca': pembaca, 'content-type': 'application/json' }, body: isi && JSON.stringify(isi) });
    if (!r.ok) throw Object.assign(new Error('jejak ' + r.status), { status: r.status });
    return r.json();
  }
  let data = { tepuk: 0, saya: 0, komentar: [] };

  const tangan = 'M5 14V6.5a1.6 1.6 0 0 1 3.2 0V4a1.6 1.6 0 0 1 3.2 0v1a1.6 1.6 0 0 1 3.2 0v2.5a1.6 1.6 0 0 1 3.2 0V16c0 4-2.6 7-6.4 7-3 0-4.6-1.6-6-4l-3-5.2c-.9-1.6 1.2-2.9 2.3-1.4z';
  const satu = `<path class="tangan" d="${tangan}"/><path d="M8.2 6.5V12M11.4 5v7M14.6 7.5V12"/>`;
  const tapak = '<svg viewBox="0 0 24 24"><path d="M12 11.5c3 0 5.8 3 5.8 5.8 0 2-1.5 3-3.1 3-1.1 0-1.7-.5-2.7-.5s-1.6.5-2.7.5c-1.6 0-3.1-1-3.1-3 0-2.8 2.8-5.8 5.8-5.8z"/><ellipse cx="4.2" cy="11" rx="1.9" ry="2.5"/><ellipse cx="9" cy="5.5" rx="1.9" ry="2.7"/><ellipse cx="15" cy="5.5" rx="1.9" ry="2.7"/><ellipse cx="19.8" cy="11" rx="1.9" ry="2.5"/></svg>';

  const kotak = document.createElement('section');
  kotak.className = 'jejak'; kotak.id = 'jejak'; kotak.setAttribute('aria-labelledby', 'jjAjak');
  kotak.innerHTML = `<div class="jj-isi">
    <h2 id="jjAjak" data-k="ajak"></h2>
    <div class="jj-tepuk">
      <button type="button" class="jj-tombol"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="percik" stroke-width="1.6"><path d="M14 11l-4-3.5M20.5 6.5l-1.5-4.5M10.5 17.5l-5-1"/></g>
        <g class="kanan"><g transform="translate(45 12) rotate(24) scale(-1.4 1.4)">${satu}</g></g>
        <g class="kiri"><g transform="translate(2 20) rotate(-24) scale(1.4)">${satu}</g></g></svg><span class="jj-plus" aria-hidden="true"></span></button>
      <span class="jj-total"></span><span class="jj-saya" role="status"></span>
      <div class="jj-tapak" aria-hidden="true">${tapak.repeat(10)}</div>
    </div>
    <div class="jj-obrolan">
      <form class="jj-form" novalidate>
        <label><span data-k="nama"></span><input name="nama" maxlength="40" autocomplete="nickname"></label>
        <label><span data-k="isi"></span><textarea name="isi" maxlength="${PANJANG}" required aria-describedby="jjKabar"></textarea></label>
        <input class="jj-jebak" name="situs" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="jj-kaki"><button class="jj-kirim" data-k="kirim"></button><span class="jj-hitung"></span></div>
        <p class="jj-kabar" id="jjKabar" role="status"></p>
      </form>
      <h3></h3><p class="jj-kosong" data-k="kosong"></p><ul class="jj-daftar"></ul>
    </div></div>`;
  /* baru muncul kalau servernya jawab, jadi pembaca gak ketemu tombol mati */
  kotak.hidden = true;
  badan.after(kotak);
  const $ = s => kotak.querySelector(s);
  const tombol = $('.jj-tombol'), plus = $('.jj-plus'), form = $('.jj-form'), isi = form.elements.isi;

  /* ───────── tepuk ───────── */
  function tulisTepuk() {
    const k = kata();
    $('.jj-total').textContent = data.tepuk.toLocaleString(root.lang === 'en' ? 'en' : 'id');
    $('.jj-total').hidden = !data.tepuk;
    tombol.setAttribute('aria-label', k.tepuk);
    tombol.classList.toggle('sudah', data.saya > 0);
    kotak.querySelectorAll('.jj-tapak svg').forEach((s, i) => s.classList.toggle('nyala', data.saya >= (i + 1) * 5));
  }
  const tulisSaya = () => { const k = kata(); $('.jj-saya').textContent = data.saya ? k.saya(data.saya) : data.tepuk ? k.ajakTepuk : k.kosongTepuk; };
  let sembunyi, tahan, ulang, ditahan = false, belum = 0;
  /* tepukan dikumpulin dulu, dikirim sekali pas tangannya berhenti. gagal = ikut kiriman berikutnya */
  async function kirimTepuk() {
    const n = belum; if (!n) return;
    belum = 0;
    try { const r = await minta({ tepuk: n }); data.saya = r.saya + belum; data.tepuk = r.tepuk + belum; tulisTepuk(); tulisSaya(); }
    catch (e) { belum += n; }
  }
  addEventListener('pagehide', kirimTepuk);
  function tepuk() {
    if (data.saya < MAKS) { data.saya++; data.tepuk++; belum++; } else clearInterval(ulang);
    plus.textContent = '+' + data.saya; plus.classList.add('muncul');
    tombol.classList.remove('plok'); void tombol.offsetWidth; tombol.classList.add('plok');
    tulisTepuk();
    /* kalimatnya nunggu tangannya berhenti, biar pembaca layar gak dibacain tiap tepukan */
    clearTimeout(sembunyi); sembunyi = setTimeout(() => { plus.classList.remove('muncul'); tulisSaya(); kirimTepuk(); }, 700);
  }
  const lepas = () => { clearTimeout(tahan); clearInterval(ulang); };
  tombol.addEventListener('pointerdown', e => {
    if (e.button) return;
    lepas(); ditahan = false;
    tahan = setTimeout(() => { ditahan = true; tepuk(); ulang = setInterval(tepuk, 130); }, 350);
  });
  tombol.addEventListener('pointerup', lepas);
  for (const n of ['pointerleave', 'pointercancel']) tombol.addEventListener(n, () => { lepas(); ditahan = false; });
  tombol.addEventListener('contextmenu', e => e.preventDefault());
  tombol.addEventListener('click', () => { if (ditahan) ditahan = false; else tepuk(); });

  /* ───────── komentar ───────── */
  const el = (tag, teks, kelas) => { const e = document.createElement(tag); if (teks) e.textContent = teks; if (kelas) e.className = kelas; return e; };
  const tanggal = w => new Date(w).toLocaleDateString(root.lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  /* isi komentar selalu lewat textContent, jadi HTML dari pembaca gak pernah jalan */
  function satuKomentar(c) {
    const k = kata(), li = el('li'), siapa = el('div', '', 'jj-siapa');
    siapa.append(el('b', c.nama || k.anonim), el('span', tanggal(c.waktu)));
    if (c.tunggu) siapa.append(el('em', k.tunggu));
    li.append(siapa, el('p', c.isi));
    if (c.balas) { const b = el('div', '', 'jj-balas'), s = el('div', '', 'jj-siapa'); s.append(el('b', 'Nang'), el('em', k.penulis)); b.append(s, el('p', c.balas)); li.append(b); }
    return li;
  }
  function tulisDaftar() {
    const n = data.komentar.length;
    $('h3').textContent = kata().judul(n);
    $('.jj-kosong').hidden = n > 0; $('.jj-daftar').hidden = !n;
    $('.jj-daftar').replaceChildren(...data.komentar.map(satuKomentar));
  }
  function kabari(kunciKata, salah = false) {
    const p = $('.jj-kabar'); p.dataset.k = kunciKata; p.textContent = kata()[kunciKata]; p.classList.toggle('salah', salah);
    isi.setAttribute('aria-invalid', kunciKata === 'perlu');
  }
  const hitung = () => { $('.jj-hitung').textContent = `${isi.value.length}/${PANJANG}`; };
  isi.addEventListener('input', () => { hitung(); if ($('.jj-kabar').dataset.k !== 'aturan') kabari('aturan'); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const teks = isi.value.trim();
    if (!teks) { kabari('perlu', true); isi.focus(); return; }
    const nama = form.elements.nama.value.trim(), kirim = $('.jj-kirim');
    if (kirim.disabled) return;
    kirim.disabled = true;
    try {
      await minta({ nama, isi: teks, situs: form.elements.situs.value });
      data.komentar.unshift({ nama, isi: teks, waktu: Date.now(), tunggu: 1 });
      isi.value = ''; hitung(); tulisDaftar(); kabari('makasih');
    } catch (e) { kabari(e.status === 429 ? 'penuh' : 'gagal', true); }
    kirim.disabled = false;
  });

  function tulis() {
    kotak.querySelectorAll('[data-k]').forEach(e => { e.textContent = kata()[e.dataset.k]; });
    tulisTepuk(); tulisSaya(); tulisDaftar(); hitung();
  }
  minta().then(d => {
    data = d; kabari('aturan'); tulis(); kotak.hidden = false;
    new MutationObserver(tulis).observe(root, { attributes: true, attributeFilter: ['lang'] });
  }).catch(e => console.warn('jejak belum aktif:', e.message));
})();
