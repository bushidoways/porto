/* GET  /api/jejak/<tulisan>  jumlah tepuk + komentar yang sudah disetujui (plus punya pembaca ini yang masih antre)
   POST /api/jejak/<tulisan>  {tepuk: n} atau {nama, isi}
   butuh binding D1 bernama DB, tabelnya di functions/skema.sql */
const MAKS = 50, PANJANG = 500, ANTRE_SENDIRI = 5, ANTRE_SEMUA = 300;
const jawab = (isi, status = 200) => Response.json(isi, { status, headers: { 'cache-control': 'no-store' } });
const NAMA = /^[a-z0-9-]{1,80}$/, PEMBACA = /^[0-9a-f-]{36}$/;

/* halaman yang gak ada dijawab index.html oleh Pages, jadi cek statusnya gak cukup */
async function adaTulisan({ env, request, params }) {
  const r = await env.ASSETS.fetch(new URL('/journal/' + params.tulisan, request.url));
  return r.ok && (await r.text()).includes('assets/jejak.js');
}

export async function onRequest(c) {
  const { env, request, params } = c, pembaca = request.headers.get('x-pembaca') || '';
  if (!env.DB) return jawab({ salah: 'database belum disambungkan' }, 503);
  if (!NAMA.test(params.tulisan) || !PEMBACA.test(pembaca)) return jawab({ salah: 'alamat atau pembaca tidak sah' }, 400);
  if (request.method === 'GET') return baca(env.DB, params.tulisan, pembaca);
  if (request.method !== 'POST') return jawab({ salah: 'metode tidak didukung' }, 405);

  /* wajib JSON: situs lain jadi kena preflight dan gak bisa ngirim diam-diam */
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return jawab({ salah: 'harus JSON' }, 415);
  let d = null;
  try { d = await request.json(); } catch (e) { /* dijawab di bawah */ }
  if (!d || typeof d !== 'object') return jawab({ salah: 'JSON rusak' }, 400);
  if (!await adaTulisan(c)) return jawab({ salah: 'tulisan tidak ada' }, 404);
  return 'tepuk' in d ? tepuk(env.DB, params.tulisan, pembaca, d) : komentar(env.DB, params.tulisan, pembaca, d);
}

async function baca(db, tulisan, pembaca) {
  const [total, saya, daftar] = await db.batch([
    db.prepare('SELECT COALESCE(SUM(jumlah), 0) n FROM tepuk WHERE tulisan = ?').bind(tulisan),
    db.prepare('SELECT jumlah n FROM tepuk WHERE tulisan = ? AND pembaca = ?').bind(tulisan, pembaca),
    /* shortcut: 200 komentar terbaru, tambah halaman kalau ada tulisan yang lewat segitu */
    db.prepare('SELECT nama, isi, waktu, balas, tampil = 0 tunggu FROM komentar WHERE tulisan = ?1 AND (tampil = 1 OR pembaca = ?2) ORDER BY waktu DESC, id DESC LIMIT 200').bind(tulisan, pembaca),
  ]);
  return jawab({ tepuk: total.results[0].n, saya: saya.results[0]?.n || 0, komentar: daftar.results });
}

async function tepuk(db, tulisan, pembaca, { tepuk: n }) {
  if (!Number.isInteger(n) || n < 1 || n > MAKS) return jawab({ salah: 'jumlah tepuk tidak sah' }, 400);
  const [saya, total] = await db.batch([
    db.prepare('INSERT INTO tepuk VALUES (?1, ?2, ?3) ON CONFLICT DO UPDATE SET jumlah = MIN(?4, jumlah + excluded.jumlah) RETURNING jumlah n').bind(tulisan, pembaca, n, MAKS),
    db.prepare('SELECT SUM(jumlah) n FROM tepuk WHERE tulisan = ?').bind(tulisan),
  ]);
  return jawab({ saya: saya.results[0].n, tepuk: total.results[0].n });
}

async function komentar(db, tulisan, pembaca, d) {
  const isi = typeof d.isi === 'string' ? d.isi.trim() : '', nama = typeof d.nama === 'string' ? d.nama.trim().slice(0, 40) : '';
  if (!isi || isi.length > PANJANG) return jawab({ salah: 'panjang komentar tidak sah' }, 400);
  /* kolom jebakan: manusia gak lihat, bot ngisi. dijawab seolah berhasil */
  if (d.situs) return jawab({ masuk: true }, 201);
  const { results } = await db.prepare(`INSERT INTO komentar (tulisan, pembaca, nama, isi, waktu) SELECT ?1, ?2, ?3, ?4, ?5
    WHERE (SELECT COUNT(*) FROM komentar WHERE tampil = 0 AND pembaca = ?2) < ?6 AND (SELECT COUNT(*) FROM komentar WHERE tampil = 0) < ?7 RETURNING id`)
    .bind(tulisan, pembaca, nama, isi, Date.now(), ANTRE_SENDIRI, ANTRE_SEMUA).all();
  return results.length ? jawab({ masuk: true }, 201) : jawab({ salah: 'antrean penuh' }, 429);
}
