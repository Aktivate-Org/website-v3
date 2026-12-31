/* Downloadable reports: /reports/<slug>/ shows what's inside, takes the visitor's details and gives them the PDF.
   The form posts to the Hub (collab-hub: src/lib/report-leads.js), which saves the person and answers with a personal
   download link. The PDF itself lives in the Hub, not here, so there's no open address that skips the form.
   Sign-ups are in the Hub admin → Report downloads. INDUSTRIES must match the list in the Hub.
   countries.js is a copy of the Hub's public/js/countries.js. */
const fs = require('fs');
const path = require('path');
const WORLD = require('./countries.js');

const HUB = process.env.HUB_URL || 'https://app.useaktivate.com';
const SLUG = 'africa-creator-economy-2027';
const INDUSTRIES = ['Content creator or influencer', 'Marketing or advertising agency', 'Talent management', 'Fashion and beauty', 'Food and drink', 'Banking and fintech', 'Telecoms and technology', 'Retail and e-commerce', 'Media and entertainment', 'Travel and hospitality', 'Health and wellness', 'Education', 'NGO or public sector', 'Investment', 'Other'];

const CSS = `<style>
.rp{font-family:'Aileron',system-ui,sans-serif;color:#080611;background:#fff;overflow:hidden}
.rp a{color:inherit}.rp h1,.rp h2,.rp h3,.rp p{margin:0}
.rp-w{max-width:1200px;margin:0 auto;padding:0 20px}
.rp-hero{background:#5331E8;color:#fff;padding:clamp(28px,4vw,56px) 0 clamp(48px,6vw,88px)}
.rp-g{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:clamp(32px,5vw,72px);align-items:start}
.rp h1{font-weight:800;font-size:clamp(46px,6.6vw,92px);line-height:.9;letter-spacing:-.05em}
.rp h1 span{color:#FFD23F}
.rp-lead{font-size:clamp(18px,1.6vw,21px);line-height:1.45;margin-top:22px!important;max-width:540px}
.rp-pages{position:relative;height:clamp(250px,31vw,400px);margin-top:36px}
.rp-pages img{position:absolute;top:0;width:44%;max-width:270px;height:auto;box-shadow:0 18px 44px rgba(8,6,17,.38)}
.rp-pages img:nth-child(1){left:52%;transform:rotate(7deg);top:26px}.rp-pages img:nth-child(2){left:27%;transform:rotate(1deg);top:12px}.rp-pages img:nth-child(3){left:1%;transform:rotate(-5deg);top:6px}
.rp-card{background:#fff;color:#080611;border-radius:30px;padding:clamp(22px,2.6vw,34px);scroll-margin-top:20px}
.rp-card h2{font-weight:800;font-size:29px;line-height:1.05;letter-spacing:-.03em}
.rp-f{display:block;margin-top:15px}.rp-f>span{display:block;font-weight:700;font-size:15px;margin-bottom:6px}
.rp-f input,.rp-f select{display:block;width:100%;height:52px;border:2px solid #ECEBF2;border-radius:14px;background:#ECEBF2;color:#080611;padding:0 14px;font:600 17px 'Aileron',system-ui,sans-serif;outline:none}
.rp-f input:focus,.rp-f select:focus{border-color:#5331E8;background:#fff}.rp-f [aria-invalid=true]{border-color:#C4271B;background:#fff}
.rp-e{color:#B3221A;font-weight:600;font-size:14px;margin-top:6px!important}.rp-e:empty{display:none}
.rp-f input::placeholder{color:#5A566A;opacity:1;font-weight:400}
.rp-c{display:flex;gap:11px;align-items:flex-start;margin-top:18px;font-size:15px;line-height:1.4;cursor:pointer}.rp-c input{flex:none;width:22px;height:22px;margin:0;accent-color:#5331E8}
.rp-b{display:flex;align-items:center;justify-content:center;width:100%;min-height:58px;margin-top:20px;border:0;border-radius:16px;background:#080611;color:#fff!important;font:800 18px 'Aileron',system-ui,sans-serif;text-decoration:none;cursor:pointer}
.rp-b:hover{background:#5331E8}.rp-b[disabled]{opacity:.6;cursor:wait}
.rp :focus-visible{outline:3px solid #00C4BC;outline-offset:3px}
.rp-n{font-size:13.5px;line-height:1.45;color:#4A4658;margin-top:14px!important}
.rp-hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.rp-s{padding:clamp(56px,7vw,104px) 0}
.rp-s>div>h2,.rp-end h2{font-weight:800;font-size:clamp(36px,5vw,66px);line-height:.96;letter-spacing:-.045em;max-width:820px}
.rp-3{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:40px}
@media(min-width:861px) and (max-width:1100px){.rp-3{grid-template-columns:repeat(2,minmax(0,1fr))}}
.rp-3 article{padding:30px 24px 38px;display:flex;flex-direction:column}
.rp-3 b{font-weight:800;font-size:150px;line-height:.8;letter-spacing:-.06em}.rp-3 h3{font-weight:800;font-size:24px;line-height:1.08;letter-spacing:-.025em;margin-top:26px}
.rp-3 p{margin-top:12px;font-size:17px;line-height:1.5}
.rp-in{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px;margin:32px 0 0;padding:0;list-style:none}
.rp-in li{padding:18px 0;border-top:2px solid #080611;font-size:18px;line-height:1.4}
.rp-end{background:#FFD23F}.rp-end .rp-b{width:auto;display:inline-flex;padding:0 30px}
@media(max-width:860px){.rp-g,.rp-3,.rp-in{grid-template-columns:minmax(0,1fr)}.rp-pages{height:62vw;max-height:390px}.rp-3 b{font-size:110px}.rp-3{margin-inline:-20px}}
</style>`;

