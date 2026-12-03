// İlk boyamadan önce tema ve dil (yanıp sönmeyi önler). Tema: kayıtlı seçim, yoksa sistem.
(function () {
  var t = null, l = null;
  try { t = localStorage.getItem('theme'); l = localStorage.getItem('lang'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = t;
  document.documentElement.lang = l === 'en' ? 'en' : 'tr';
})();
