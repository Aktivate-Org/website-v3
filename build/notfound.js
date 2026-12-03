/* The "page not found" page: site/404.html. Render serves it (with a 404 status) for any path that doesn't exist
   and doesn't match a redirect in render.yaml. Everything it loads uses absolute paths, because it can be shown at
   any depth (/blog/old/thing/). It's noindex and not in the sitemap. */
const fs = require('fs');
const path = require('path');

const ARROW = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const ROUTES = [
  { tag: 'Creators', title: 'Get paid brand deals', text: 'Apply to paid campaigns from brands across Africa. Free to join.', href: '/creators/collaboration-hub/', color: '#5331E8', icon: '/assets/i-collab.svg' },
  { tag: 'Creators', title: 'Open your ShopLink store', text: 'Turn your link in bio into a store and earn on every sale.', href: '/creators/shoplink/', color: '#00C4BC', icon: '/assets/i-shop.svg' },
  { tag: 'Brands', title: 'Run a creator campaign', text: 'Find verified creators, approve their content, track every post.', href: '/brands/', color: '#FFD23F', icon: '/assets/i-brands.svg' },
  { tag: 'Read', title: 'The Aktivate blog', text: 'Rates, guides and playbooks for creators and brands.', href: '/blog/', color: '#9EB3FF', icon: '/assets/i-hub.svg' },
];

