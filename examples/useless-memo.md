# Due-Diligence Memo: Useless Coin (USELESS)

**CoinGecko ID:** `useless-3` | **Rank market cap:** #269
**Kontrak Solana:** `Dz9mQ9NzkBcCsuGPFJ3r1bS4wgqKMHBPiVuniW8Mbonk`
**Kategori:** BNB Chain Ecosystem, Solana Ecosystem, Meme, Solana Meme, BONK.fun Ecosystem
**Dibuat:** 2026-12-13T00:46:30.392Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Useless Coin diperdagangkan di $0.078309 (+2.67% / 24j, +6.23% / 7 hari), dengan market cap $78,304,570 dan volume 24j $5,375,642. Skor risiko: **14/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.078309 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | +2.67% | CoinGecko market_data |
| Perubahan 7 hari | +6.23% | CoinGecko market_data |
| Perubahan 30 hari | -40.78% | CoinGecko market_data |
| Market cap | $78,304,570 | CoinGecko market_data |
| Volume 24j | $5,375,642 | CoinGecko market_data |
| Fully diluted valuation | $78,304,570 | CoinGecko market_data |
| Circulating / total / max supply | 999,940,362.02 / 999,940,362.02 / 1,000,000,000 | CoinGecko market_data |
| ATH | $0.4346 pada 2025-10-14 (-81.98% dari ATH) | CoinGecko market_data |
| Rank market cap | #269 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** USELESS / SOL (`Q2sPHPdUWFMg7M7wwrQKLrn619cAucfRsmhVJffodSp`)
- **Reserve pool:** $2,202,048.92
- **Volume pool 24j:** $321,631 (vs volume total $5,375,642 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2026-05-01T00:03:14Z
- **Transaksi pool 24j:** 1221 beli / 1217 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 6.87% volume/market-cap 24j | 5/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 6.23% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~424 hari sejak ATH pertama (2025-10-14) | 5/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 100.0% supply beredar dari total supply | 0/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 14/100** (dari 105 poin maksimum — penyebut tetap 105 walau ada faktor yang datanya hilang, jadi skor tetap sebanding). **Kelengkapan data: 4/4 faktor tersedia**.

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
