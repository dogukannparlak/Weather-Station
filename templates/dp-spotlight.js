/* Kart imleç ışığı (cursor spotlight). Portfolio proje kartlarındaki etkinin ortak sürümü.
   Kullanım: karta "dp-spot" sınıfı + dp-spotlight.css + bu dosya. Işık rengi: --dp-spot.
   Sınıf eklemek zorsa script etiketine data-spot="<seçici>" verilir; eşleşen kartlar sınıfı kendisi alır. */
(function () {
  var sc = document.currentScript, extra = sc && sc.getAttribute('data-spot');
  var SEL = '.dp-spot' + (extra ? ',' + extra : '');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!fine.matches) return;
  function glow(el) {
    el.classList.add('dp-spot');
    if (el.querySelector(':scope > .dp-spot-glow')) return;
    var s = document.createElement('span');
    s.className = 'dp-spot-glow';
    s.setAttribute('aria-hidden', 'true');
    el.appendChild(s);
  }
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest(SEL);
    if (!el) return;
    glow(el);
    var r = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', (e.clientX - r.left) + 'px');
    el.style.setProperty('--mouse-y', (e.clientY - r.top) + 'px');
  }, { passive: true });
})();
