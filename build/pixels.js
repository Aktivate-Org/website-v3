/* Meta Pixel and TikTok Pixel for useaktivate.com. Nothing loads until the visitor allows marketing cookies
   (build/consent.js calls aktPixels(true) then, and on later visits). Same Meta dataset and TikTok pixel as the Hub
   (collab-hub: public/js/pixels.js), so a visit that starts here and signs up there is one journey.
   build/build.js calls aktAd() for: a click on a sign-up link (Meta custom event SignUpClick, TikTok ClickButton) and a
   business contacting sales (Contact). build/reports.js calls it when someone gets a report (Meta Lead, TikTok
   SubmitForm, content_category 'report'). Real sign-ups (CompleteRegistration) are sent by the Hub. No personal details. */
(function () {
  var META = '1477793926533092';  // dataset "Collaboration Hub" in Meta Events Manager
  var TIKTOK = 'DCQ3VMJC77U8PGS3DNG0'; // pixel "Collaboration Hub" in TikTok Events Manager; empty = TikTok stays off
  if (window.AKT_PIXELS) { META = window.AKT_PIXELS.meta || ''; TIKTOK = window.AKT_PIXELS.tiktok || ''; } // tests
  var on = false, loaded = false;
  var local = /^(localhost|127\.)/.test(location.hostname) && !window.AKT_PIXELS;
  function load() {
    if (loaded || local || /[?&](t|token|code)=/.test(location.search)) return;
    loaded = true;
    if (META) {
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('set', 'autoConfig', false, META);  // don't read buttons, forms or page details by itself
      window.fbq('init', META);
      window.fbq('track', 'PageView');
    }
    if (TIKTOK) {
      !function (w, d, t) { w.TiktokAnalyticsObject = t; var q = w[t] = w[t] || []; q.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent', 'revokeConsent', 'grantConsent']; q.setAndDefer = function (o, m) { o[m] = function () { o.push([m].concat(Array.prototype.slice.call(arguments, 0))); }; }; for (var i = 0; i < q.methods.length; i++) q.setAndDefer(q, q.methods[i]); q.instance = function (id) { for (var e = q._i[id] || [], n = 0; n < q.methods.length; n++) q.setAndDefer(e, q.methods[n]); return e; }; q.load = function (id, o) { var r = 'https://analytics.tiktok.com/i18n/pixel/events.js'; q._i = q._i || {}; q._i[id] = []; q._i[id]._u = r; q._t = q._t || {}; q._t[id] = +new Date(); q._o = q._o || {}; q._o[id] = o || {}; var s = d.createElement('script'); s.async = !0; s.src = r + '?sdkid=' + id + '&lib=' + t; var a = d.getElementsByTagName('script')[0]; a.parentNode.insertBefore(s, a); }; q.load(TIKTOK); q.page(); }(window, document, 'ttq');
    }
  }
  window.aktPixels = function (marketing) { on = !!marketing; if (on) load(); };
  window.aktAd = function (what, type) {
    if (!on || !loaded) return;
    var p = { content_category: what === 'report' ? 'report' : type || 'general' };
    try { if (META && window.fbq) what === 'contact' ? window.fbq('track', 'Contact', p) : what === 'report' ? window.fbq('track', 'Lead', p) : window.fbq('trackCustom', 'SignUpClick', p); } catch (e) { /* never break the page */ }
    try { if (TIKTOK && window.ttq) window.ttq.track(what === 'contact' ? 'Contact' : what === 'report' ? 'SubmitForm' : 'ClickButton', { description: p.content_category }); } catch (e) { /* never break the page */ }
  };
})();
