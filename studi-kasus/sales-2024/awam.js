/*
  Penjelasan awam per bagian dasbor.
  Panel kecil yang isinya ikut bagian yang lagi kelihatan di layar
  atau lagi disorot kursor. Ditambahkan di porto, bukan di repo
  sales-reporting-2024-nang, jadi kalau index.html dasbor disalin ulang,
  dua baris <link>/<script> ke file ini perlu dipasang lagi.
*/
(function () {
  'use strict';

  var TEKS = {
    s01: {
      judul: 'Ringkasan',
      intinya: 'Toko ngasih diskon gede, yang beli jadi lebih banyak, tapi uang yang masuk naiknya gak sebanyak itu.',
      isi: [
        'Bayangin ada toko baju (tokonya fiktif, datanya latihan). Sepanjang 2024, dari semua harga di label, sekitar seperempatnya (26%) "dibuang" dalam bentuk potongan harga dan voucher.',
        'Empat angka besar di atas itu rapornya: total uang yang beneran masuk (Rp367 juta), jumlah transaksi (1.306), besar potongan rata-rata (26%), dan rata-rata belanja sekali bayar (Rp281 ribu).',
        'Kotak-kotak di sebelah kanan itu cuma cara lain nunjukin semua transaksi. Satu kotak = 3 baris pesanan. Klik tombol di atasnya buat ngelompokin kotaknya.'
      ],
      istilah: [['AOV', 'rata-rata uang per sekali belanja'], ['Markdown', 'harga yang dicoret, dipotong langsung di label']]
    },
    s02: {
      judul: 'Tempat jualan',
      intinya: 'Bazar/event paling laris per hari, tapi juga paling banyak ngasih diskon.',
      isi: [
        'Toko ini jualan di 4 tempat: website, bazar/event, toko fisik, dan marketplace. Batang panjang di atas nunjukin siapa yang nyumbang uang paling banyak. Website juaranya, hampir 60%.',
        'Tabel di bawahnya ngebandingin tiap tempat. Event cuma nyumbang seperempat uang, tapi diskonnya 43%, dua kali lipat website. Tapi kalau dihitung per hari buka, event malah paling banyak dapet duit.',
        'Gampangnya: event itu kayak "cuci gudang". Rame, laku, tapi harganya banting. Gak salah, asal emang niatnya ngabisin stok.'
      ],
      istilah: [['Jt/hari', 'uang yang masuk per hari tempat itu jualan']]
    },
    s03: {
      judul: 'Harga label vs harga dibayar',
      intinya: 'Rok dan rompi paling sering harus didiskon gede biar laku.',
      isi: [
        'Tiap baris itu satu jenis baju. Lingkaran kosong = harga di label. Titik penuh = harga yang beneran dibayar pembeli setelah diskon. Makin jauh jarak keduanya, makin gede diskonnya.',
        'Rok (skirt) dan rompi (vest) rata-rata kepotong sepertiga harganya. Celana (pants) dan kaos (tee) paling dikit dipotong.',
        'Blouse yang paling banyak ngasilin uang buat toko.'
      ],
      istilah: []
    },
    s04: {
      judul: 'Mitos tanggal gajian',
      intinya: 'Penjualan naik di akhir bulan bukan karena orang gajian, tapi karena event-nya emang dijadwalin akhir bulan.',
      isi: [
        'Sebulan dibagi 3: awal (tgl 1-5), tengah (6-24), dan "gajian" (25-31). Batang nunjukin berapa persen uang masuk di tiap periode.',
        'Sekilas tanggal 25-31 keliatan rame. Tapi coba klik "Non-Event": website, toko, dan marketplace ternyata biasa aja di tanggal segitu. Yang bikin rame cuma event, yang kebetulan sering diadain tanggal 25.',
        'Pelajarannya: jangan buru-buru percaya "orang belanja pas gajian". Cek dulu, jangan-jangan ada penyebab lain.'
      ],
      istilah: []
    },
    s05: {
      judul: 'Naik-turun tiap bulan',
      intinya: 'Desember diskonnya hampir setengah harga, tapi uangnya tetep kalah sama Juli.',
      isi: [
        'Garis ini nunjukin uang yang masuk tiap bulan. Paling tinggi Juli (Rp39,6 juta), paling rendah Mei (Rp14,2 juta).',
        'Klik kotak-kotak kecil di garis buat baca cerita tiap bulan penting. Contoh paling seru: Juni cuma 81 transaksi tapi uangnya hampir sama kayak Desember yang 160 transaksi. Bedanya, Juni hampir gak ada diskon.',
        'Artinya jualan harga normal ke sedikit orang bisa sama untungnya kayak jualan banting harga ke banyak orang.'
      ],
      istilah: []
    },
    s06: {
      judul: 'Siapa nyumbang tiap bulan',
      intinya: 'Website makin kuat sejak Juni, event bikin lonjakan, dan data toko + marketplace hilang di Nov-Des.',
      isi: [
        'Tiap batang = satu bulan, dibagi warna sesuai tempat jualan. Jadi keliatan bulan itu uangnya datang dari mana aja.',
        'Website naik dan stabil mulai Juni. Event muncul di bulan-bulan tertentu dan bikin lonjakan. Di November-Desember, toko fisik dan marketplace tiba-tiba nol (yang diarsir).',
        'Nol itu belum tentu tokonya tutup. Bisa aja datanya yang gak ke-ekspor. Analis yang baik nanya dulu sebelum nyimpulin.'
      ],
      istilah: []
    },
    s07: {
      judul: 'Peta diskon',
      intinya: 'Diskon paling gede numpuk di awal tahun (Q1) dan akhir tahun (Q4).',
      isi: [
        'Ini tabel warna. Baris = jenis baju, kolom = 3 bulanan (Q1 = Jan-Mar, dst). Makin gelap/tebal warnanya, makin gede diskonnya.',
        'Kolom Q1 dan Q4 hampir semuanya gelap, Q2 paling terang. Jadi diskon besar itu musiman, bukan karena satu jenis baju doang.',
        'Geser pengatur di atas tabel buat nyorot kotak yang diskonnya di atas angka tertentu. Tanda * artinya datanya sedikit, jadi angkanya jangan terlalu dipercaya.'
      ],
      istilah: [['Q1-Q4', 'kuartal, alias 3 bulanan']]
    },
    s08: {
      judul: 'Ke mana larinya Rp100',
      intinya: 'Dari tiap Rp100 harga label, rata-rata cuma Rp74 yang beneran masuk kantong. Di event cuma Rp57.',
      isi: [
        'Kotak 10x10 itu ibarat uang Rp100. Tiap kotak = Rp1. Kotak penuh = uang yang masuk, arsir miring = dipotong diskon, garis pinggir = dipotong voucher.',
        'Klik "Event" dan liat kotak penuhnya menyusut. Klik "Store" dan hampir semuanya penuh.',
        'Grafik batang di bawahnya nunjukin seberapa sering tiap tempat jualan ngasih diskon gede. 62% transaksi event diskonnya di atas 36%.'
      ],
      istilah: [['Voucher', 'potongan pakai kode/kupon pas bayar']]
    },
    s09: {
      judul: 'Hubungan diskon dan belanjaan',
      intinya: 'Makin gede diskonnya, belanjaan per orang cenderung makin kecil.',
      isi: [
        'Tiap titik = satu tempat jualan di satu bulan. Ke kanan = diskonnya makin gede. Ke atas = rata-rata belanjanya makin gede. Garis lurusnya nunjukin arah umumnya: turun.',
        'Kira-kira tiap diskon naik 1%, rata-rata belanja turun Rp3.600.',
        'Tapi hati-hati: ini cuma nunjukin dua hal jalan bareng, belum tentu yang satu nyebabin yang lain. Mirip es krim laris pas banyak orang berenang. Penyebab aslinya cuaca panas.'
      ],
      istilah: [['OLS / garis tren', 'garis lurus yang paling pas lewat di tengah titik-titik'], ['R²', 'seberapa rapi titiknya ngikutin garis, 0 sampai 1']]
    },
    s10: {
      judul: 'Produk andalan',
      intinya: 'Gak ada produk "bintang". Uangnya nyebar ke ratusan produk.',
      isi: [
        'Kurva ini nunjukin: kalau produk diurutin dari yang paling laku, berapa persen uang yang udah kekumpul. 10 produk teratas cuma nyumbang 9%. Butuh setengah katalog (312 dari 636 produk) buat dapet 80% uang.',
        'Artinya, toko ini gak bisa ngandelin segelintir produk laris. Lebih efektif ngatur stok dan diskon per jenis baju.',
        'Tabel di bawahnya daftar 30 produk teratas. Bisa dicari, diurutin, dan diunduh.'
      ],
      istilah: [['Pareto', 'cara ngecek apakah sedikit hal nyumbang hasil paling banyak'], ['SKU', 'kode unik tiap produk']]
    }
  };

  var sections = Array.prototype.slice.call(document.querySelectorAll('section.spread[id]'))
    .filter(function (s) { return TEKS[s.id]; });
  if (!sections.length) return;

  var KEY = 'folio.awam.v1';
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var collapsed;
  try { collapsed = localStorage.getItem(KEY); } catch (e) {}
  collapsed = collapsed === null || collapsed === undefined
    ? window.matchMedia('(max-width: 720px)').matches
    : collapsed === '1';

  function mk(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var box = mk('aside', 'awam');
  box.setAttribute('aria-label', 'Penjelasan gampangnya');
  box.appendChild(mk('div', 'awam-grab'));

  var head = mk('div', 'awam-head');
  var badge = mk('span', 'awam-badge');
  badge.setAttribute('aria-hidden', 'true');
  var label = mk('p', 'awam-label');
  var kicker = mk('span', 'awam-kicker', 'Penjelasan gampangnya');
  var ttl = mk('span', 'awam-ttl');
  label.appendChild(kicker);
  label.appendChild(ttl);
  var btn = mk('button', 'awam-toggle');
  btn.type = 'button';
  btn.setAttribute('aria-controls', 'awamBody');
  btn.innerHTML = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5.5 7 9.5 11 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  head.appendChild(badge);
  head.appendChild(label);
  head.appendChild(btn);

  var content = mk('div', 'awam-content');
  var intinya = mk('p', 'awam-intinya');
  var body = mk('div', 'awam-body');
  body.id = 'awamBody';
  content.appendChild(intinya);
  content.appendChild(body);

  var dots = mk('nav', 'awam-dots');
  dots.setAttribute('aria-label', 'Lompat ke bagian');
  var dotBtns = sections.map(function (sec) {
    var d = mk('button', 'awam-dot');
    d.type = 'button';
    var n = sec.id.replace('s', '');
    d.setAttribute('aria-label', 'Bagian ' + n + ': ' + TEKS[sec.id].judul);
    d.title = n + ' · ' + TEKS[sec.id].judul;
    d.addEventListener('click', function () {
      sec.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    });
    dots.appendChild(d);
    return d;
  });

  box.appendChild(head);
  box.appendChild(content);
  box.appendChild(dots);
  document.body.appendChild(box);

  function renderToggle() {
    box.classList.toggle('is-collapsed', collapsed);
    body.hidden = collapsed;
    btn.setAttribute('aria-expanded', String(!collapsed));
    btn.setAttribute('aria-label', collapsed ? 'Buka penjelasan lengkap' : 'Kecilkan penjelasan');
    btn.title = collapsed ? 'Buka penjelasan lengkap' : 'Kecilkan';
  }
  function toggle() {
    collapsed = !collapsed;
    try { localStorage.setItem(KEY, collapsed ? '1' : '0'); } catch (e) {}
    renderToggle();
  }
  btn.addEventListener('click', toggle);
  /* Di HP, ketuk kepala panel juga buka/tutup (kayak sheet). */
  head.addEventListener('click', function (e) {
    if (e.target.closest('.awam-toggle')) return;
    if (window.matchMedia('(max-width: 720px)').matches) toggle();
  });

  var current = null;
  var swapTimer = 0;
  function show(id) {
    if (id === current || !TEKS[id]) return;
    current = id;
    var t = TEKS[id];
    var n = id.replace('s', '');
    dotBtns.forEach(function (d, i) {
      if (sections[i].id === id) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
    var fill = function () {
      badge.textContent = n;
      ttl.textContent = t.judul;
      intinya.textContent = t.intinya;
      body.textContent = '';
      t.isi.forEach(function (p) { body.appendChild(mk('p', null, p)); });
      if (t.istilah.length) {
        var wrap = mk('div', 'awam-istilah');
        wrap.appendChild(mk('p', 'awam-istilah-t', 'Istilah'));
        var dl = mk('dl');
        t.istilah.forEach(function (pair) {
          var row = mk('div');
          row.appendChild(mk('dt', null, pair[0]));
          row.appendChild(mk('dd', null, pair[1]));
          dl.appendChild(row);
        });
        wrap.appendChild(dl);
        body.appendChild(wrap);
      }
      body.scrollTop = 0;
      box.classList.remove('is-swapping');
    };
    if (REDUCED) { fill(); return; }
    box.classList.add('is-swapping');
    window.clearTimeout(swapTimer);
    swapTimer = window.setTimeout(fill, 160);
  }

  /* Bagian yang lagi di tengah layar (scroll, juga di HP). */
  var scrolled = sections[0].id;
  var hovered = null;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        scrolled = e.target.id;
        if (!hovered) show(scrolled);
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(function (s) { io.observe(s); });

  /* Bagian yang lagi disorot kursor (cuma di perangkat yang punya mouse). */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    sections.forEach(function (s) {
      s.addEventListener('mouseenter', function () { hovered = s.id; show(s.id); });
      s.addEventListener('mouseleave', function () {
        if (hovered === s.id) { hovered = null; show(scrolled); }
      });
    });
  }

  /* Link pendek #01 ... #10 diarahkan ke #s01 ... #s10. */
  var m = /^#(\d{2})$/.exec(location.hash);
  if (m && document.getElementById('s' + m[1])) {
    var target = document.getElementById('s' + m[1]);
    window.requestAnimationFrame(function () { target.scrollIntoView({ block: 'start' }); });
  }

  renderToggle();
  show(sections[0].id);
})();
