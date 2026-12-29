/* tes API tepuk & komentar terhadap server lokal (wrangler pages dev), jangan ke situs asli.
   jalankan: KUNCI_MEJA=<kunci lokal> node tools/test_jejak.mjs http://127.0.0.1:8765 */
import assert from 'node:assert/strict';
const asal = process.argv[2] || 'http://127.0.0.1:8765', kunci = process.env.KUNCI_MEJA;
assert.match(new URL(asal).hostname, /^(127\.0\.0\.1|localhost)$/, 'cuma boleh ke server lokal');
const minta = async (jalur, { id, isi, kepala = {}, metode } = {}) => {
  const r = await fetch(asal + jalur, { method: metode || (isi === undefined ? 'GET' : 'POST'), headers: { ...(id && { 'x-pembaca': id }), 'content-type': 'application/json', ...kepala }, body: isi === undefined ? undefined : typeof isi === 'string' ? isi : JSON.stringify(isi) });
  return { s: r.status, d: await r.json().catch(() => null) };
};
const T = '/api/jejak/lembar-fotokopi', a = crypto.randomUUID(), b = crypto.randomUUID(), meja = { authorization: 'Bearer ' + kunci };
const awal = (await minta(T, { id: a })).d;

/* tepuk: dijumlah, mentok 50, dan 20 kiriman barengan gak ada yang hilang */
assert.deepEqual((await minta(T, { id: a, isi: { tepuk: 3 } })).d, { saya: 3, tepuk: awal.tepuk + 3 });
await Promise.all(Array.from({ length: 20 }, () => minta(T, { id: b, isi: { tepuk: 1 } })));
assert.equal((await minta(T, { id: b })).d.saya, 20);
assert.equal((await minta(T, { id: a, isi: { tepuk: 50 } })).d.saya, 50);
assert.equal((await minta(T, { id: a })).d.tepuk, awal.tepuk + 70);
for (const n of [0, -5, 51, 1.5, '9', null]) assert.equal((await minta(T, { id: a, isi: { tepuk: n } })).s, 400, 'tepuk ' + n);

/* masukan aneh ditolak */
assert.equal((await minta(T)).s, 400);
assert.equal((await minta('/api/jejak/tidak-ada', { id: a, isi: { tepuk: 1 } })).s, 404);
assert.equal((await minta(T, { id: a, isi: '{rusak' })).s, 400);
assert.equal((await minta(T, { id: a, isi: 'null' })).s, 400);
assert.equal((await minta(T, { id: a, isi: { isi: 'x' }, kepala: { 'content-type': 'text/plain' } })).s, 415);
assert.equal((await minta(T, { id: a, isi: { isi: '   ' } })).s, 400);
assert.equal((await minta(T, { id: a, isi: { isi: 'x'.repeat(501) } })).s, 400);
assert.equal((await minta(T, { id: a, metode: 'DELETE' })).s, 405);

/* komentar: antre dulu, cuma kelihatan pengirimnya */
const teks = `tes '); DROP TABLE komentar;-- <b>${a}</b>`, punya = async id => (await minta(T, { id })).d.komentar.find(k => k.isi === teks);
assert.equal((await minta(T, { id: a, isi: { nama: ' Tes ', isi: teks } })).s, 201);
assert.equal((await punya(a)).tunggu, 1);
assert.equal(await punya(b), undefined);
assert.ok(!JSON.stringify((await minta(T, { id: a })).d).includes('"pembaca"'), 'nomor pembaca bocor');
assert.equal((await minta(T, { id: b, isi: { isi: 'bot ' + b, situs: 'http://judol' } })).s, 201);
assert.ok(!(await minta(T, { id: b })).d.komentar.some(k => k.isi === 'bot ' + b));
const antre = await Promise.all(Array.from({ length: 8 }, (_, i) => minta(T, { id: a, isi: { isi: `banjir ${i} ${a}` } })));
assert.equal(antre.filter(r => r.s === 201).length, 4); assert.equal(antre.filter(r => r.s === 429).length, 4);

/* meja: cuma buat yang pegang kunci */
for (const k of [{}, { authorization: 'Bearer salah' }, { authorization: 'Bearer ' }]) {
  assert.equal((await minta('/api/meja', { kepala: k })).s, 401);
  assert.equal((await minta('/api/meja', { kepala: k, isi: { id: 1, hapus: true } })).s, 401);
}
const semua = (await minta('/api/meja', { kepala: meja })).d.komentar, ini = semua.find(k => k.isi === teks);
assert.equal((await minta('/api/meja', { kepala: meja, isi: { id: ini.id, tampil: true, balas: 'siap' } })).s, 200);
const tampil = await punya(b); assert.equal(tampil.tunggu, 0); assert.equal(tampil.balas, 'siap'); assert.equal(tampil.nama, 'Tes');
for (const k of semua.filter(k => k.isi.includes(a))) assert.equal((await minta('/api/meja', { kepala: meja, isi: { id: k.id, hapus: true } })).s, 200);
assert.equal(await punya(a), undefined);
assert.equal((await minta('/api/meja', { kepala: meja, isi: { id: ini.id, hapus: true } })).s, 404);
console.log('semua lolos');
