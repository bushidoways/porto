/* pintu buat Nang: lihat, setujui, balas, dan hapus komentar. dipakai halaman /meja/
   kuncinya rahasia Pages bernama KUNCI_MEJA, minimal 16 huruf */
const jawab = (isi, status = 200) => Response.json(isi, { status, headers: { 'cache-control': 'no-store' } });
const sidik = s => crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));

export async function onRequest({ env, request }) {
  if (!env.DB || (env.KUNCI_MEJA || '').length < 16) return jawab({ salah: 'DB atau KUNCI_MEJA belum dipasang' }, 503);
  const kunci = (request.headers.get('authorization') || '').replace(/^Bearer /, '');
  if (!crypto.subtle.timingSafeEqual(await sidik(kunci), await sidik(env.KUNCI_MEJA))) return jawab({ salah: 'kunci salah' }, 401);

  if (request.method === 'GET') {
    const [komentar, tepuk] = await env.DB.batch([
      env.DB.prepare('SELECT id, tulisan, nama, isi, waktu, tampil, balas FROM komentar ORDER BY tampil, waktu DESC LIMIT 300'),
      env.DB.prepare('SELECT tulisan, SUM(jumlah) jumlah, COUNT(*) orang FROM tepuk GROUP BY tulisan ORDER BY jumlah DESC'),
    ]);
    return jawab({ komentar: komentar.results, tepuk: tepuk.results });
  }
  if (request.method !== 'POST') return jawab({ salah: 'metode tidak didukung' }, 405);
  let d = null;
  try { d = await request.json(); } catch (e) { /* dijawab di bawah */ }
  if (!Number.isInteger(d?.id)) return jawab({ salah: 'id tidak sah' }, 400);
  const q = d.hapus === true
    ? env.DB.prepare('DELETE FROM komentar WHERE id = ?').bind(d.id)
    : env.DB.prepare('UPDATE komentar SET tampil = ?, balas = ? WHERE id = ?').bind(d.tampil ? 1 : 0, String(d.balas || '').trim().slice(0, 1000), d.id);
  const { meta } = await q.run();
  return meta.changes ? jawab({ beres: true }) : jawab({ salah: 'komentar tidak ada' }, 404);
}
