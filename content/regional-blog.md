# Regional blog: Brazil, the Philippines and Indonesia

Every Monday the scheduled task "Regional blog drafts" writes one post per market as a Markdown file in
`content/posts/` and commits it to `main`, dated that Wednesday at 10:15 WAT (`date: <YYYY-MM-DD>T10:15:00+01:00`).
The site leaves a post out until its date, and the Blog schedule workflow publishes it then. To stop a post,
delete its file or add `draft: true` before Wednesday. File format: `content/posts/README.md`.

| Market | Language | Tags (required) | Hub | Country pages |
|---|---|---|---|---|
| Brazil | Brazilian Portuguese | `brasil`, plus `for-brands` or `for-creators` | /blog/brasil/ | /br/ (empresas), /br/criadores/ |
| Philippines | English (Filipino context, peso, local platforms) | `philippines`, plus `for-brands` or `for-creators` | /blog/philippines/ | /ph/, /ph/creators/ |
| Indonesia | Bahasa Indonesia (natural, not formal government style) | `indonesia`, plus `for-brands` or `for-creators` | /blog/indonesia/ | /id/, /id/kreator/ |

## Picking the topic

- Alternate audiences week to week per market: one week businesses (SMEs, small brands), next week creators.
- Target one search people in that country actually make, in their language. If `content/keywords/<market>*.csv`
  exists (Ahrefs exports), pick the highest-volume keyword with low difficulty that hasn't been covered yet.
  Otherwise use the seed list below and real search suggestions.
- Never repeat a topic already published or drafted for that market (check the files in content/posts/
  tagged with the market, and the log at the bottom of this file).

