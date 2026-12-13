# Due-Diligence Memo: Nosana (NOS)

**CoinGecko ID:** `nosana` | **Rank market cap:** #554
**Kontrak Solana:** `nosXBVoaCTtYdLvKY6Csb4AC8JCdQKKAaWYtx2ZMoo7`
**Kategori:** Artificial Intelligence (AI), Solana Ecosystem, DePIN
**Dibuat:** 2026-12-12T06:48:43.741Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## Ringkasan

Nosana diperdagangkan di $0.278527 (-1.21% / 24j, +9.73% / 7 hari), dengan market cap $27,852,582 dan volume 24j $165,088. Skor risiko: **33/100** — verdict: **layak diteliti lanjut**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.278527 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | -1.21% | CoinGecko market_data |
| Perubahan 7 hari | +9.73% | CoinGecko market_data |
| Perubahan 30 hari | -28.86% | CoinGecko market_data |
| Market cap | $27,852,582 | CoinGecko market_data |
| Volume 24j | $165,088 | CoinGecko market_data |
| Fully diluted valuation | $27,852,582 | CoinGecko market_data |
| Circulating / total / max supply | 99,999,700.237 / 99,999,700.237 / 100,000,000 | CoinGecko market_data |
| ATH | $7.83 pada 2024-03-06 (-96.44% dari ATH) | CoinGecko market_data |
| Rank market cap | #554 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** NOS / USDC (`3GkFzURGWNWyErnjQvnkZpgcLnNocjnRwvMYXiVDiVQk`)
- **Reserve pool:** $504,948.57
- **Volume pool 24j:** $23,771 (vs volume total $165,088 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2025-11-24T12:27:24Z
- **Transaksi pool 24j:** 182 beli / 235 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 0.59% volume/market-cap 24j | 30/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 9.73% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~1010 hari sejak ATH pertama (2024-03-06) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 100.0% supply beredar dari total supply | 0/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 33/100** (dinormalisasi dari 105 poin maksimum faktor yang tersedia).

## Verdict

**LAYAK DITELITI LANJUT**

Profil risiko relatif rendah dari data yang tersedia. Tetap perlu riset lanjutan (tim, tokenomics unlock schedule, audit) sebelum keputusan apa pun.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
