// SEPA Tools app: keeps the button screen on the phone so it opens even with a weak signal.
// The tools themselves (RC Care, Noggin, the forms...) always load fresh from the internet.
// After changing index.html, change the number in CACHE so phones pick up the new version.
// v0.27.100: OneSignal (phone notifications for new announcements) works through this same file.
// In try/catch so the launcher still installs and works offline if OneSignal's server cannot be reached.
try { importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js'); } catch (e) {}
var CACHE = 'sepa-tools-85';
var FILES = ['./', 'index.html', 'help.html', 'id.html', 'nowhere.html', 'rcincomplete.html', 'standard.html', 'sec-img/rc-giact.png', 'sec-img/rc-no-id.png', 'sec-img/rc-token.png', 'sec-img/rc-one-confirmed.png', 'sec-img/rc-final.png', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'qr.svg'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k !== 'sepa-badge'; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Only this app's own files: try the network first (so updates show), fall back to the saved copy.
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.indexOf('/app/') !== 0) return;
  // v0.27.109 (Sean, Dec 7): cache 'no-cache' = always ask the server whether the page changed (a quick check), so
  // a push shows on phones right away instead of after GitHub's 10-minute cache. No signal: the saved copy, as before.
  e.respondWith(fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) {
    if (r.redirected) return Response.redirect(r.url, 302);   // a followed redirect cannot be handed to a page load
    var copy = r.clone();
    caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
    return r;
  }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});

// v0.27.100: the number on the app icon. Each notification adds 1; opening Announcements clears it (index.html).
// Android shows its own dot or number for unread notifications as well.
self.addEventListener('push', function (e) {
  e.waitUntil(caches.open('sepa-badge').then(function (c) {
    return c.match('/app/__badge').then(function (r) { return r ? r.text() : '0'; }).then(function (t) {
      var n = (parseInt(t, 10) || 0) + 1;
      return c.put('/app/__badge', new Response(String(n))).then(function () { if (self.navigator.setAppBadge) return self.navigator.setAppBadge(n); });
    });
  }).catch(function () {}));
});
