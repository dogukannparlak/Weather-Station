// Panel: dil (i18n/*.json), tema düğmesi ve /api/weather verisi.
const $ = (id) => document.getElementById(id);
let T = null;          // seçili dilin metinleri
let last = null;       // son gelen veri (dil değişince yeniden yazmak için)

async function loadLang(lang) {
  const res = await fetch(`/i18n/${lang}.json`);
  T = await res.json();
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = T[el.dataset.i18n]; });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = T[el.dataset.i18nHtml]; });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', T[el.dataset.i18nAria]); });
  document.querySelectorAll('[data-href-en]').forEach((el) => {
    if (!el.dataset.hrefTr) el.dataset.hrefTr = el.getAttribute('href');
    el.setAttribute('href', lang === 'en' ? el.dataset.hrefEn : el.dataset.hrefTr);
  });
  $('lang-btn').textContent = T.langShort;
  $('lang-btn').setAttribute('aria-label', T.langLabel);
  $('theme-btn').setAttribute('aria-label', T.themeLabel);
  if (last) render(last);
}

function setupMenu() {
  const btn = $('menu-btn'), menu = $('menu');
  const set = (open) => { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); if (T) btn.setAttribute('aria-label', open ? T.menuClose : T.menuOpen); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); menu.style.top = (document.querySelector('.header').getBoundingClientRect().bottom + 8) + 'px'; set(menu.hidden); if (!menu.hidden) menu.querySelector('a').focus(); });
  document.addEventListener('click', (e) => { if (!menu.hidden && !menu.contains(e.target)) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus(); } });
}

function setupControls() {
  setupMenu();
  $('theme-btn').addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncThemeIcon();
  });
  $('lang-btn').addEventListener('click', () => {
    const next = document.documentElement.lang === 'tr' ? 'en' : 'tr';
    try { localStorage.setItem('lang', next); } catch (e) {}
    loadLang(next);
  });
  // Kayıtlı seçim yoksa sistem temasını izle
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) { document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'; syncThemeIcon(); }
  });
  syncThemeIcon();
}

function syncThemeIcon() {} // ikon CSS ile (data-theme)

const num = (v) => (v === null || v === undefined || v === '' ? null : Number(v));
const fmt = (v) => (v === null || Number.isNaN(v) ? '--' : v.toLocaleString(document.documentElement.lang === 'tr' ? 'tr-TR' : 'en-US', { maximumFractionDigits: 2 }));

function render(data) {
  $('pressure').textContent = `${fmt(num(data.pressure))} ATM`;
  $('altitude').textContent = `${fmt(num(data.altitude))} m`;
  $('temp_dht').textContent = `${fmt(num(data.temp_dht))}°C`;
  const hum = fmt(num(data.humidity));
  $('humidity').textContent = document.documentElement.lang === 'tr' ? `%${hum}` : `${hum}%`;
  $('wind_speed').textContent = `${fmt(num(data.wind_speed))} km/h`;
  $('wind_direction').textContent = (data.wind_direction && T.dirs[data.wind_direction]) || data.wind_direction || '--';
  $('update_time').textContent = data.update_time || '--';
  const rain = data.rain_status === 'Rain';
  $('rain_status').textContent = data.rain_status ? (rain ? T.rain : T.noRain) : '--';
  updateIcons(data);
}

function updateIcons(data) {
  const temp = parseFloat(data.temp_dht);
  $('temp_dht_icon').textContent = temp >= 35 ? '🔥' : temp >= 30 ? '☀️' : temp >= 20 ? '⛅' : temp >= 10 ? '🌡️' : temp >= 0 ? '❄️' : '🥶';
  const p = parseFloat(data.pressure);
  $('pressure_icon').textContent = p >= 1.3 ? '🔴' : p >= 1 ? '⤴️' : p >= 0.8 ? '⭕' : p >= 0.6 ? '⤵️' : '⚪';
  const a = parseFloat(data.altitude);
  $('altitude_icon').textContent = a >= 2000 ? '🏔️' : a >= 1000 ? '🗻' : a >= 500 ? '⛰️' : '🏕️';
  const h = parseFloat(data.humidity);
  $('humidity_icon').textContent = h >= 80 ? '💧💧' : h >= 60 ? '💧' : h >= 40 ? '💦' : h >= 20 ? '🌫️' : '🏜️';
  const w = parseFloat(data.wind_speed);
  $('wind_icon').textContent = w >= 50 ? '🌪️' : w >= 30 ? '💨💨' : w >= 20 ? '💨' : w >= 10 ? '🌬️' : '🍃';
  $('rain_icon').textContent = data.rain_status === 'Rain' ? '🌧️' : '☀️';
}

async function fetchWeatherData() {
  try {
    const response = await fetch('/api/weather');
    if (!response.ok || !(response.headers.get('content-type') || '').includes('json')) return; // statik yayında API yok
    last = await response.json();
    render(last);
  } catch (error) {
    console.warn('Weather data unavailable:', error.message);
  }
}

setupControls();
loadLang(document.documentElement.lang).then(() => {
  fetchWeatherData();
  setInterval(fetchWeatherData, 5000);
});
