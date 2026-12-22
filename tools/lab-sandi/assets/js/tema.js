// Tema sore / begadang. Pilihannya disimpan di kunci yang sama dengan porto,
// jadi ganti tema di sini ikut berlaku di seluruh situs, dan sebaliknya.
(function () {
  const KUNCI = 'nang-theme';
  const akar = document.documentElement;

  function baca() {
    try { return localStorage.getItem(KUNCI) === 'malem' ? 'malem' : 'sore'; } catch (e) { return 'sore'; }
  }
  function pasang(tema) {
    akar.dataset.theme = tema;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = tema === 'malem' ? '#111a1e' : '#f3f1e6';
    const tombol = document.getElementById('gantiTema');
    if (tombol) tombol.textContent = tema === 'malem' ? 'Ganti ke sore' : 'Ganti ke begadang';
  }

  pasang(baca()); // dipanggil dari <head>, sebelum halaman digambar
  document.addEventListener('DOMContentLoaded', () => {
    pasang(akar.dataset.theme);
    document.getElementById('gantiTema').addEventListener('click', () => {
      const tema = akar.dataset.theme === 'malem' ? 'sore' : 'malem';
      try { localStorage.setItem(KUNCI, tema); } catch (e) { /* tetap ganti, cuma tidak tersimpan */ }
      pasang(tema);
    });
  });
})();
