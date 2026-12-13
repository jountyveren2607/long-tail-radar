# Due-Diligence Memo: Jupiter Project (JUP)

**CoinGecko ID:** `jupiter` | **Rank market cap:** #4840
**Kontrak Solana:** `tidak tersedia`
**Kategori:** Communication, BNB Chain Ecosystem, Ethereum Ecosystem
**Dibuat:** 2026-12-12T06:51:23.836Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## ⚠️ Periksa dulu: token yang dimaksud?

Hasil pencarian teratas untuk "jupiter" adalah Jupiter (JUP, id `jupiter-exchange-solana`, rank #82), bukan Jupiter Project (id `jupiter`) yang dipakai memo ini. Cek dulu — kemungkinan kamu memaksudkan token yang satunya.

## Ringkasan

Jupiter Project diperdagangkan di $0.000142 (+13.29% / 24j, +17.11% / 7 hari), dengan market cap $142,452 dan volume 24j $17,518. Skor risiko: **19/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.000142 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | +13.29% | CoinGecko market_data |
| Perubahan 7 hari | +17.11% | CoinGecko market_data |
| Perubahan 30 hari | -38.89% | CoinGecko market_data |
| Market cap | $142,452 | CoinGecko market_data |
| Volume 24j | $17,518 | CoinGecko market_data |
| Fully diluted valuation | $142,452 | CoinGecko market_data |
| Circulating / total / max supply | 1,000,000,000 / 1,000,000,000 / tidak tersedia | CoinGecko market_data |
| ATH | $0.129 pada 2021-03-22 (-99.89% dari ATH) | CoinGecko market_data |
| Rank market cap | #4840 | CoinGecko |

## Likuiditas onchain (pool)

- Data pool tidak tersedia (GeckoTerminal tidak menemukan pool untuk token ini, atau CoinGecko /onchain butuh API key — lihat catatan di bawah).

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 12.30% volume/market-cap 24j | 5/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 17.11% dalam 7 hari | 15/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~2091 hari sejak ATH pertama (2021-03-22) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 100.0% supply beredar dari total supply | 0/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 19/100** (dinormalisasi dari 105 poin maksimum faktor yang tersedia).

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
