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

  /* panggung langit: matahari, bulan, awan, bintang. dirakit di sini
     biar HTML tiap tool tetep bersih. */
  var skyEl = document.querySelector('.k-sky');
  if(skyEl){
    var cel = document.createElement('div');
    cel.className = 'k-cel';
    cel.setAttribute('aria-hidden', 'true');
    cel.innerHTML =
      '<div class="k-stars"></div><span class="k-shoot"></span>' +
      '<div class="k-orbit">' +
        '<div class="k-sun"><div class="k-sun-rays"></div><div class="k-sun-disc"></div><div class="k-sun-flare"></div>' +
          '<span class="k-ghost g1"></span><span class="k-ghost g2"></span><span class="k-ghost g3"></span></div>' +
        '<div class="k-moon"><div class="k-moon-halo"></div><div class="k-moon-disc"></div></div>' +
      '</div>' +
      '<span class="k-cloud c1"></span><span class="k-cloud c2"></span><span class="k-cloud c3"></span>';
    skyEl.insertBefore(cel, skyEl.firstChild);

    /* bintang acak, tapi seed tetap biar gak loncat-loncat tiap reload */
    var seed = 7, rnd = function(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    var stars = cel.querySelector('.k-stars'), frag = document.createDocumentFragment();
    for(var i = 0; i < 90; i++){
      var st = document.createElement('i');
      st.className = 'k-star';
      var big = rnd() > .9;
      st.style.cssText = 'left:' + (rnd() * 100).toFixed(2) + '%;top:' + (Math.pow(rnd(), 1.4) * 92).toFixed(2) + '%;' +
        '--sz:' + (big ? 2.4 : 1 + rnd() * 1.2).toFixed(1) + 'px;--o:' + (.35 + rnd() * .6).toFixed(2) + ';' +
        '--d:' + (2.5 + rnd() * 5).toFixed(1) + 's;--dl:-' + (rnd() * 6).toFixed(1) + 's';
      frag.appendChild(st);
    }
    stars.appendChild(frag);

    /* parallax: matahari/bulan turun pelan pas halaman di-scroll */
    var ticking = false;
    window.addEventListener('scroll', function(){
      if(ticking) return; ticking = true;
      requestAnimationFrame(function(){
        var y = Math.min(window.scrollY, skyEl.offsetHeight);
        skyEl.style.setProperty('--k-scroll', y.toFixed(0));
        ticking = false;
      });
    }, {passive:true});
  }

  /* logo dapet latar sendiri begitu lewat pita langit */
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