const CSS = `<style>
.nf{font-family:'Aileron',system-ui,sans-serif;color:#080611;background:#ECEBF2;overflow:hidden}
.nf-hero{position:relative;background:#080611;color:#fff;padding:72px 20px 96px;overflow:hidden;isolation:isolate}
.nf-hero::before{content:"";position:absolute;inset:auto -20% -60% -20%;height:120%;background:radial-gradient(closest-side,rgba(83,49,232,.55),transparent 70%);z-index:-1}
.nf-hero::after{content:"";position:absolute;right:-10%;top:-30%;width:60%;height:90%;background:radial-gradient(closest-side,rgba(0,196,188,.28),transparent 70%);z-index:-1}
.nf-wrap{max-width:1120px;margin:0 auto;position:relative}
.nf-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:48px;align-items:center}
.nf-kicker{display:inline-flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font:700 14px 'Aileron',sans-serif;color:#C9C6D6}
.nf-kicker b{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:28px;padding:0 10px;border-radius:999px;background:#FFD23F;color:#080611;font-weight:800}
.nf h1{font:800 clamp(44px,6.4vw,84px)/.98 'Aileron',sans-serif;letter-spacing:-.045em;margin:22px 0 18px}
.nf h1 em{font-style:normal;color:#00C4BC;position:relative;white-space:nowrap}
.nf h1 em::after{content:"";position:absolute;left:2px;right:.4em;bottom:-12px;height:14px;background:url(/assets/d-squiggle.svg) left center/64px 14px repeat-x}
.nf-lede{font-size:19px;line-height:1.55;color:#C9C6D6;max-width:520px;margin:0 0 26px}
.nf-path{display:inline-flex;max-width:100%;align-items:center;gap:8px;margin:0 0 28px;padding:10px 14px;border-radius:12px;background:rgba(255,255,255,.06);border:1px dashed rgba(255,255,255,.22);font:600 14px ui-monospace,SFMono-Regular,Menlo,monospace;color:#A9A4BD}
.nf-path svg{flex:none}.nf-path span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nf-path s{color:#FF8B73;text-decoration-thickness:2px}
.nf-btns{display:flex;gap:12px;flex-wrap:wrap}
.nf-btn{display:inline-flex;align-items:center;gap:10px;min-height:52px;padding:0 22px;border-radius:16px;font:800 16px 'Aileron',sans-serif;text-decoration:none;transition:transform .15s ease,background .15s ease}
.nf-btn:hover{transform:translateY(-2px)}
.nf-btn.p{background:#00C4BC;color:#080611}.nf-btn.p:hover{background:#19D6CE;color:#080611}
.nf-btn.g{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.3)}.nf-btn.g:hover{border-color:#fff;color:#fff}
.nf-btn:focus-visible,.nf-card:focus-visible{outline:3px solid #FFD23F;outline-offset:3px}

/* the art: a creator's phone with a link that goes nowhere */
.nf-art{position:relative;height:460px}
.nf-num{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 clamp(150px,19vw,250px)/1 'Aileron',sans-serif;letter-spacing:-.08em;color:transparent;-webkit-text-stroke:2px rgba(255,255,255,.14);user-select:none}
.nf-phone{position:absolute;left:50%;top:50%;width:232px;transform:translate(-50%,-50%) rotate(-6deg);background:#fff;color:#080611;border-radius:34px;padding:14px;box-shadow:0 40px 80px rgba(0,0,0,.45),0 0 0 8px #1C1830}
.nf-phone .top{display:flex;align-items:center;gap:10px;padding:6px 4px 12px}
.nf-phone .top img{width:42px;height:42px;border-radius:50%;background:#EEE9FF}
.nf-phone .top b{display:block;font-size:14px}.nf-phone .top small{display:block;font-size:12px;color:#6B6680}
.nf-link{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 0;padding:12px 14px;border-radius:14px;background:#F4F3F8;font-size:13px;font-weight:700}
.nf-link i{width:8px;height:8px;border-radius:50%;background:#00C4BC;flex:none}
.nf-link.broken{background:#FDECE8;color:#A3361F;border:1.5px dashed #F2A08F;animation:nf-shake 3.2s ease-in-out infinite}
.nf-link.broken i{background:#A3361F}
.nf-sticker{position:absolute;display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:16px;font:800 14px 'Aileron',sans-serif;box-shadow:0 18px 36px rgba(0,0,0,.3)}
.nf-sticker.a{right:2%;top:14%;background:#FFD23F;color:#080611;transform:rotate(7deg);animation:nf-float 6s ease-in-out infinite}
.nf-sticker.b{left:0;bottom:12%;background:#5331E8;color:#fff;transform:rotate(-5deg);animation:nf-float 7s ease-in-out -2s infinite}
.nf-deco{position:absolute;pointer-events:none}
.nf-deco.s1{left:8%;top:6%;width:44px;animation:nf-spin 14s linear infinite}
.nf-deco.s2{right:6%;bottom:6%;width:56px;animation:nf-float 5s ease-in-out infinite}
.nf-deco.s3{left:42%;top:-2%;width:34px}
@keyframes nf-float{0%,100%{translate:0 0}50%{translate:0 -10px}}
@keyframes nf-spin{to{rotate:360deg}}
@keyframes nf-shake{0%,86%,100%{transform:translateX(0)}88%{transform:translateX(-4px)}90%{transform:translateX(4px)}92%{transform:translateX(-3px)}94%{transform:translateX(2px)}}

/* where to go instead */
.nf-routes{padding:64px 20px 88px}
.nf-routes h2{font:800 clamp(28px,3.4vw,40px)/1.1 'Aileron',sans-serif;letter-spacing:-.03em;margin:0 0 8px}
.nf-routes .sub{color:#4A4658;font-size:17px;margin:0 0 28px}
.nf-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.nf-card{position:relative;display:flex;flex-direction:column;gap:10px;padding:22px;border-radius:24px;background:#fff;color:#080611;text-decoration:none;border:1.5px solid transparent;transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease;min-height:220px}
.nf-card:hover{transform:translateY(-4px);border-color:#080611;box-shadow:0 18px 40px rgba(8,6,17,.12);color:#080611}
.nf-card .ic{width:52px;height:52px;border-radius:16px;display:flex;align-items:center;justify-content:center}
.nf-card .ic img{width:28px;height:28px}
.nf-card small{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#6B6680}
.nf-card b{font-size:20px;line-height:1.2;letter-spacing:-.02em}
.nf-card p{margin:0;color:#4A4658;font-size:15px;line-height:1.5;flex:1}
.nf-card .go{display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:15px}
.nf-help{margin:28px 0 0;font-size:15px;color:#4A4658}.nf-help a{color:#5331E8;font-weight:700}

@media (max-width:899px){
  .nf-hero{padding:40px 20px 56px}
  .nf-grid{grid-template-columns:minmax(0,1fr);gap:12px}
  .nf-art{height:330px;margin-top:20px}
  .nf-phone{width:184px;padding:12px;border-radius:28px}
  .nf-link{padding:10px 12px;font-size:12px}
  .nf-sticker{font-size:12.5px;padding:8px 12px}
  .nf-sticker.a{right:0;top:4%}.nf-sticker.b{left:2%;bottom:6%}
  .nf-num{font-size:150px}
  .nf-cards{grid-template-columns:1fr 1fr}
}
@media (max-width:560px){.nf-cards{grid-template-columns:1fr}.nf-card{min-height:0}.nf-lede{font-size:17px}}
@media (prefers-reduced-motion:reduce){.nf *{animation:none!important;transition:none!important}}
</style>
`;

