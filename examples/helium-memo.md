# Due-Diligence Memo: Helium (HNT)

**CoinGecko ID:** `helium` | **Rank market cap:** #443
**Kontrak Solana:** `hntyVP6YFm1Hg25TN9WGLqM12b8TQmcknKrdu1oxWux`
**Kategori:** Communication, Internet of Things (IOT), Smart Contract Platform, Solana Ecosystem, DePIN, Multicoin Capital Portfolio, Proof of Stake (PoS), Alameda Research Portfolio, Pantera Capital Portfolio, Andreessen Horowitz (a16z) Portfolio, Made in USA, Coinbase 50 Index
**Dibuat:** 2026-12-12T06:48:21.808Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Helium diperdagangkan di $0.183771 (+1.53% / 24j, -0.24% / 7 hari), dengan market cap $38,139,500 dan volume 24j $1,522,672. Skor risiko: **19/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.183771 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | +1.53% | CoinGecko market_data |
| Perubahan 7 hari | -0.24% | CoinGecko market_data |
| Perubahan 30 hari | -26.47% | CoinGecko market_data |
| Market cap | $38,139,500 | CoinGecko market_data |
| Volume 24j | $1,522,672 | CoinGecko market_data |
| Fully diluted valuation | $38,139,500 | CoinGecko market_data |
| Circulating / total / max supply | 207,538,290.866 / 207,538,290.866 / 223,000,000 | CoinGecko market_data |
| ATH | $54.88 pada 2021-11-12 (-99.67% dari ATH) | CoinGecko market_data |
| Rank market cap | #443 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** HNT / SOL (`91axdGmMoqQQg2MPUXKxT3bdqX4p2RMLXqZSQgXn2JpM`)
- **Reserve pool:** $185,148.03
- **Volume pool 24j:** $61,501 (vs volume total $1,522,672 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2023-04-22T17:40:01Z
- **Transaksi pool 24j:** 1118 beli / 863 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 3.99% volume/market-cap 24j | 15/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | -0.24% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~1855 hari sejak ATH pertama (2021-11-12) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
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
