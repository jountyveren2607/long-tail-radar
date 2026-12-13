# Due-Diligence Memo: Peanut the Squirrel (PNUT)

**CoinGecko ID:** `peanut-the-squirrel` | **Rank market cap:** #646
**Kontrak Solana:** `2qEHjDLDLbuBgRYvsxhc5D6uDWAivNFZGan56P1tpump`
**Kategori:** Solana Ecosystem, Meme, Solana Meme, Pump.fun Ecosystem, Zoo-Themed, Memorial Themed
**Dibuat:** 2026-12-13T00:46:14.976Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Peanut the Squirrel diperdagangkan di $0.022763 (-1.63% / 24j, +4.33% / 7 hari), dengan market cap $22,759,480 dan volume 24j $5,012,142. Skor risiko: **19/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.022763 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | -1.63% | CoinGecko market_data |
| Perubahan 7 hari | +4.33% | CoinGecko market_data |
| Perubahan 30 hari | -29.60% | CoinGecko market_data |
| Market cap | $22,759,480 | CoinGecko market_data |
| Volume 24j | $5,012,142 | CoinGecko market_data |
| Fully diluted valuation | $22,759,480 | CoinGecko market_data |
| Circulating / total / max supply | 999,840,523.701 / 999,840,523.701 / 1,000,000,000 | CoinGecko market_data |
| ATH | $2.44 pada 2024-11-13 (-99.07% dari ATH) | CoinGecko market_data |
| Rank market cap | #646 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** Pnut / SOL (`4AZRPNEfCJ7iw28rJu5aUyeQhYcvdcNm8cswyL51AY9i`)
- **Reserve pool:** $1,686,739.46
- **Volume pool 24j:** $141,171 (vs volume total $5,012,142 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2024-10-31T15:06:47Z
- **Transaksi pool 24j:** 391 beli / 626 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 22.02% volume/market-cap 24j | 15/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. Turnover >20% = ekstrem (kemungkinan wash trading / event luar biasa), bukan likuiditas sehat — skor minimal 15. |
| Volatilitas (7 hari) | 4.33% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~759 hari sejak ATH pertama (2024-11-13) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 100.0% supply beredar dari total supply | 0/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 19/100** (dari 105 poin maksimum — penyebut tetap 105 walau ada faktor yang datanya hilang, jadi skor tetap sebanding). **Kelengkapan data: 4/4 faktor tersedia**.

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
