/* LAUNCHER TAP COUNTS (v0.27.133, Sean Dec 25, 2026)
   Each tap on a launcher button sends just the button's name to the Google Sheet (tab "Launcher Taps"),
   so leadership can see how much each button gets used. Nothing about the person or the phone is sent:
   no name, no device code, no location. Totals by month are on the "Launcher Tap Totals" tab.
   Needs ../js/config.js loaded first (SEPA_BACKEND_URL). No signal: the tap is simply not counted. */
(function () {
  function label(a) {
    if (a.closest('#adm')) return '';                                   // the + panel (HQ) is not counted
    if (a.classList.contains('person')) { var n = a.querySelector('.name'); return n ? 'Call: ' + n.textContent : ''; }
    if (a.classList.contains('ann-item')) {
      var b = a.querySelector('b'); if (!b) return '';
      return (a.closest('#ev-list') ? 'Upcoming event: ' : 'Announcement: ') + b.textContent;
    }
    if (a.getAttribute('data-tap')) return a.getAttribute('data-tap');   // v0.27.144: a button whose words changed keeps its old name in the counts
    if (a.classList.contains('tile')) { var s = a.querySelector('span'); return s ? s.textContent : ''; }
    if (a.id === 'share-btn') return 'Share SEPA Tools';
    if (a.classList.contains('get-link')) return 'Put on your phone or laptop';
    if (a.id === 'ann-bar') return 'Announcements (opened)';
    return '';
  }
  function send(b) {
    var url = window.SEPA_BACKEND_URL; if (!url || !b) return;
    var body = JSON.stringify({ action: 'tap', b: b.replace(/\s+/g, ' ').trim().slice(0, 80) });
    try { if (navigator.sendBeacon && navigator.sendBeacon(url, body)) return; } catch (e) {}
    try { fetch(url, { method: 'POST', body: body, mode: 'no-cors', keepalive: true }).catch(function () {}); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.tile, a.person, a.ann-item, #share-btn, .get-link, #ann-bar, a.onb-practice');
    if (!a || a.classList.contains('soon')) return;
    if (a.id === 'ann-bar' && !document.getElementById('ann-list').hidden) return;   // closing the list is not a tap
    // v0.27.154: also loaded on the two Onboarding pages, where only the "Go to the Sandboxes" line (a.onb-practice, data-tap="Sandboxes") counts
    send(label(a));
  }, true);
})();
