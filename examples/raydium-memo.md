# Due-Diligence Memo: Raydium (RAY)

**CoinGecko ID:** `raydium` | **Rank market cap:** #115
**Kontrak Solana:** `4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R`
**Kategori:** Decentralized Exchange (DEX), Exchange-based Tokens, Decentralized Finance (DeFi), Yield Farming, Automated Market Maker (AMM), Perpetuals, Solana Ecosystem, Launchpad, GMCI DeFi Index, GMCI Index
**Dibuat:** 2026-12-12T06:46:07.303Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Raydium diperdagangkan di $1.15 (-0.66% / 24j, +5.06% / 7 hari), dengan market cap $309,556,721 dan volume 24j $15,027,476. Skor risiko: **26/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $1.15 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | -0.66% | CoinGecko market_data |
| Perubahan 7 hari | +5.06% | CoinGecko market_data |
| Perubahan 30 hari | -28.03% | CoinGecko market_data |
| Market cap | $309,556,721 | CoinGecko market_data |
| Volume 24j | $15,027,476 | CoinGecko market_data |
| Fully diluted valuation | $636,099,511 | CoinGecko market_data |
| Circulating / total / max supply | 270,088,442.859 / 554,997,242.614 / 555,000,000 | CoinGecko market_data |
| ATH | $16.83 pada 2021-09-12 (-93.19% dari ATH) | CoinGecko market_data |
| Rank market cap | #115 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** RAY / USDC (`6UmmUiYoBjSrhakAobJw8BvkmJtDVxaeBtbt7rxWo1mg`)
- **Reserve pool:** $5,238,223.55
- **Volume pool 24j:** $344,272 (vs volume total $15,027,476 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2026-05-01T00:00:01Z
- **Transaksi pool 24j:** 3738 beli / 1393 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 4.85% volume/market-cap 24j | 15/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 5.06% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~1916 hari sejak ATH pertama (2021-09-12) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 48.7% supply beredar dari total supply | 7/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 26/100** (dinormalisasi dari 105 poin maksimum faktor yang tersedia).

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