function body({ nav, footer }) {
  const countries = WORLD.TOP.map((c) => WORLD.byCode[c]).concat(WORLD.list.filter((c) => !WORLD.TOP.includes(c.code)));
  const opt = (c) => `<option value="${c.code}">${c.name}</option>`;
  const n = WORLD.TOP.length;
  return `<div class="rp"><header style="background:#5331E8">${nav}</header>
<main>
<section class="rp-hero"><div class="rp-w rp-g">
<div><h1>Africa Creator Economy <span>2027</span></h1>
<p class="rp-lead">Four predictions for the year ahead: who will pay African creators, where the selling will happen, why a typical fee may not rise, and how apps will use UGC to win users. Free, 15 pages.</p>
<div class="rp-pages" aria-hidden="true"><img src="/assets/reports/africa-2027-06.webp" alt="" width="794" height="1123"><img src="/assets/reports/africa-2027-04.webp" alt="" width="794" height="1123"><img src="/assets/reports/africa-2027-01.webp" alt="" width="794" height="1123"></div></div>
<div class="rp-card" id="get" tabindex="-1">
<form novalidate method="post">
<h2>Get the free report</h2>
<p class="rp-e" data-top role="alert"></p>
<label class="rp-f"><span>Full name</span><input name="name" autocomplete="name" required maxlength="80"></label>
<label class="rp-f"><span>Email</span><input name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required maxlength="160"></label>
<label class="rp-f"><span>Company or agency</span><input name="company" autocomplete="organization" required maxlength="120" placeholder="Creators: your page or brand name"></label>
<label class="rp-f"><span>Country</span><select name="country" autocomplete="country" required><option value="">Choose your country</option><optgroup label="Popular">${countries.slice(0, n).map(opt).join('')}</optgroup><optgroup label="All countries">${countries.slice(n).map(opt).join('')}</optgroup></select></label>
<label class="rp-f"><span>Industry</span><select name="industry" required><option value="">Choose your industry</option>${INDUSTRIES.map((i) => `<option>${i}</option>`).join('')}</select></label>
<label class="rp-hp" aria-hidden="true">Company site<input name="company_site" tabindex="-1" autocomplete="off"></label>
<label class="rp-c"><input type="checkbox" name="updates"><span>Send me news and offers from Aktivate by email. I can stop this at any time.</span></label>
<button class="rp-b" type="submit">Get the report</button>
<p class="rp-n">We use your details to send the report and to understand who reads it. See our <a href="/privacy/">Privacy Policy</a>.</p>
</form>
<div data-done hidden><h2 tabindex="-1">Your report is ready</h2><p style="margin-top:12px;font-size:17px;line-height:1.5">Your download should start by itself. If it doesn’t, use the button. We’re also emailing you the link, which works for 30 days.</p><a class="rp-b" data-dl href="#get">Download the PDF</a></div>
</div></div></section>

<section class="rp-s"><div class="rp-w"><h2>What we expect in 2027</h2>
<div class="rp-3">
<article style="background:#5331E8;color:#fff"><b style="color:#FFD23F">1</b><h3>Brand deals and selling pull further ahead of ad revenue</h3><p>YouTube doubles its entry bar for new ad earners on 1 February. We look at where the money comes from instead.</p></article>
<article style="background:#00C4BC"><b>2</b><h3>TikTok Shop opens in South Africa first</h3><p>Why we pick it over Kenya, and how to sell from a video until then.</p></article>
<article style="background:#FFD23F"><b>3</b><h3>More creators get hired, but the typical fee stays flat</h3><p>Why repeat work is the way to a raise, and what brands should do about it.</p></article>
<article style="background:#9EB3FF"><b>4</b><h3>UGC at scale becomes how African apps win users</h3><p>Why apps test dozens of creator-made videos, and how to tell if they bring users or just views.</p></article>
</div></div></section>

<section class="rp-s" style="background:#ECEBF2"><div class="rp-w"><h2>Also inside</h2>
<ul class="rp-in"><li>What to do about each prediction, for creators, brands and agencies</li><li>A 90-day plan for creators, brands and agencies</li><li>The 2027 dates to plan around, from YouTube’s new rules to AFCON</li><li>What would prove each prediction wrong, so you can check us in December 2027</li></ul></div></section>

<section class="rp-s rp-end"><div class="rp-w"><h2>Plan your 2027 with it</h2><a class="rp-b" href="#get">Get the free report</a></div></section>
</main>
<script>(function(){
var card=document.getElementById('get'),f=card.querySelector('form'),E=f.elements,btn=f.querySelector('button'),top=f.querySelector('[data-top]'),t0=Date.now(),q=new URLSearchParams(location.search);
var MSG={name:'Enter your name.',email:'Enter a valid email address.',company:'Enter your company or agency name.',country:'Choose your country.',industry:'Choose your industry.'};
try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone,M={'Africa/Lagos':'NG','Africa/Nairobi':'KE','Africa/Accra':'GH','Africa/Johannesburg':'ZA','Africa/Kampala':'UG','Africa/Dar_es_Salaam':'TZ','Africa/Kigali':'RW','Africa/Cairo':'EG','Asia/Manila':'PH','Asia/Jakarta':'ID','America/Sao_Paulo':'BR','Europe/London':'GB'};if(M[tz]&&!E.country.value)E.country.value=M[tz];}catch(e){}
if(q.get('for')==='creators'){E.industry.value='Content creator or influencer';E.company.closest('.rp-f').querySelector('span').textContent='Your page or brand name';E.company.placeholder='For example, @yourname';MSG.company='Enter your page or brand name.';}
if(q.get('link')==='expired')top.textContent='That download link has expired. Fill in the form for a new one.';
function err(n,m){var i=E[n],p=i.closest('.rp-f'),e=p.querySelector('.rp-e');if(!e){e=document.createElement('p');e.className='rp-e';e.id='rp-e-'+n;p.appendChild(e);}e.textContent=m||'';if(m){i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',e.id);}else{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby');}}
function bad(n){var v=E[n].value.trim();return !v||((n==='name'||n==='company')&&v.length<2)||(n==='email'&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(v));}
Object.keys(MSG).forEach(function(n){E[n].addEventListener('input',function(){err(n,'');});});
f.addEventListener('submit',function(ev){ev.preventDefault();top.textContent='';var first=null;
Object.keys(MSG).forEach(function(n){var b=bad(n);err(n,b?MSG[n]:'');if(b&&!first)first=E[n];});if(first){first.focus();return;}
btn.disabled=true;btn.textContent='Getting your report…';
var ref='';try{ref=document.referrer&&new URL(document.referrer).host!==location.host?new URL(document.referrer).host:'';}catch(e){}
fetch(${JSON.stringify(HUB)}+'/api/public/report-leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({report:${JSON.stringify(SLUG)},name:E.name.value,email:E.email.value,country:E.country.value,company:E.company.value,industry:E.industry.value,updates:E.updates.checked,company_site:E.company_site.value,formMs:Date.now()-t0,source:{utm_source:q.get('utm_source')||(q.get('from')?'website-'+q.get('from'):''),utm_medium:q.get('utm_medium')||'',utm_campaign:q.get('utm_campaign')||'',referrer:ref}})})
.then(function(r){return r.json().catch(function(){return {};}).then(function(j){if(!r.ok){var e=new Error(j.error||'Something went wrong. Please try again.');e.field=j.field;throw e;}return j;});})
.then(function(j){var done=card.querySelector('[data-done]');done.querySelector('[data-dl]').href=j.url;f.hidden=true;done.hidden=false;done.querySelector('h2').focus({preventScroll:true});card.scrollIntoView({block:'start'});
try{if(window.gtag)gtag('event','generate_lead',{channel:'report',report:${JSON.stringify(SLUG)}});}catch(e){}
if(window.aktAd)aktAd('report');
location.href=j.url;})
.catch(function(e){btn.disabled=false;btn.textContent='Get the report';if(e.field&&E[e.field]){err(e.field,e.message);E[e.field].focus();}else top.textContent=e instanceof TypeError?'We couldn’t reach our server. Check your connection and try again.':e.message;});
});})();</script>
${footer}</div>`;
}

function build({ OUT, SITE_URL, shell, styles, scripts, nav, footer }) {
  const url = `${SITE_URL}/reports/${SLUG}/`;
  const src = path.join(__dirname, '..', 'src', 'assets', 'reports'), out = path.join(OUT, 'assets', 'reports');
  fs.mkdirSync(out, { recursive: true });
  for (const x of fs.readdirSync(src)) fs.copyFileSync(path.join(src, x), path.join(out, x));
  const title = 'Africa Creator Economy 2027: free report — Aktivate';
  const desc = 'Four predictions for African creators and brands in 2027: brand deals over ads, TikTok Shop in Africa, creator pay and UGC at scale. Free PDF.';
  const doc = shell({ title, desc, url, styles, scripts, ogImage: `${SITE_URL}/assets/reports/africa-2027-og-4.png`, extraHead: CSS, body: body({ nav, footer }) });
  const dir = path.join(OUT, 'reports', SLUG);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), doc);
  console.log('built', `/reports/${SLUG}/`);
  return [url];
}
module.exports = { build };
