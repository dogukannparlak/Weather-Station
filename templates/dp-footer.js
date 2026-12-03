/* Ortak footer (dogukanparlak.com siteleri). Kaynak: Portfolio footer'ı.
   Kullanım: <footer class="dp-footer" data-repo="https://github.com/..."></footer>
   + dp-footer.css + bu dosya. Dil <html lang>'dan okunur ve değişince güncellenir. */
(function () {
  var P = {
    instagram: '<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>',
    github: '<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>',
    twitter: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
    linkedin: '<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>',
    youtube: '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
    email: '<path d="M0 3v18h24V3H0zm21.518 2L12 12.713 2.482 5h19.036zM2 19V7.183l10 8.104 10-8.104V19H2z"/>'
  };
  var T = {
    tr: { role: 'Bilgisayar Mühendisi', nav: 'Alt gezinme', about: 'Hakkımda', projects: 'Projeler', contact: 'İletişim',
          links: 'Tüm Bağlantılar', source: 'Kaynak Kod', top: 'Yukarı çık', mail: 'E-posta', base: 'https://dogukanparlak.com/' },
    en: { role: 'Computer Engineer', nav: 'Footer navigation', about: 'About', projects: 'Projects', contact: 'Contact',
          links: 'All Links', source: 'Source Code', top: 'Back to top', mail: 'Email', base: 'https://dogukanparlak.com/en/' }
  };
  var S = [
    ['https://www.instagram.com/dogukanparlak_', 'Instagram', 'instagram'],
    ['https://github.com/dogukannparlak', 'GitHub', 'github'],
    ['https://x.com/dogukannparlak', 'X (Twitter)', 'twitter'],
    ['https://linkedin.com/in/dogukannparlak', 'LinkedIn', 'linkedin'],
    ['https://www.youtube.com/@dogukanparlak', 'YouTube', 'youtube'],
    ['mailto:dogukannparlak@gmail.com', null, 'email']
  ];
  function svg(k, s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + P[k] + '</svg>'; }
  function ext(u) { return u.indexOf('mailto:') === 0 ? '' : ' target="_blank" rel="noopener noreferrer"'; }
  function render(f) {
    var lang = (document.documentElement.lang || 'tr').slice(0, 2) === 'en' ? 'en' : 'tr';
    if (f.getAttribute('data-lang') === lang) return;
    var t = T[lang], repo = f.getAttribute('data-repo');
    var links = [[t.base + 'about', t.about], [t.base + 'projects', t.projects], [t.base + 'contact', t.contact],
                 ['https://links.dogukanparlak.com' + (lang === 'en' ? '/en/' : ''), t.links]];
    if (repo) links.push([repo, t.source]);
    var h = '<div class="dp-footer-in"><div class="dp-footer-main">' +
      '<div class="dp-footer-brand"><p class="dp-footer-name">Doğukan Parlak</p><p>' + t.role + '</p></div>' +
      '<div class="dp-footer-links" role="navigation" aria-label="' + t.nav + '">' +
      links.map(function (l) { return '<a href="' + l[0] + '"' + ext(l[0]) + '>' + l[1] + '</a>'; }).join('') + '</div>' +
      '<div class="dp-footer-social">' +
      S.map(function (s) { return '<a href="' + s[0] + '"' + ext(s[0]) + ' aria-label="' + (s[1] || t.mail) + '">' + svg(s[2], 18) + '</a>'; }).join('') +
      '</div></div><div class="dp-footer-bottom"><p>&copy; ' + new Date().getFullYear() + ' Doğukan Parlak</p>' +
      '<button type="button" class="dp-footer-top" aria-label="' + t.top + '"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg></button></div></div>';
    f.innerHTML = h;
    f.setAttribute('data-lang', lang);
    f.querySelector('.dp-footer-top').addEventListener('click', function () {
      var r = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: r ? 'auto' : 'smooth' });
    });
  }
  function all() { document.querySelectorAll('footer.dp-footer').forEach(render); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', all); else all();
  new MutationObserver(all).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
