# Due-Diligence Memo: Drift Protocol (DRIFT)

**CoinGecko ID:** `drift-protocol` | **Rank market cap:** #1423
**Kontrak Solana:** `DriFtupJYLTosbwoN8koMbEYSx54aFAVLddWsbksjwg7`
**Kategori:** Decentralized Finance (DeFi), Derivatives, Prediction Markets, Perpetuals, Solana Ecosystem, Binance Alpha Spotlight, Governance
**Dibuat:** 2026-12-12T06:50:30.072Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Drift Protocol diperdagangkan di $0.00699 (-0.68% / 24j, -0.21% / 7 hari), dengan market cap $5,131,292 dan volume 24j $2,328,508. Skor risiko: **12/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.00699 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | -0.68% | CoinGecko market_data |
| Perubahan 7 hari | -0.21% | CoinGecko market_data |
| Perubahan 30 hari | -38.51% | CoinGecko market_data |
| Market cap | $5,131,292 | CoinGecko market_data |
| Volume 24j | $2,328,508 | CoinGecko market_data |
| Fully diluted valuation | $6,989,966 | CoinGecko market_data |
| Circulating / total / max supply | 734,094,012.567 / 1,000,000,000 / 1,000,000,000 | CoinGecko market_data |
| ATH | $2.6 pada 2024-11-08 (-99.73% dari ATH) | CoinGecko market_data |
| Rank market cap | #1423 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** DRIFT / SOL (`9kx6CHCKtGqDYMq4KPhpxFCZorgJZDFXT9a5iJx9S1Ab`)
- **Reserve pool:** $2,187.13
- **Volume pool 24j:** $6,742 (vs volume total $2,328,508 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2024-05-16T05:57:43Z
- **Transaksi pool 24j:** 380 beli / 441 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 45.38% volume/market-cap 24j | 5/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | -0.21% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~763 hari sejak ATH pertama (2024-11-08) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 73.4% supply beredar dari total supply | 3/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 12/100** (dinormalisasi dari 105 poin maksimum faktor yang tersedia).

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
