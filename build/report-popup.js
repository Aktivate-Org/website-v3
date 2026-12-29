/* Pop-up for the free report (build/reports.js), aimed at brands and agencies.
   Shows once per visit, 6 seconds in, never on top of the cookie banner. Stays away for 7 days after closing and
   for good after a click. Pages for creators and the Brazil, Philippines and Indonesia pages keep the engagement
   calculator pop-up (er-popup.js), which also takes over on later visits once this one has been closed.
   dataLayer events: report_popup_view, report_popup_click, report_popup_close. */
(function () {
  var KEY = 'akt-report-2027', URL = '/reports/africa-creator-economy-2027/?from=popup', DELAY = 6000, path = location.pathname;
  if (/^\/(creators|tools|privacy|terms|refund-policy|reports|br|ph|id)(\/|$)/.test(path) || path.indexOf('/example-shop') === 0 || !/^en/i.test(document.documentElement.lang || 'en')) return;
  // shown already this visit: nothing more, and no calculator pop-up on top of it either
  try { if (sessionStorage.getItem(KEY)) { window.aktReportPopup = true; return; } } catch (e) {}
  try {
    var st = JSON.parse(localStorage.getItem(KEY)) || {};
    if (st.done || (st.until && Date.now() < st.until)) return;
  } catch (e) {}
  window.aktReportPopup = true;
  window.dataLayer = window.dataLayer || [];
  function ev(name) { window.dataLayer.push({ event: name, popup: 'report_2027' }); }
  function set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  var css = '#akt-rp{position:fixed;z-index:2147482000;right:20px;bottom:20px;width:min(400px,calc(100vw - 40px));font-family:Aileron,system-ui,sans-serif;color:#fff;background:#5331E8;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(8,6,17,.38);transform:translateY(24px);opacity:0;transition:transform .35s cubic-bezier(.2,.8,.2,1),opacity .35s}' +
    '#akt-rp.in{transform:none;opacity:1}' +
    '#akt-rp a{display:block;color:inherit;text-decoration:none;padding:26px 24px 24px;min-height:250px;position:relative}' +
    '#akt-rp h2{margin:0;font-weight:800;font-size:34px;line-height:.95;letter-spacing:-.045em;max-width:240px}#akt-rp h2 span{color:#FFD23F}' +
    '#akt-rp p{margin:12px 0 20px;font-size:15.5px;line-height:1.42;max-width:212px}' +
    '#akt-rp .cta{display:inline-flex;align-items:center;min-height:50px;padding:0 20px;border-radius:14px;background:#080611;color:#fff;font-weight:800;font-size:16px}' +
    '#akt-rp a:hover .cta{background:#fff;color:#080611}' +
    '#akt-rp img{position:absolute;right:-34px;bottom:-46px;width:176px;height:auto;transform:rotate(7deg);box-shadow:0 14px 34px rgba(8,6,17,.4)}' +
    '#akt-rp .x{position:absolute;z-index:2;right:12px;top:12px;width:40px;height:40px;border:0;border-radius:12px;background:#080611;color:#fff;font:800 17px/1 system-ui,sans-serif;cursor:pointer}' +
    '#akt-rp :focus-visible{outline:3px solid #FFD23F;outline-offset:-4px}' +
    '@media (max-width:520px){#akt-rp{right:12px;left:12px;bottom:12px;width:auto}#akt-rp a{padding:22px 20px 20px;min-height:0}#akt-rp h2{font-size:30px}#akt-rp img{width:150px}}' +
    '@media (prefers-reduced-motion:reduce){#akt-rp{transition:none}}';
  function show() {
    if (document.getElementById('akt-rp')) return;
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    var el = document.createElement('aside');
    el.id = 'akt-rp'; el.setAttribute('aria-label', 'Free report');
    el.innerHTML = '<button type="button" class="x" aria-label="Close">&#x2715;</button><a href="' + URL + '"><h2>Africa Creator Economy <span>2027</span></h2>' +
      '<p>Three predictions and a 90-day plan for brands, agencies and creators.</p><img src="/assets/reports/africa-2027-01.webp" alt="" width="794" height="1123"><span class="cta">Get the free report</span></a>';
    function close() { set({ until: Date.now() + 7 * 864e5 }); ev('report_popup_close'); el.classList.remove('in'); setTimeout(function () { el.remove(); }, 350); document.removeEventListener('keydown', k); }
    function k(e) { if (e.key === 'Escape') close(); }
    el.querySelector('.x').addEventListener('click', close);
    el.querySelector('a').addEventListener('click', function () { set({ done: 1 }); ev('report_popup_click'); });
    document.addEventListener('keydown', k);
    document.body.appendChild(el);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('in'); }); });
    ev('report_popup_view');
  }
  function tryShow() { if (document.getElementById('akt-cc')) setTimeout(tryShow, 1500); else show(); }
  setTimeout(tryShow, DELAY);
})();
