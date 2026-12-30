/**
 * Counts visits and plays on the private film pages (/v/<code>/) through the
 * site's Google Tag Manager container. Single source of truth: a film page adds
 *   <script defer src="/config/film-tracking.js"></script>
 *
 * Events pushed to dataLayer, each at most once per page load:
 *   film_visit      page open and visible
 *   film_play       film is playing (it starts by itself, silent)
 *   film_sound_on   the visitor turned the sound on
 *   film_25 / film_50 / film_75   that share of the film was actually shown
 *   film_finish     at least 90% was actually shown
 * Every event carries film_code, the random code in the page address. Skipped
 * parts and time in a hidden tab don't count.
 *
 * No client name leaves the page: the tab title, which holds the business name,
 * is replaced before the container loads, and the page text is masked.
 */
(function () {
  if (window.__p3FilmTracking) return;
  window.__p3FilmTracking = true;

  var CONTAINER = 'GTM-5HBT4J94';
  var OFF = 'p3-dont-count';
  // Consent is needed first here (EU, EEA, UK, Switzerland), so no analytics cookies.
  var ASK_FIRST = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV',
    'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];

  var video = document.querySelector('main video');
  var code = (location.pathname.match(/^\/v\/([a-z0-9]+)\/(?:index\.html)?$/) || [])[1];
  if (!video || !code) return;
  if (location.hostname !== 'peregrin3.com' && location.hostname !== 'www.peregrin3.com') return;
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true) return;
  try { if (localStorage.getItem(OFF) === '1') return; } catch (e) { /* storage blocked: count as usual */ }

  document.title = document.documentElement.lang === 'es' ? 'Su video | Peregrin3' : 'Your film | Peregrin3';
  document.body.setAttribute('data-clarity-mask', 'true');

  var layer = window.dataLayer = window.dataLayer || [];
  function gtag() { layer.push(arguments); }
  var noAds = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  gtag('consent', 'default', Object.assign({ analytics_storage: 'denied', region: ASK_FIRST }, noAds));
  gtag('consent', 'default', Object.assign({ analytics_storage: 'granted' }, noAds));

  layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONTAINER;
  document.head.appendChild(s);

  var sent = {};
  function send(name) {
    if (sent[name]) return;
    sent[name] = true;
    layer.push({ event: name, film_code: code });
  }

  function visit() {
    if (document.hidden) return;
    document.removeEventListener('visibilitychange', visit);
    send('film_visit');
  }
  document.addEventListener('visibilitychange', visit);
  visit();

  function sound() { if (!video.muted && video.volume > 0) send('film_sound_on'); }
  video.addEventListener('volumechange', sound);

  var seen = {}, count = 0;
  video.addEventListener('timeupdate', function () {
    if (document.hidden || video.paused && !video.ended || video.seeking || !(video.duration > 0)) return;
    send('film_play');
    var second = Math.floor(video.currentTime);
    if (!seen[second]) { seen[second] = true; count++; }
    var share = count / Math.max(1, Math.floor(video.duration));
    if (share >= .25) send('film_25');
    if (share >= .5) send('film_50');
    if (share >= .75) send('film_75');
    if (share >= .9) send('film_finish');
  });
})();
