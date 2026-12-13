# Due-Diligence Memo: Slerf (SLERF)

**CoinGecko ID:** `slerf-2` | **Rank market cap:** #2419
**Kontrak Solana:** `9999FVbjHioTcoJpoBiSjpxHW6xEn3witVuXKqBh2RFQ`
**Kategori:** Solana Ecosystem, Meme
**Dibuat:** 2026-12-12T12:46:06.156Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## ⚠️ Periksa dulu: token yang dimaksud?

Token hasil resolve (Slerf, rank #2419, market cap $1,329,136) terlihat kecil / tidak aktif — pastikan ini token yang kamu maksud, bukan token lain dengan ticker sama. Pakai alamat kontrak Solana kalau ragu.

## Ringkasan

Slerf diperdagangkan di $0.001329 (+0.92% / 24j, -0.70% / 7 hari), dengan market cap $1,329,136 dan volume 24j $657. Skor risiko: **52/100** — verdict: **hati-hati**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.001329 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | +0.92% | CoinGecko market_data |
| Perubahan 7 hari | -0.70% | CoinGecko market_data |
| Perubahan 30 hari | -23.44% | CoinGecko market_data |
| Market cap | $1,329,136 | CoinGecko market_data |
| Volume 24j | $657 | CoinGecko market_data |
| Fully diluted valuation | $1,329,136 | CoinGecko market_data |
| Circulating / total / max supply | 999,988,685.329 / 999,988,685.329 / 1,000,000,000 | CoinGecko market_data |
| ATH | $0.0209 pada 2025-10-22 (-93.64% dari ATH) | CoinGecko market_data |
| Rank market cap | #2419 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** SLERF / USDC (`8yswq8vqEDeTrN2Ez1Bdq2hRekzvFZgMxrdfUKVaNBtQ`)
- **Reserve pool:** $132,200.47
- **Volume pool 24j:** $654 (vs volume total $657 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2026-05-01T00:05:09Z
- **Transaksi pool 24j:** 81 beli / 71 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 0.05% volume/market-cap 24j | 45/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | -0.70% dalam 7 hari | 5/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~415 hari sejak ATH pertama (2025-10-22) | 5/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 100.0% supply beredar dari total supply | 0/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 52/100** (dinormalisasi dari 105 poin maksimum faktor yang tersedia).

## Verdict

**HATI-HATI**

Ada sinyal campuran: sebagian faktor terlihat sehat, sebagian berisiko. Jangan buru-buru — cek faktor berisiko di atas dan riset lanjutan sebelum memutuskan.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
