/* Ortak navbar (dogukanparlak.com siteleri). Kaynak: Portfolio navbar'ı; menü Portfolio mobil menüsüyle aynı.
   Kullanım: <div class="dpn" data-brand="Ad" data-brand-en="Name" ...></div> + dp-nav.css + bu dosya (div'den hemen sonra).
   Öznitelikler: data-brand, data-brand-en, data-home (varsayılan "./"), data-pages='[["href","TR","EN"],...]',
   data-repo, data-lang-mode="link" (tr/en sayfa çifti) | "button" (#lang-btn'i sayfa betiği yönetir),
   data-back (geri düğmesi #backBtn), data-info ("Nasıl kullanılır?" düğmesi: masaüstünde çubukta, mobilde menüde; [data-info-btn]). Tema düğmesini sayfa betiği yönetir (.theme-toggle / #theme-btn).
   Dil <html lang>'dan okunur ve değişince metinler güncellenir. */
(function () {
  var P = {
    instagram: '<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>',
    github: '<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>',
    twitter: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>'
  };
  var T = {
    tr: { home: 'Ana site', about: 'Hakkımda', projects: 'Projeler', contact: 'İletişim', links: 'Tüm Bağlantılar', source: 'Kaynak Kod',
          menu: 'Menü', open: 'Menüyü aç', close: 'Menüyü kapat', theme: 'Temayı değiştir', lang: 'Switch to English', langShort: 'EN',
          back: 'Geri', info: 'Nasıl kullanılır?', main: 'Ana navigasyon', base: 'https://dogukanparlak.com/', linksUrl: 'https://links.dogukanparlak.com/' },
    en: { home: 'Main site', about: 'About', projects: 'Projects', contact: 'Contact', links: 'All Links', source: 'Source Code',
          menu: 'Menu', open: 'Open menu', close: 'Close menu', theme: 'Toggle theme', lang: "Türkçe'ye geç", langShort: 'TR',
          back: 'Back', info: 'How to use?', main: 'Main navigation', base: 'https://dogukanparlak.com/en/', linksUrl: 'https://links.dogukanparlak.com/en/' }
  };
  var S = [
    ['https://www.instagram.com/dogukanparlak_', 'Instagram', 'instagram'],
    ['https://github.com/dogukannparlak', 'GitHub', 'github'],
    ['https://x.com/dogukannparlak', 'X (Twitter)', 'twitter']
  ];
  var SUN = '<path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"/>', MOON = '<path d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"/>';
  function svg(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + P[k] + '</svg>'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function lang() { return (document.documentElement.lang || 'tr').slice(0, 2) === 'en' ? 'en' : 'tr'; }

  // tr <-> en sayfa çifti: /en/ klasörü eklenir ya da çıkarılır
  function switchHref(to) {
    var p = location.pathname;
    if (to === 'en') return p.indexOf('/en/') >= 0 ? p : p.replace(/\/([^\/]*)$/, '/en/$1');
    return p.replace(/\/en\/([^\/]*)$/, '/$1');
  }

  function build(el) {
    var pages = [];
    try { pages = JSON.parse(el.getAttribute('data-pages') || '[]'); } catch (e) {}
    var repo = el.getAttribute('data-repo');
    var linkMode = el.getAttribute('data-lang-mode') === 'link';
    var h = '<div class="dpn-bar"><div class="dpn-left">';
    if (el.hasAttribute('data-back')) h += '<button type="button" class="dpn-back" id="backBtn" hidden><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg></button>';
    h += '<a class="dpn-brand" href="' + esc(el.getAttribute('data-home') || './') + '"></a>';
    // Sitenin kendi sayfaları ve bilgi düğmesi: masaüstünde markanın yanında, mobilde menüde
    var info = el.hasAttribute('data-info');
    if (pages.length || info) {
      h += '<div class="dpn-nav" role="navigation">';
      pages.forEach(function (p, i) { h += '<a data-page="' + i + '" href="' + esc(p[0]) + '"></a>'; });
      if (info) h += '<button type="button" data-info-btn></button>';
      h += '</div>';
    }
    h += '</div><div class="dpn-right">';
    h += '<button type="button" class="dpn-burger" id="menu-btn" aria-expanded="false" aria-controls="dpn-menu"><i></i><i></i><i></i></button></div></div>' +
      '<div class="dpn-menu" id="dpn-menu" hidden>';
    if (pages.length || info) {
      h += '<div class="dpn-links dpn-mobile-only">';
      pages.forEach(function (p, i) { h += '<a data-page="' + i + '" href="' + esc(p[0]) + '"></a>'; });
      if (info) h += '<button type="button" data-info-btn></button>';
      h += '</div><div class="dpn-sep dpn-mobile-only" role="separator"></div>';
    }
    h += '<div class="dpn-links" data-part="site">' +
      ['home', 'about', 'projects', 'contact', 'links'].map(function (k) { return '<a data-k="' + k + '" target="_blank" rel="noopener noreferrer"></a>'; }).join('') +
      (repo ? '<a data-k="source" target="_blank" rel="noopener noreferrer" href="' + esc(repo) + '"></a>' : '') +
      '</div><div class="dpn-sep" role="separator"></div><div class="dpn-social">' +
      S.map(function (s) { return '<a href="' + s[0] + '" target="_blank" rel="noopener noreferrer" aria-label="' + s[1] + '">' + svg(s[2]) + '</a>'; }).join('') +
      '</div><div class="dpn-sep" role="separator"></div><div class="dpn-tools">' +
      '<button type="button" class="theme-toggle" id="theme-btn"><svg class="sun-icon" viewBox="0 0 24 24" aria-hidden="true">' + SUN + '</svg><svg class="moon-icon" viewBox="0 0 24 24" aria-hidden="true">' + MOON + '</svg></button>' +
      (linkMode ? '<a class="language-switch" id="lang-link"></a>' : '<button type="button" class="lang-btn" id="lang-btn"></button>') +
      '</div></div>';
    el.setAttribute('role', 'banner');
    el.innerHTML = h;
    var spacer = document.createElement('div');
    spacer.className = 'dpn-spacer';
    spacer.setAttribute('aria-hidden', 'true');
    el.parentNode.insertBefore(spacer, el.nextSibling);
  }

  function texts(el) {
    var l = lang(), t = T[l], pages = [];
    try { pages = JSON.parse(el.getAttribute('data-pages') || '[]'); } catch (e) {}
    el.querySelector('.dpn-brand').textContent = (l === 'en' && el.getAttribute('data-brand-en')) || el.getAttribute('data-brand') || '';
    el.querySelectorAll('a[data-page]').forEach(function (a) {
      var p = pages[+a.getAttribute('data-page')];
      a.textContent = l === 'en' ? p[2] || p[1] : p[1];
      var cur = new URL(a.href, location.href).pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '');
      if (cur) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    el.querySelectorAll('a[data-k]').forEach(function (a) {
      var k = a.getAttribute('data-k');
      a.textContent = t[k];
      if (k === 'home') a.href = t.base;
      else if (k === 'links') a.href = t.linksUrl;
      else if (k !== 'source') a.href = t.base + k;
    });
    el.querySelectorAll('[data-info-btn]').forEach(function (b) { b.textContent = t.info; });
    var back = el.querySelector('#backBtn'); if (back) back.setAttribute('aria-label', t.back);
    var th = el.querySelector('#theme-btn'); th.setAttribute('aria-label', t.theme);
    var lk = el.querySelector('#lang-link');
    if (lk) {
      var to = l === 'en' ? 'tr' : 'en';
      lk.textContent = t.langShort; lk.setAttribute('aria-label', t.lang); lk.setAttribute('hreflang', to); lk.setAttribute('lang', to);
      lk.href = switchHref(to);
    }
    var lb = el.querySelector('#lang-btn');
    if (lb) { lb.textContent = t.langShort; lb.setAttribute('aria-label', t.lang); }
    el.querySelector('.dpn-menu').setAttribute('aria-label', t.menu);
    var burger = el.querySelector('.dpn-burger');
    burger.setAttribute('aria-label', burger.getAttribute('aria-expanded') === 'true' ? t.close : t.open);
  }

  function wire(el) {
    var btn = el.querySelector('.dpn-burger'), menu = el.querySelector('.dpn-menu'), bar = el.querySelector('.dpn-bar');
    function place() {
      var r = bar.getBoundingClientRect();
      menu.style.top = (r.bottom + 12) + 'px';
      menu.style.right = Math.max(12, document.documentElement.clientWidth - r.right) + 'px';
    }
    function set(open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', T[lang()][open ? 'close' : 'open']);
      if (open) place();
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(menu.hidden); });
    document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
    window.addEventListener('resize', function () { if (!menu.hidden) place(); });
    // Sayfa içi bir menü satırına (sayfa ya da düğme) basınca menü kapanır; yeni sekmede açılan bağlantılarda da
    menu.querySelectorAll('.dpn-links a, [data-info-btn]').forEach(function (n) { n.addEventListener('click', function () { set(false); }); });
  }

  function init() {
    document.querySelectorAll('.dpn').forEach(function (el) {
      if (el.getAttribute('data-ready')) return;
      el.setAttribute('data-ready', '1');
      build(el); texts(el); wire(el);
      new MutationObserver(function () { texts(el); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    });
  }
  init();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
})();
