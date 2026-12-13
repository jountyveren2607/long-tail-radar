# Due-Diligence Memo: Bonk (BONK)

**CoinGecko ID:** `bonk` | **Rank market cap:** #157
**Kontrak Solana:** `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`
**Kategori:** BNB Chain Ecosystem, Solana Ecosystem, Polygon Ecosystem, Meme, Arbitrum Ecosystem, Ethereum Ecosystem, Aptos Ecosystem, Dog-Themed, Solana Meme, Neon Ecosystem, GMCI Meme Index, GMCI Index, Made in USA, Unichain Ecosystem, Coinbase 50 Index, 4chan-Themed
**Dibuat:** 2026-12-12T12:48:53.682Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Bonk diperdagangkan di $0.000002 (+0.84% / 24j, +9.70% / 7 hari), dengan market cap $165,568,927 dan volume 24j $12,337,579. Skor risiko: **10/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.000002 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | +0.84% | CoinGecko market_data |
| Perubahan 7 hari | +9.70% | CoinGecko market_data |
| Perubahan 30 hari | -29.32% | CoinGecko market_data |
| Market cap | $165,568,927 | CoinGecko market_data |
| Volume 24j | $12,337,579 | CoinGecko market_data |
| Fully diluted valuation | $165,568,927 | CoinGecko market_data |
| Circulating / total / max supply | 87,994,253,719,639.61 / 87,994,253,719,639.61 / 87,995,282,867,000.55 | CoinGecko market_data |
| ATH | $0.0001 pada 2024-11-19 (-96.77% dari ATH) | CoinGecko market_data |
| Rank market cap | #157 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** Bonk / SOL (`5zpyutJu9ee6jFymDGoK7F6S5Kczqtc9FomP3ueKuyA9`)
- **Reserve pool:** $181,728.25
- **Volume pool 24j:** $87,292 (vs volume total $12,337,579 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2026-05-01 (tanggal default indexing GeckoTerminal — belum tentu tanggal pool dibuat)
- **Transaksi pool 24j:** 3056 beli / 3803 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 7.45% volume/market-cap 24j | 5/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 9.70% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~752 hari sejak ATH pertama (2024-11-19) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 100.0% supply beredar dari total supply | 0/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 10/100** (dari 105 poin maksimum — penyebut tetap 105 walau ada faktor yang datanya hilang, jadi skor tetap sebanding). **Kelengkapan data: 4/4 faktor tersedia**.

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
