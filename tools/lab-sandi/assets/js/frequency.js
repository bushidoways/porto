/* Penghitung frekuensi huruf untuk artikel "Analisis frekuensi". */
(function () {
  'use strict';
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const input = document.getElementById('freqIn');
  const bars = document.getElementById('freqBars');
  const labels = document.getElementById('freqLabels');
  const summary = document.getElementById('freqSum');
  if (!input) return;

  labels.innerHTML = Array.from(AZ, (c) => `<span>${c}</span>`).join('');
  bars.innerHTML = Array.from(AZ, () => '<div><i></i></div>').join('');
  const cols = Array.from(bars.children);

  function render() {
    // Hapus tanda aksen (é menjadi e) lalu hitung huruf A-Z saja.
    const letters = input.value.normalize('NFD').toUpperCase().replace(/[^A-Z]/g, '');
    const counts = Object.fromEntries(Array.from(AZ, (c) => [c, 0]));
    for (const ch of letters) counts[ch]++;
    const total = letters.length;

    if (!total) {
      cols.forEach((col) => { col.classList.remove('top'); col.firstChild.style.height = '0'; });
      summary.textContent = 'Ketik teks yang berisi huruf untuk melihat frekuensinya.';
      return;
    }

    const pct = Array.from(AZ, (c) => (counts[c] / total) * 100);
    const max = Math.max(...pct);
    const top3 = Array.from(AZ).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b)).slice(0, 3);
    cols.forEach((col, i) => {
      col.firstChild.style.height = (pct[i] / max) * 100 + '%';
      col.classList.toggle('top', top3.includes(AZ[i]) && counts[AZ[i]] > 0);
      col.title = `${AZ[i]}: ${pct[i].toFixed(1)}%`;
    });
    summary.textContent =
      `${total} huruf dihitung. Tertinggi: ` +
      top3.map((c) => `${c} (${((counts[c] / total) * 100).toFixed(1)}%)`).join(', ') + '.';
  }

  input.addEventListener('input', render);
  render();
})();