function body({ nav, footer }) {
  return `${nav}
<main class="nf" id="main">
  <section class="nf-hero" aria-labelledby="nf-h">
    <div class="nf-wrap nf-grid">
      <div>
        <span class="nf-kicker"><b>404</b>Page not found</span>
        <h1 id="nf-h">This link isn’t in <em>our bio.</em></h1>
        <p class="nf-lede">The page you’re looking for has moved, been renamed, or never existed. No stress. Here’s where creators and brands usually head.</p>
        <p class="nf-path" aria-label="The address you tried">${'<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>'}<span>useaktivate.com<s data-nf-path>/this-page</s></span></p>
        <div class="nf-btns"><a class="nf-btn p" href="/">Take me home ${ARROW}</a><a class="nf-btn g" href="https://app.useaktivate.com/">Log in to Aktivate</a></div>
      </div>
      <div class="nf-art" aria-hidden="true">
        <div class="nf-num">404</div>
        <img class="nf-deco s1" src="/assets/d-sparkle.svg" alt="">
        <img class="nf-deco s2" src="/assets/d-burst.svg" alt="">
        <img class="nf-deco s3" src="/assets/d-sparkle-teal.svg" alt="">
        <div class="nf-phone">
          <div class="top"><img src="/assets/av-tolu.svg" alt=""><span><b>@tolu.creates</b><small>Links in bio</small></span></div>
          <div class="nf-link"><span>My ShopLink store</span><i></i></div>
          <div class="nf-link"><span>Brand deals on Aktivate</span><i></i></div>
          <div class="nf-link broken"><span>The page you wanted</span><i></i></div>
          <div class="nf-link"><span>Rate calculator</span><i></i></div>
        </div>
        <span class="nf-sticker a">Link not found 👀</span>
        <span class="nf-sticker b"><img src="/assets/d-coin.svg" alt="" width="22" height="22">Still getting paid</span>
      </div>
    </div>
  </section>
  <section class="nf-routes" aria-labelledby="nf-r">
    <div class="nf-wrap">
      <h2 id="nf-r">Try one of these instead</h2>
      <p class="sub">The most visited places on Aktivate.</p>
      <div class="nf-cards">
        ${ROUTES.map((r) => `<a class="nf-card" href="${r.href}"><span class="ic" style="background:${r.color}"><img src="${r.icon}" alt=""></span><small>${r.tag}</small><b>${r.title}</b><p>${r.text}</p><span class="go">Go ${ARROW}</span></a>`).join('\n        ')}
      </div>
      <p class="nf-help">Followed a link here from somewhere? Tell us at <a href="mailto:hello@useaktivate.com?subject=Broken%20link%20on%20useaktivate.com" data-nf-report>hello@useaktivate.com</a> and we’ll fix it.</p>
    </div>
  </section>
</main>
<script>(function(){try{var p=location.pathname+location.search;var el=document.querySelector('[data-nf-path]');if(el&&p&&p!=='/404.html')el.textContent=p.length>60?p.slice(0,57)+'…':p;var r=document.querySelector('[data-nf-report]');if(r)r.href+='&body='+encodeURIComponent('This link didn\\u2019t work: '+location.href+(document.referrer?'\\nI came from: '+document.referrer:''));if(window.gtag)gtag('event','page_not_found',{page_path:p,page_referrer:document.referrer||''});}catch(e){}})();</script>
${footer}`;
}

function build({ OUT, SITE_URL, shell, styles, scripts, nav, footer }) {
  const doc = shell({
    title: 'Page not found — Aktivate',
    desc: 'This page doesn’t exist. Find paid brand deals, ShopLink stores and creator campaigns on Aktivate.',
    url: SITE_URL + '/404.html', styles, scripts, noindex: true,
    extraHead: CSS, body: body({ nav, footer }),
  });
  fs.writeFileSync(path.join(OUT, '404.html'), doc);
}

module.exports = { build };
