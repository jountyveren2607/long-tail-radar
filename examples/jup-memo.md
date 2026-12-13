# Due-Diligence Memo: Jupiter (JUP)

**CoinGecko ID:** `jupiter-exchange-solana` | **Rank market cap:** #82
**Kontrak Solana:** `JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN`
**Kategori:** Decentralized Exchange (DEX), Exchange-based Tokens, Decentralized Finance (DeFi), Perpetuals, Solana Ecosystem, Launchpad, GMCI DeFi Index, Dex Aggregator, GMCI Index, Made in USA, Unichain Ecosystem
**Dibuat:** 2026-12-12T06:50:08.587Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Jupiter diperdagangkan di $0.197505 (+3.68% / 24j, +3.18% / 7 hari), dengan market cap $655,556,546 dan volume 24j $37,527,423. Skor risiko: **16/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.197505 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | +3.68% | CoinGecko market_data |
| Perubahan 7 hari | +3.18% | CoinGecko market_data |
| Perubahan 30 hari | -22.40% | CoinGecko market_data |
| Market cap | $655,556,546 | CoinGecko market_data |
| Volume 24j | $37,527,423 | CoinGecko market_data |
| Fully diluted valuation | $1,355,104,359 | CoinGecko market_data |
| Circulating / total / max supply | 3,319,369,204.37 / 6,861,485,413.717 / 10,000,000,000 | CoinGecko market_data |
| ATH | $2 pada 2024-01-31 (-90.12% dari ATH) | CoinGecko market_data |
| Rank market cap | #82 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** JUP / SOL (`C8Gr6AUuq9hEdSYJzoEpNcdjpojPZwqG5MtQbeouNNwg`)
- **Reserve pool:** $1,364,543.91
- **Volume pool 24j:** $941,302 (vs volume total $37,527,423 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2024-03-19T03:11:43Z
- **Transaksi pool 24j:** 717 beli / 525 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 5.72% volume/market-cap 24j | 5/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 3.18% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~1045 hari sejak ATH pertama (2024-01-31) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 48.4% supply beredar dari total supply | 7/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 16/100** (dinormalisasi dari 105 poin maksimum faktor yang tersedia).

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
