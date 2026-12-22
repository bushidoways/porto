/* Dasbor ikut tema porto (sore / begadang) selama pengunjung belum milih tema dasbor sendiri. */
(function () {
  try {
    if (!localStorage.getItem('folio.theme.v1') && localStorage.getItem('nang-theme') === 'malem') {
      document.documentElement.setAttribute('data-theme', 'night-edition');
    }
  } catch (e) { /* penyimpanan diblokir: pakai tema bawaan */ }
})();
