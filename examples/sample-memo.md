# Due-Diligence Memo: Grass (GRASS)

**CoinGecko ID:** `grass` | **Rank market cap:** #125
**Kontrak Solana:** `Grass7B4RdKfBCjTKgSqnXkqjwiGvQyFbuSCUJr3XXjs`
**Kategori:** Artificial Intelligence (AI), Solana Ecosystem, DePIN, Polychain Capital Portfolio, Binance Alpha Spotlight
**Dibuat:** 2026-12-12T00:46:34.301Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Grass diperdagangkan di $0.331107 (+10.41% / 24j, +35.33% / 7 hari), dengan market cap $243,006,250 dan volume 24j $18,804,661. Skor risiko: **31/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.331107 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | +10.41% | CoinGecko market_data |
| Perubahan 7 hari | +35.33% | CoinGecko market_data |
| Perubahan 30 hari | -26.93% | CoinGecko market_data |
| Market cap | $243,006,250 | CoinGecko market_data |
| Volume 24j | $18,804,661 | CoinGecko market_data |
| Fully diluted valuation | $331,106,608 | CoinGecko market_data |
| Circulating / total / max supply | 733,921,476 / 1,000,000,000 / 1,000,000,000 | CoinGecko market_data |
| ATH | $3.89 pada 2024-11-08 (-91.49% dari ATH) | CoinGecko market_data |
| Rank market cap | #125 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** GRASS / SOL (`6ScK5vYV7tbe8rR6Sc8gJwDzKkotNjRFzCe6YCw8Nfkg`)
- **Reserve pool:** $79,000.01
- **Volume pool 24j:** $165,773 (vs volume total $18,804,661 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2026-05-01T00:06:28Z
- **Transaksi pool 24j:** 2002 beli / 1937 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 7.74% volume/market-cap 24j | 5/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 35.33% dalam 7 hari | 25/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~763 hari sejak ATH pertama (2024-11-08) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 73.4% supply beredar dari total supply | 3/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 31/100** (dinormalisasi dari 105 poin maksimum faktor yang tersedia).

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
