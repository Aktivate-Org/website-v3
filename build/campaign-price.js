/**
 * The campaign fee goes from $15 to $25 on 4 January 2027, 00:00 Lagos time (same moment as the Hub, src/config.js there).
 * - Prices shown in the visitor's currency switch by themselves in the browser (build/currency.js).
 * - Written-out prices ("$15 per campaign", "US$ 15 por campanha", "US$15 per kampanye") switch in the first build after it.
 * ShopLink's own one-time $15 per business doesn't change.
 */
const fs = require('fs');
const path = require('path');
const SWITCH = '2027-01-04T00:00:00+01:00';
const TEXT = /(US\$ ?|\$)15(<\/b>)?(?= (?:(?:por|per|a) |para publicar a |to post the |untuk memasang )(?:campanha|campaign|kampanye))/g;
const on = (now = Date.now()) => +now >= Date.parse(SWITCH);
const swap = (html) => html.replace(TEXT, (m, sign, b) => sign + '25' + (b || ''));
/** Every built page, once the date has passed. */
function apply(out, now = Date.now()) {
  if (!on(now)) return 0;
  let n = 0;
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (/\.(html|xml)$/.test(e.name)) { const a = fs.readFileSync(f, 'utf8'), b = swap(a); if (a !== b) { fs.writeFileSync(f, b); n++; } } } };
  walk(out);
  console.log(`campaign price: $25 on ${n} pages`);
  return n;
}
module.exports = { SWITCH, on, swap, apply };
