# Due-Diligence Memo: michi (MICHI)

**CoinGecko ID:** `michi` | **Rank market cap:** #2001
**Kontrak Solana:** `AywAYdNJnSLSXwKWYxDciPjqGRnwp4iZdQptuuQTpump`
**Kategori:** Solana Ecosystem, Meme, Solana Meme, Cat-Themed, Pump.fun Ecosystem
**Dibuat:** 2026-12-12T12:46:35.564Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## ⚠️ Periksa dulu: token yang dimaksud?

Token hasil resolve (michi, rank #2001, market cap $2,185,058) terlihat kecil / tidak aktif — pastikan ini token yang kamu maksud, bukan token lain dengan ticker sama. Pakai alamat kontrak Solana kalau ragu.

## Ringkasan

michi diperdagangkan di $0.002187 (-0.17% / 24j, +13.97% / 7 hari), dengan market cap $2,185,058 dan volume 24j $25,404. Skor risiko: **52/100** — verdict: **hati-hati**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.002187 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | -0.17% | CoinGecko market_data |
| Perubahan 7 hari | +13.97% | CoinGecko market_data |
| Perubahan 30 hari | -8.28% | CoinGecko market_data |
| Market cap | $2,185,058 | CoinGecko market_data |
| Volume 24j | $25,404 | CoinGecko market_data |
| Fully diluted valuation | $2,185,058 | CoinGecko market_data |
| Circulating / total / max supply | 999,999,999 / 999,999,999 / 1,000,000,000 | CoinGecko market_data |
| ATH | $0.0049 pada 2026-08-25 (-55.70% dari ATH) | CoinGecko market_data |
| Rank market cap | #2001 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** MICHI / SOL (`22FSz9QP7dS1PvrJKuHr16ymghZP92xPu3Bj7uuzu2bG`)
- **Reserve pool:** $100,608.51
- **Volume pool 24j:** $804 (vs volume total $25,404 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2026-03-10T21:04:42Z
- **Transaksi pool 24j:** 12 beli / 31 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 1.16% volume/market-cap 24j | 30/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | 13.97% dalam 7 hari | 15/35 | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. |
| Umur token | ~108 hari sejak ATH pertama (2026-08-25) | 10/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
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
