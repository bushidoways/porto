/* UI Lab Sandi. Logika sandinya ada di ciphers.js (window.Sandi). */
(function () {
  'use strict';
  const S = window.Sandi;
  const { AZ } = S;
  const $ = (id) => document.getElementById(id);
  const G = window.Gerak;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- helper peta huruf ---------- */
  const MAX_STRIP = 34;

  function stripRows(rows) {
    let html = '<div class="viz-scroll"><div class="strip">';
    for (const r of rows) {
      if (r.lab) html += `<div class="rowlab">${esc(r.lab)}</div>`;
      html += '<div class="row">';
      for (const c of r.cells) html += `<div class="cell ${c.cls || ''}"${c.data || ''}>${esc(c.t)}</div>`;
      html += '</div>';
    }
    return html + '</div></div>';
  }

  /* Baris bawah Caesar: alfabet dicetak tiga kali supaya pitanya bisa meluncur tanpa ujung. */
  function pitaCaesar(text, targets, labelBottom) {
    const used = lettersIn(text);
    const top = Array.from(AZ, (c) => ({ t: c, cls: used.has(c) ? 'in' : '' }));
    const sel = (salinan) => targets.map((c, i) =>
      salinan === 1
        ? `<div class="cell ${used.has(AZ[i]) ? 'out' : ''}">${c}</div>`
        : `<div class="cell" aria-hidden="true">${c}</div>`).join('');
    return stripRows([{ lab: 'Huruf masuk', cells: top }]).replace(/<\/div><\/div>$/, '') +
      `<div class="rowlab">${esc(labelBottom)}</div>
      <div class="row pita-klip"><div class="pita">${sel(0)}${sel(1)}${sel(2)}</div></div></div></div>` +
      caption('Tarik baris bawah ke kiri atau kanan untuk mengganti geseran.');
  }

  const lettersIn = (text) => new Set(Array.from(text.toUpperCase()).filter(S.isLetter));
  const caption = (t) => `<p class="viz-cap">${esc(t)}</p>`;

  /* Peta dua baris: alfabet masuk di atas, hasil per huruf di bawah. */
  function mapStrip(text, targets, labelTop, labelBottom) {
    const used = lettersIn(text);
    const top = Array.from(AZ, (c) => ({ t: c, cls: used.has(c) ? 'in' : '' }));
    const bottom = targets.map((c, i) => ({ t: c, cls: used.has(AZ[i]) ? 'out' : '' }));
    return stripRows([{ lab: labelTop, cells: top }, { lab: labelBottom, cells: bottom }]);
  }

  /* ---------- data tiap sandi ---------- */
  const CIPHERS = {
    atbash: {
      label: 'Atbash', kind: 'substitusi, alfabet dibalik', era: '±600 SM',
      keyType: 'none',
      note: 'Alfabet dibalik: A dengan Z, B dengan Y, dan seterusnya. Enkripsi dan dekripsi memakai langkah yang sama.',
      limits: 'Tidak ada kunci, jadi siapa pun yang tahu metodenya langsung bisa membaca pesan.',
      story: 'Alfabet dibalik seperti cermin: A menjadi Z, B menjadi Y. Dipakai penulis Ibrani kuno. Karena tanpa kunci, enkripsi dan dekripsinya sama persis.',
      run: (s) => S.atbash(s),
      viz: (s) => mapStrip(s, Array.from(AZ, (_, i) => AZ[25 - i]), 'Huruf masuk', 'Jadi'),
    },
    caesar: {
      label: 'Caesar', kind: 'substitusi, geser tetap', era: '±50 SM',
      keyType: 'num', keyLabel: 'Jumlah geseran (bilangan bulat)', defaultKey: '3',
      note: 'Tiap huruf maju sekian posisi di alfabet. Dekripsi menggeser mundur dengan jumlah yang sama.',
      limits: 'Cuma ada 25 kunci yang berbeda, jadi penyerang tinggal mencoba semuanya satu per satu.',
      story: 'Tiap huruf digeser sekian posisi. Julius Caesar memakai geseran 3 untuk surat militer. Hanya ada 25 kunci yang mungkin, jadi mudah ditebak satu per satu.',
      run: (s, k, d) => S.caesar(s, k, d),
      viz: (s, k, d) => {
        const n = S.mod26(S.toInt(k, 'Jumlah geseran'));
        const eff = d ? S.mod26(-n) : n;
        const targets = Array.from(AZ, (_, i) => AZ[(i + eff) % 26]);
        return pitaCaesar(s, targets, `Jadi (geser ${d ? 'mundur' : 'maju'} ${n})`);
      },
    },
    substitution: {
      label: 'Substitusi', kind: 'substitusi, alfabet acak', era: 'Abad ke-9',
      keyType: 'text', keyLabel: 'Kata kunci', defaultKey: 'RAHASIA',
      note: 'Huruf kata kunci (tanpa huruf kembar) menjadi awal alfabet baru, sisa huruf menyusul berurutan. Tiap huruf punya padanan tetap.',
      limits: 'Kunci acak penuh punya 26! kemungkinan, tapi lab ini membuat alfabet dari kata kunci sehingga ruang kuncinya jauh lebih kecil dan bisa ditebak dengan daftar kata. Versi acak penuh pun jebol oleh analisis frekuensi.',
      story: 'Tiap huruf diganti huruf lain secara tetap. Kunci acak penuh punya 26! (sekitar 4 × 10 pangkat 26) kemungkinan, tapi Al-Kindi menunjukkan pada abad ke-9 bahwa frekuensi huruf membocorkan isinya.',
      run: (s, k, d) => S.substitution(s, k, d),
      viz: (s, k, d) => {
        const cipher = S.substitutionAlphabet(k);
        const targets = Array.from(AZ, (c) => (d ? AZ[cipher.indexOf(c)] : cipher[AZ.indexOf(c)]));
        return (
          mapStrip(s, targets, 'Huruf masuk', 'Jadi') +
          caption(`Alfabet sandi (urutan pengganti A sampai Z): ${cipher}`)
        );
      },
    },
    vigenere: {
      label: 'Vigenère', kind: 'substitusi, geser berganti', era: '1553',
      keyType: 'text', keyLabel: 'Kata kunci (huruf A sampai Z)', defaultKey: 'LEMON',
      note: 'Kata kunci diulang sepanjang pesan. Tiap huruf kunci menentukan seberapa jauh huruf pesan bergeser (A = 0, B = 1, dan seterusnya).',
      limits: 'Huruf yang sama bisa menjadi huruf berbeda, jadi hitungan frekuensi huruf biasa tidak berguna. Tapi kunci yang pendek akan berulang, dan pola ulangan itulah yang dipakai Kasiski untuk membongkarnya.',
      story: 'Geseran berganti-ganti mengikuti kata kunci. Pertama dijelaskan Giovan Battista Bellaso pada 1553, belakangan salah dinamai Vigenère. Dijuluki "le chiffre indéchiffrable" sampai Babbage dan Kasiski membongkarnya pada abad ke-19.',
      run: (s, k, d) => S.vigenere(s, k, d),
      viz: (s, k, d) => {
        const key = S.cleanKey(k);
        const chars = Array.from(s);
        const shown = chars.slice(0, MAX_STRIP);
        let ki = 0;
        const r1 = [], r2 = [], r3 = [];
        for (const ch of shown) {
          if (S.isLetter(ch)) {
            const kc = key[ki % key.length];
            r1.push({ t: ch.toUpperCase(), cls: 'in' });
            r2.push({ t: kc, cls: '', data: ` data-ki="${ki}"` });
            r3.push({ t: (d ? '-' : '+') + (kc.charCodeAt(0) - 65), cls: 'out' });
            ki++;
          } else {
            r1.push({ t: ch === ' ' ? '␣' : ch, cls: 'dim' });
            r2.push({ t: '·', cls: 'dim' });
            r3.push({ t: '·', cls: 'dim' });
          }
        }
        const cut = chars.length > MAX_STRIP ? caption(`Menampilkan ${MAX_STRIP} karakter pertama dari ${chars.length}.`) : '';
        return stripRows([
          { lab: d ? 'Teks tersandi' : 'Pesan', cells: r1 },
          { lab: 'Huruf kunci (diulang)', cells: r2 },
          { lab: d ? 'Geser mundur' : 'Geser maju', cells: r3 },
        ]).replace('class="strip"', `class="strip" data-kunci="${key.length}"`) + cut;
      },
    },
    rail: {
      label: 'Rail Fence', kind: 'transposisi', era: '1860-an',
      keyType: 'num', keyLabel: 'Jumlah rel (2 sampai 10)', defaultKey: '3', min: S.RAIL_MIN, max: S.RAIL_MAX,
      note: 'Pesan ditulis zig-zag turun-naik di sejumlah rel, lalu dibaca baris demi baris dari rel paling atas. Hurufnya tetap, urutannya yang berubah. Spasi ikut dihitung.',
      limits: 'Jumlah rel cuma 2 sampai 10, jadi semua kemungkinan bisa dicoba. Distribusi huruf juga tidak berubah, sehingga analis langsung tahu ini sandi transposisi.',
      story: 'Huruf tidak diganti, hanya diacak urutannya dengan menulis zig-zag di beberapa "rel". Dipakai pada Perang Saudara Amerika.',
      run: (s, k, d) => (d ? S.railDecrypt(s, k) : S.railEncrypt(s, k)),
      viz: (s, k, d) => {
        const rails = S.parseRails(k);
        const plain = d ? S.railDecrypt(s, k) : s;
        const all = Array.from(plain);
        const chars = all.slice(0, 40);
        const pattern = S.railPattern(chars.length, rails);
        const rows = [];
        for (let r = 0; r < rails; r++) {
          rows.push({
            lab: r === 0 ? 'Pesan asli, ditulis zig-zag' : '',
            cells: chars.map((c, i) => (pattern[i] === r ? { t: c === ' ' ? '␣' : c, cls: 'in', data: ` data-kol="${i}"` } : { t: '·', cls: 'dim' })),
          });
        }
        const cut = all.length > 40 ? ` Menampilkan 40 karakter pertama dari ${all.length}.` : '';
        return stripRows(rows).replace('class="strip">', 'class="strip"><svg class="lintasan" aria-hidden="true"><polyline pathLength="1"/></svg>') +
          caption(`Hasil sandi dibaca per baris, dari rel paling atas ke bawah.${cut}`);
      },
    },
    base64: {
      label: 'Base64', kind: 'encoding, bukan enkripsi', era: '1992',
      keyType: 'none',
      modeLabels: { encrypt: 'Encode', decrypt: 'Decode' },
      inLabels: { encrypt: 'Teks asli', decrypt: 'Teks Base64' },
      outLabels: { encrypt: 'Hasil Base64', decrypt: 'Hasil decode' },
      note: 'Tiap 3 byte menjadi 4 karakter dari tabel 64 simbol. Tidak ada kunci: siapa pun bisa membalikkannya.',
      limits: 'Dipakai supaya data biner bisa lewat kanal teks seperti email, URL, atau JSON. Jangan dipakai untuk menyembunyikan apa pun.',
      story: 'Bukan sandi, melainkan cara menulis ulang data biner sebagai 64 karakter teks. Dipopulerkan lewat standar email MIME (1992). Siapa pun bisa membaliknya tanpa kunci.',
      run: (s, k, d) => (d ? S.base64Decode(s) : S.base64Encode(s)),
      viz: (s, k, d) => {
        if (d) return '<p class="viz-empty">Decode membaca balik karakter Base64 menjadi byte, lalu byte menjadi teks. Tidak ada kunci yang terlibat.</p>';
        const enc = new TextEncoder();
        const bytes = [], labels = [];
        for (const ch of s) {
          const b = enc.encode(ch);
          for (let j = 0; j < b.length && bytes.length < 3; j++) {
            bytes.push(b[j]);
            labels.push(j > 0 ? '(lanjutan)' : ch === ' ' ? 'spasi' : ch);
          }
          if (bytes.length >= 3) break;
        }
        const bits = bytes.map((b) => b.toString(2).padStart(8, '0')).join('');
        let padded = bits;
        while (padded.length % 6) padded += '0';
        const groups = padded.match(/.{6}/g);
        const TABLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
        const out = groups.map((g) => TABLE[parseInt(g, 2)]).join('') + '='.repeat((3 - bytes.length) % 3);
        const bit = (arr) => arr.map((g) => `<span>${g.replace(/./g, '<i>$&</i>')}</span>`).join(' ');
        return `<p class="viz-cap" style="margin:0 0 12px">Contoh dari ${bytes.length} byte pertama:</p>
          <dl class="steps">
            <div><dt>1. Karakter</dt><dd>${labels.map(esc).join(' · ')}</dd></div>
            <div><dt>2. Nilai byte</dt><dd>${bytes.join(' · ')}</dd></div>
            <div><dt>3. Biner 8 bit</dt><dd class="bits" data-bit="8">${bit(bits.match(/.{8}/g))}</dd></div>
            <div><dt>4. Kelompok 6 bit</dt><dd class="bits" data-bit="6">${bit(groups)}</dd></div>
            <div><dt>5. Karakter Base64</dt><dd class="result">${Array.from(out, (c) => `<span>${esc(c)}</span>`).join('')}</dd></div>
          </dl>`;
      },
    },
    sha256: {
      label: 'SHA-256', kind: 'hash, satu arah', era: '2001',
      keyType: 'none',
      modeLabels: { encrypt: 'Hash' },
      inLabels: { encrypt: 'Teks masuk' },
      outLabels: { encrypt: 'Hash SHA-256 (hex)' },
      oneWay: true,
      note: 'Teks apa pun menjadi 64 karakter hex (256 bit). Tidak ada mode dekripsi karena hash memang tidak bisa dibalik.',
      limits: 'Teks yang sama selalu menghasilkan hash yang sama, tapi satu karakter berbeda mengubah sekitar separuh bit. Untuk menyimpan password, pakai algoritma khusus seperti Argon2 atau bcrypt, bukan SHA-256 polos.',
      story: 'Fungsi hash: teks apa pun menjadi sidik jari 256 bit yang tidak bisa dibalik. Dirilis NIST pada 2001 dan dipakai di sertifikat HTTPS dan Bitcoin.',
      run: (s) => S.sha256(s),
      viz: async (s) => {
        const h1 = await S.sha256(s);
        const removing = s.endsWith('.');
        const h2 = await S.sha256(removing ? s.slice(0, -1) : s + '.');
        const diff = S.bitDifference(h1, h2);
        const blocks1 = (h1.match(/.{8}/g) || []).map((b) => `<span>${b}</span>`).join('');
        const blocks2 = (h2.match(/.{8}/g) || [])
          .map((blk, bi) => '<span>' + Array.from(blk, (c, ci) => (c !== h1[bi * 8 + ci] ? `<mark>${c}</mark>` : c)).join('') + '</span>')
          .join('');
        const petaBit = Array.from(h1, (c, i) =>
          (parseInt(c, 16) ^ parseInt(h2[i], 16)).toString(2).padStart(4, '0').replace(/./g, (b) => (b === '1' ? '<i class="ubah"></i>' : '<i></i>'))).join('');
        return `<div class="rowlab">Hash teks kamu</div><div class="hashrow">${blocks1}</div>
          <div class="rowlab">Hash setelah ${removing ? 'menghapus titik di akhir' : 'menambah satu titik di akhir'} (huruf yang berbeda ditandai)</div>
          <div class="hashrow">${blocks2}</div>
          <div class="rowlab">Peta 256 bit, merah berarti berubah</div>
          <div class="bit-peta" aria-hidden="true">${petaBit}</div>
          ${caption(`${diff} dari 256 bit berubah (${Math.round((diff / 256) * 100)}%) hanya karena satu karakter.`)}`;
      },
    },
  };

  const LAB_ORDER = ['caesar', 'atbash', 'vigenere', 'substitution', 'rail', 'base64', 'sha256'];
  const TIMELINE_ORDER = ['atbash', 'caesar', 'substitution', 'vigenere', 'rail', 'base64', 'sha256'];

  /* ---------- hero ---------- */
  const heroIn = $('heroIn'), heroPairs = $('heroPairs'), heroOut = $('heroOut');
  let heroLama = '';

  // Panjang awalan yang sama, supaya yang dianimasikan cuma huruf baru.
  function samaDepan(a, b) {
    const x = Array.from(a), y = Array.from(b);
    let i = 0;
    while (i < x.length && x[i] === y[i]) i++;
    return i;
  }

  function renderHero() {
    const text = heroIn.value;
    const dari = samaDepan(heroLama, text);
    heroLama = text;
    if (!text) {
      heroPairs.innerHTML = '';
      heroOut.textContent = 'Ketik satu huruf untuk memulai.';
      return;
    }
    heroPairs.innerHTML = Array.from(text)
      .map((ch) => {
        if (ch === ' ') return '<div class="pair gap"><div class="c"></div><div class="c"></div></div>';
        // Roda berisi geseran 0 sampai 4. Yang tampil geseran 3, sisanya terlihat saat berputar.
        const coded = S.isLetter(ch)
          ? `<div class="roda">${[0, 1, 2, 3, 4].map((n) => `<span>${S.caesar(ch, n)}</span>`).join('')}</div>`
          : esc(ch);
        return `<div class="pair"><div class="c plain">${esc(ch)}</div><div class="c coded">${coded}</div></div>`;
      })
      .join('');
    heroOut.textContent = S.caesar(text, 3);
    G.hero(heroPairs, dari);
  }
  heroIn.addEventListener('input', renderHero);

  /* ---------- lab ---------- */
  const inputEl = $('input'), keyField = $('keyField'), keyWrap = $('keyWrap'), outputEl = $('output');
  const vizEl = $('viz'), copyBtn = $('copyBtn'), modeBox = $('mode');
  const encBtn = modeBox.querySelector('[data-mode="encrypt"]');
  const decBtn = modeBox.querySelector('[data-mode="decrypt"]');
  const AZ_SANDI = new Set(['caesar', 'atbash', 'substitution']);
  let current = 'caesar', mode = 'encrypt', token = 0;

  function buildMethods() {
    const box = $('methods');
    box.innerHTML = LAB_ORDER.map((id) => `<button type="button" data-id="${id}" aria-pressed="false">${esc(CIPHERS[id].label)}</button>`).join('');
    box.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => selectCipher(b.dataset.id)));
  }

  function updateLabels() {
    const c = CIPHERS[current];
    const pick = (map, fb) => (map && map[mode]) || fb;
    encBtn.textContent = (c.modeLabels && c.modeLabels.encrypt) || 'Enkripsi';
    decBtn.textContent = (c.modeLabels && c.modeLabels.decrypt) || 'Dekripsi';
    $('inLab').textContent = pick(c.inLabels, mode === 'encrypt' ? 'Pesan asli' : 'Teks tersandi');
    $('outLab').textContent = pick(c.outLabels, mode === 'encrypt' ? 'Hasil sandi' : 'Hasil baca');
  }

  function setMode(m) {
    mode = m;
    modeBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    updateLabels();
    compute();
  }

  function selectCipher(id) {
    current = id;
    const c = CIPHERS[id];
    document.querySelectorAll('#methods button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    $('vizTitle').textContent = `Peta cara kerja: ${c.label} (${c.kind})`;
    $('keyNote').textContent = c.note;
    $('about').textContent = c.limits;

    if (c.keyType === 'none') {
      keyWrap.hidden = true;
    } else {
      keyWrap.hidden = false;
      $('keyLabel').textContent = c.keyLabel;
      keyField.type = c.keyType === 'num' ? 'number' : 'text';
      if (c.keyType === 'num') {
        if (c.min !== undefined) keyField.min = c.min; else keyField.removeAttribute('min');
        if (c.max !== undefined) keyField.max = c.max; else keyField.removeAttribute('max');
      }
      keyField.value = c.defaultKey;
    }

    decBtn.hidden = !!c.oneWay;
    if (c.oneWay && mode === 'decrypt') {
      mode = 'encrypt';
      modeBox.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === 'encrypt')));
    }
    updateLabels();
    compute();
  }

  function setOutput(text, error) {
    outputEl.className = '';
    if (error) {
      outputEl.classList.add('error');
      outputEl.textContent = error;
    } else if (text === null) {
      outputEl.classList.add('empty');
      outputEl.textContent = 'Hasil muncul di sini setelah kamu mengetik.';
    } else {
      outputEl.textContent = text;
    }
    copyBtn.disabled = !!error || text === null;
  }

  /* Keadaan peta terakhir yang tampil, titik berangkat untuk gerakan berikutnya. */
  let lalu = null;
  const urutanBawah = () => {
    const sel = vizEl.querySelectorAll('.pita .cell, .strip .row:last-child > .cell');
    return Array.from(sel).slice(sel.length === 78 ? 26 : 0).slice(0, 26).map((c) => c.textContent).join('');
  };

  function mainkan(kini, sisa) {
    const ganti = !lalu || lalu.sandi !== kini.sandi || lalu.key !== kini.key || lalu.dec !== kini.dec;
    const dari = ganti ? 0 : samaDepan(lalu.text, kini.text);
    if (ganti) G.tulis(outputEl);
    if (kini.sandi === 'caesar') {
      const geser = (urutan) => AZ.indexOf(urutan[0]);
      G.caesar(lalu && lalu.sandi === 'caesar' ? geser(lalu.urutan) : 0, geser(kini.urutan), sisa);
    } else if (kini.sandi === 'atbash' || kini.sandi === 'substitution') {
      if (ganti) G.susunUlang((lalu && lalu.urutan) || AZ);
    } else if (kini.sandi === 'vigenere') G.vigenere(dari);
    // Dekripsi rail mengacak ulang semua kolom, jadi cukup huruf terakhir yang turun.
    else if (kini.sandi === 'rail') G.rail(kini.dec && !ganti ? Array.from(kini.text).length - 1 : dari);
    else if (kini.sandi === 'base64') { if (!kini.dec) G.base64(); }
    else G.sha256();
  }

  async function compute() {
    const mine = ++token;
    const c = CIPHERS[current];
    const text = inputEl.value, key = keyField.value, dec = mode === 'decrypt';

    if (!text && current !== 'sha256') {
      setOutput(null);
      lalu = null;
      vizEl.innerHTML = '<p class="viz-empty">Ketik pesan di kolom kiri untuk melihat petanya.</p>';
      return;
    }

    let out = '', error = null;
    try {
      out = await c.run(text, key, dec);
    } catch (e) {
      if (e instanceof S.InputError) error = e.message;
      else {
        console.error(e);
        error = 'Terjadi kesalahan yang tidak terduga. Coba muat ulang halaman.';
      }
    }
    if (mine !== token) return;
    setOutput(out, error);
    if (error) {
      lalu = null;
      vizEl.innerHTML = '<p class="viz-empty">Peta muncul setelah input valid.</p>';
      return;
    }

    let html = '';
    try {
      html = await c.viz(text, key, dec);
    } catch (e) {
      console.error(e);
    }
    if (mine !== token) return;
    const kini = { sandi: current, key, dec, text, html };
    // Peta yang tidak berubah dibiarkan, supaya gerakan yang sedang jalan tidak terpotong.
    if (lalu && lalu.html === html && lalu.sandi === current && lalu.dec === dec && !vizEl.querySelector('.pita[style]')) {
      kini.urutan = lalu.urutan;
      lalu = kini;
      return;
    }
    const sisa = G.posisiPita();
    vizEl.innerHTML = html;
    kini.urutan = AZ_SANDI.has(current) ? urutanBawah() : '';
    mainkan(kini, sisa);
    lalu = kini;
  }

  inputEl.addEventListener('input', async (e) => {
    await compute();
    if (e.data && AZ_SANDI.has(current)) G.ketuk(e.data.slice(-1));
  });
  keyField.addEventListener('input', compute);
  modeBox.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));

  // Pita digeser n petak ke kanan berarti geseran efektif berkurang n.
  const kunciPita = (n) => {
    const awal = S.mod26(S.toInt(lalu.key, 'Jumlah geseran'));
    return String(S.mod26(lalu.dec ? awal + n : awal - n));
  };
  G.pasangTarikan(
    (n, pita) => {
      keyField.value = kunciPita(n);
      setOutput(S.caesar(inputEl.value, keyField.value, lalu.dec));
      const used = lettersIn(inputEl.value);
      Array.from(pita.children).forEach((c, i) => c.classList.toggle('out', used.has(AZ[i - 26 + n])));
    },
    (n) => {
      keyField.value = kunciPita(n);
      compute();
    }
  );

  copyBtn.addEventListener('click', async () => {
    const original = 'Salin hasil';
    try {
      await navigator.clipboard.writeText(outputEl.textContent);
      copyBtn.textContent = 'Tersalin';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(outputEl);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      copyBtn.textContent = 'Teks terpilih, tekan Ctrl+C';
    }
    setTimeout(() => (copyBtn.textContent = original), 1800);
  });

  /* ---------- garis waktu ---------- */
  $('timeline').innerHTML = TIMELINE_ORDER.map((id) => {
    const c = CIPHERS[id];
    return `<li><div class="era">${esc(c.era)}</div><div>
      <h3>${esc(c.label)}</h3><p>${esc(c.story)}</p>
      <button type="button" data-id="${id}">Buka ${esc(c.label)} di lab</button></div></li>`;
  }).join('');
  $('timeline').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]');
    if (!b) return;
    selectCipher(b.dataset.id);
    $('lab').scrollIntoView({ behavior: G.tenang.matches ? 'auto' : 'smooth' });
    inputEl.focus({ preventScroll: true });
  });

  /* ---------- init ---------- */
  $('tanggal').textContent = new Intl.DateTimeFormat('id-ID', { dateStyle: 'full' }).format(new Date());
  inputEl.value = 'Serangan saat fajar';
  buildMethods();
  // Tautan dari artikel: index.html?sandi=vigenere#lab
  const wanted = new URLSearchParams(location.search).get('sandi');
  selectCipher(Object.prototype.hasOwnProperty.call(CIPHERS, wanted) ? wanted : 'caesar');
  // Tautan dari widget: ?sandi=caesar#lab&mode=decrypt&kunci=8&teks=... Bagian setelah # tidak dikirim ke server.
  const kiriman = new URLSearchParams(location.hash.slice(1));
  if (kiriman.get('teks')) {
    inputEl.value = kiriman.get('teks');
    if (kiriman.get('kunci') && !keyWrap.hidden) keyField.value = kiriman.get('kunci');
    setMode(kiriman.get('mode') === 'decrypt' && !decBtn.hidden ? 'decrypt' : 'encrypt');
    $('lab').scrollIntoView();
  }
  renderHero();
})();
