/* tools.js - nav & tema buat halaman tools.
   tema disimpen di 'nang-theme' (sama kayak halaman utama & jurnal),
   jadi pilihan sore/begadang kebawa pas pindah halaman. */
(function(){
  'use strict';
  var root = document.documentElement;
  var nav = document.getElementById('navbar');
  var tg = document.getElementById('themeTg');

  function applyTheme(name){
    root.dataset.theme = name;
    if(tg){
      Array.prototype.forEach.call(tg.querySelectorAll('button'), function(b){
        var on = b.dataset.tset === name;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }
  }
  applyTheme(root.dataset.theme === 'malem' ? 'malem' : 'sore');
  if(tg){
    tg.addEventListener('click', function(e){
      var b = e.target.closest('button[data-tset]');
      if(!b) return;
      applyTheme(b.dataset.tset);
      try{ localStorage.setItem('nang-theme', b.dataset.tset); }catch(err){}
    });
  }

  /* logo dapet latar sendiri begitu lewat gambar kota */
  if(nav){
    var sky = document.querySelector('.k-sky');
    var onScroll = function(){
      var limit = sky ? sky.offsetHeight - 70 : 40;
      nav.classList.toggle('stuck', window.scrollY > limit);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }
})();