Seed topics (use as starting points, then go longer-tail):
- Brazil: quanto cobra um influenciador / microinfluenciador; como fechar publi; mídia kit para influenciador;
  como ganhar dinheiro no TikTok / Instagram; marketing de influência para pequenas empresas; regras de publi
  (CONAR, #publi); microinfluenciador o que é; UGC creator no Brasil; como achar influenciadores na minha cidade.
- Philippines: how much do influencers charge in the Philippines; how to get brand deals; how to earn on TikTok
  in the Philippines; influencer marketing for small business; micro influencers in Manila / Cebu / Davao;
  media kit; UGC creator Philippines; disclosure rules for sponsored posts.
- Indonesia: rate card influencer; cara dapat endorse; cara jadi content creator / influencer; influencer
  marketing untuk UMKM; cara cari influencer untuk bisnis; nano vs micro influencer; menghasilkan uang dari
  TikTok / Instagram; UGC creator Indonesia; aturan iklan dan endorse.

## Writing rules

- 900–1,500 words, practical, written for that country (local currency, cities, platforms, holidays and
  shopping moments such as Black Friday Brasil, 11.11/12.12 sales, Ramadan/Lebaran, Christmas in the Philippines).
- Title with the keyword near the start; a short subtitle; H2 sections; a FAQ section with 3–4 questions at
  the end. Set `seo_title` (≤60 chars) and `seo_description` (≤155 chars), and name the file with a clean slug in the language.
- Facts, numbers and platform rules must come from sources fetched during the run and be linked in the text.
  No invented statistics, quotes, case studies or customers. If you can't verify it, leave it out.
- Be honest about Aktivate in these markets: it is opening there now. Don't claim local brands, local
  creators, local payouts or local checkout. Don't present Nigerian results as local ones (they can be
  mentioned as Aktivate's track record).
- Link naturally to: the country page for the audience (business or creator page above), the rate calculator
  with the right country (/tools/influencer-rate-calculator/?country=BR|PH|ID, add &mode=brand for businesses),
  and the engagement rate calculator (/tools/engagement-rate-calculator/) when relevant. One closing call to
  action, not a hard sell.
- No cover image needed (the blog draws one); don't use photos of real people.

## Log
(the drafts task appends one line per post: date · market · audience · keyword · title · file; lines before 23 Nov 2026 end with a Hashnode draft id)
- 2026-11-16 · Brazil · creators · regras de publi CONAR · Regras de publi do CONAR em 2026: o guia prático para criadores · regras-de-publi-conar-2026.md (rewritten 24 Nov after the move off Hashnode)
- 2026-11-16 · Philippines · businesses · influencer marketing for small business philippines · Influencer Marketing for Small Business in the Philippines: A Practical Guide · influencer-marketing-for-small-business-philippines.md (rewritten 24 Nov after the move off Hashnode)
- 2026-11-16 · Indonesia · creators · cara dapat endorse · Cara Dapat Endorse untuk Kreator Pemula: Panduan Lengkap 2026 · cara-dapat-endorse-kreator-pemula.md (rewritten 24 Nov after the move off Hashnode)
- 2026-11-25 · Brazil · businesses · marketing de influência para pequenas empresas · Marketing de influência para pequenas empresas: como começar com pouco orçamento · marketing-de-influencia-para-pequenas-empresas.md
- 2026-11-25 · Philippines · creators · how to get brand deals philippines · How to Get Brand Deals in the Philippines: A Step-by-Step Guide for Small Creators · how-to-get-brand-deals-in-the-philippines.md
- 2026-11-25 · Indonesia · businesses · cara cari influencer untuk bisnis · Cara Cari Influencer untuk Bisnis: Panduan Praktis buat UMKM · cara-cari-influencer-untuk-bisnis.md
- 2026-12-02 · Brazil · creators · mídia kit para influenciador · Mídia kit para influenciador: o que colocar e como montar o seu em uma tarde · midia-kit-para-influenciador.md
- 2026-12-02 · Philippines · businesses · how much do influencers charge in the philippines · How Much Do Influencers Charge in the Philippines? A Pricing Guide for Small Businesses · how-much-do-influencers-charge-in-the-philippines.md
- 2026-12-02 · Indonesia · creators · cara menghasilkan uang dari tiktok · Cara Menghasilkan Uang dari TikTok di Indonesia: 5 Jalur yang Benar-benar Bisa Dicoba · cara-menghasilkan-uang-dari-tiktok.md
- 2026-12-09 · Brazil · businesses · quanto cobra um influenciador · Quanto cobra um influenciador em 2026? Guia de preços para pequenas empresas · quanto-cobra-um-influenciador.md
- 2026-12-09 · Philippines · creators · how to earn on tiktok in the philippines · How to Earn on TikTok in the Philippines: What Actually Pays in 2026 · how-to-earn-on-tiktok-in-the-philippines.md
- 2026-12-09 · Indonesia · businesses · rate card influencer indonesia · Rate Card Influencer Indonesia 2026: Kisaran Harga dan Cara Bacanya buat UMKM · rate-card-influencer-indonesia.md
- 2026-12-16 · Brazil · creators · como ganhar dinheiro no tiktok · Como ganhar dinheiro no TikTok em 2026: os caminhos que funcionam para criadores brasileiros · como-ganhar-dinheiro-no-tiktok.md
- 2026-12-16 · Philippines · businesses · ugc creator philippines · UGC Creators in the Philippines: How Small Businesses Can Get Content That Actually Sells · ugc-creators-philippines.md
- 2026-12-16 · Indonesia · creators · cara menghasilkan uang dari instagram · Cara Menghasilkan Uang dari Instagram: Panduan Realistis buat Kreator Indonesia · cara-menghasilkan-uang-dari-instagram.md
- 2026-12-23 · Brazil · businesses · como encontrar influenciadores locais · Como encontrar influenciadores locais para o seu negócio, na sua cidade · como-encontrar-influenciadores-locais.md
- 2026-12-23 · Philippines · creators · how to earn money on facebook philippines · How to Earn Money on Facebook in the Philippines: What's Really Open to You in 2026 · how-to-earn-money-on-facebook-philippines.md
- 2026-12-23 · Indonesia · businesses · ugc creator indonesia · UGC Creator untuk UMKM: Cara Dapat Konten Jualan yang Terasa Asli · ugc-creator-indonesia-untuk-umkm.md
- 2026-12-30 · Brazil · creators · como ganhar dinheiro no instagram · Como ganhar dinheiro no Instagram em 2026: o que realmente paga para criadores brasileiros · como-ganhar-dinheiro-no-instagram.md
- 2026-12-30 · Philippines · businesses · micro influencers philippines · Micro Influencers in the Philippines: How Small Businesses Can Find and Work With Them · micro-influencers-philippines.md
- 2026-12-30 · Indonesia · creators · cara jadi content creator · Cara Jadi Content Creator dari Nol: Panduan Realistis buat Pemula di Indonesia · cara-jadi-content-creator-pemula.md
