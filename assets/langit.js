/* langit.js - rakit panggung langit (senja, bulan sabit, bintang,
   awan, burung) ke tiap wadah [data-langit]. dipakai homepage,
   jurnal, dan tools. tema tetap diatur halaman masing-masing. */
(function(){
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('[data-langit]'), function(skyEl){
    var cel = document.createElement('div');
    cel.className = 'k-cel';
    cel.setAttribute('aria-hidden', 'true');
    var wing = '<svg viewBox="0 0 20 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1 6 Q5.5 0.5 10 6 Q14.5 0.5 19 6"/></svg>';
    cel.innerHTML =
      '<div class="k-dusk"><div class="k-dusk-rays"></div><div class="k-dusk-line"></div></div>' +
      '<div class="k-stars"></div><span class="k-shoot"></span>' +
      '<div class="k-orbit"><div class="k-moon-stage"><div class="k-moon">' +
        '<div class="k-moon-ash"></div><div class="k-moon-litwrap"><div class="k-moon-lit"></div></div>' +
      '</div></div></div>' +
      '<span class="k-cloud c1"></span><span class="k-cloud c2"></span><span class="k-cloud c3"></span>' +
      '<div class="k-birds">' +
      '<span class="k-bird" style="left:0px;top:28px;--w:27px;--f:0.95s;--fd:0s">' + wing + '</span>' +
      '<span class="k-bird" style="left:34px;top:6px;--w:22px;--f:0.85s;--fd:-0.3s">' + wing + '</span>' +
      '<span class="k-bird" style="left:66px;top:38px;--w:19px;--f:0.8s;--fd:-0.55s">' + wing + '</span>' +
      '<span class="k-bird" style="left:101px;top:16px;--w:24px;--f:0.9s;--fd:-0.15s">' + wing + '</span>' +
      '<span class="k-bird" style="left:139px;top:48px;--w:17px;--f:0.75s;--fd:-0.7s">' + wing + '</span>' +
      '<span class="k-bird" style="left:174px;top:25px;--w:16px;--f:0.7s;--fd:-0.4s">' + wing + '</span>' +
      '<span class="k-bird" style="left:217px;top:54px;--w:14px;--f:0.65s;--fd:-0.2s">' + wing + '</span>' +
      '</div>';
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

    /* parallax: bulan turun pelan pas halaman di-scroll */
    var ticking = false;
    window.addEventListener('scroll', function(){
      if(ticking) return; ticking = true;
      requestAnimationFrame(function(){
        var y = Math.min(window.scrollY, skyEl.offsetHeight);
        skyEl.style.setProperty('--k-scroll', y.toFixed(0));
        ticking = false;
      });
    }, {passive:true});
  });
})();
