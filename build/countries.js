/* Every country people can sign up from, with its international dialling code. Shared by the browser
   (window.WORLD) and the server (require). Names come from the browser/Node's own country names (Intl).
   The markets Aktivate serves today are listed first in pickers (see TOP). */
(function (g) {
  const DIAL = 'AF93 AL355 DZ213 AS1684 AD376 AO244 AI1264 AG1268 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BH973 BD880 BB1246 BY375 BE32 BZ501 BJ229 BM1441 BT975 BO591 BA387 BW267 BR55 VG1284 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1345 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1767 DO1809 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GG44 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IM44 IL972 IT39 JM1876 JP81 JE44 JO962 KZ7 KE254 KI686 XK383 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 MX52 FM691 MD373 MC377 MN976 ME382 MS1664 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 KP850 MK389 MP1670 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1 QA974 RE262 RO40 RU7 RW250 KN1869 LC1758 VC1784 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SX1721 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TO676 TT1868 TN216 TR90 TM993 TC1649 TV688 UG256 UA380 AE971 GB44 US1 UY598 UZ998 VU678 VA39 VE58 VN84 VI1340 EH212 YE967 ZM260 ZW263';
  const TOP = ['NG', 'KE', 'GH', 'ZA', 'BR', 'PH', 'ID'];
  let names = null;
  try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) { /* old browser: codes only */ }
  const list = DIAL.split(' ').map((x) => {
    const code = x.slice(0, 2), dial = '+' + x.slice(2);
    let name = code; try { if (names) name = names.of(code) || code; } catch (e) {}
    if (code === 'XK') name = 'Kosovo';
    return { code, name, dial };
  }).sort((a, b) => a.name.localeCompare(b.name));
  const byCode = {}; list.forEach((c) => { byCode[c.code] = c; });
  const flag = (code) => String.fromCodePoint(...code.split('').map((ch) => 127397 + ch.charCodeAt(0)));
  // turn what someone typed into +<country code><number>; null when it can't be a real number
  const KEEP_ZERO = { IT: 1, SM: 1, VA: 1 }; // the leading 0 is part of the number here
  function e164(code, raw) {
    const c = byCode[code]; if (!c) return null;
    let d = String(raw || '').trim();
    const intl = d.startsWith('+') || d.startsWith('00');
    d = d.replace(/\D/g, ''); if (d.startsWith('00')) d = d.slice(2);
    const dial = c.dial.slice(1);
    if (intl) { /* already international: keep as typed */ }
    else if (d.startsWith(dial) && d.length > dial.length + 6) { /* typed with the country code but no + */ }
    else if (dial.length === 4 && dial[0] === '1' && d.length === 10 && d.startsWith(dial.slice(1))) d = '1' + d; // Caribbean: area code typed
    else { if (d.startsWith('0') && !KEEP_ZERO[code]) d = d.replace(/^0+/, ''); d = dial + d; }
    if (d.length < 8 || d.length > 15 || /^(\d)\1+$/.test(d.slice(dial.length))) return null;
    return '+' + d;
  }
  // guess the visitor's country from their time zone (browser only)
  const TZ = { 'Africa/Lagos': 'NG', 'Africa/Nairobi': 'KE', 'Africa/Accra': 'GH', 'Africa/Johannesburg': 'ZA', 'Asia/Manila': 'PH', 'Asia/Jakarta': 'ID', 'Asia/Makassar': 'ID', 'Asia/Jayapura': 'ID', 'Asia/Pontianak': 'ID', 'America/Sao_Paulo': 'BR', 'Europe/London': 'GB', 'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US', 'America/Toronto': 'CA', 'Africa/Kampala': 'UG', 'Africa/Dar_es_Salaam': 'TZ', 'Africa/Kigali': 'RW', 'Africa/Cairo': 'EG', 'Asia/Dubai': 'AE', 'Asia/Kolkata': 'IN', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE', 'Australia/Sydney': 'AU', 'America/Bogota': 'CO', 'America/Mexico_City': 'MX' };
  function guess() { try { const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; if (TZ[tz]) return TZ[tz]; if (/^America\/(Bahia|Fortaleza|Recife|Belem|Manaus|Maceio|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Santarem)$/.test(tz)) return 'BR'; } catch (e) {} return 'NG'; }
  // <option>s for a <select>: Aktivate's markets first, then everyone else A–Z
  function options(selected) {
    const o = (c) => `<option value="${c.code}"${c.code === selected ? ' selected' : ''}>${flag(c.code)} ${c.name} (${c.dial})</option>`;
    return `<optgroup label="Popular">${TOP.map((k) => o(byCode[k])).join('')}</optgroup><optgroup label="All countries">${list.filter((c) => !TOP.includes(c.code)).map(o).join('')}</optgroup>`;
  }
  const WORLD = { list, byCode, TOP, e164, guess, options, flag, has: (code) => !!byCode[code] };
  if (typeof module !== 'undefined' && module.exports) module.exports = WORLD; else g.WORLD = WORLD;
})(typeof window !== 'undefined' ? window : globalThis);
