# Due-Diligence Memo: CatWifHat (CATWIF)

**CoinGecko ID:** `catwifhat-3` | **Rank market cap:** #6999
**Kontrak Solana:** `Avb1PBRudW7uUV9MqTUqfZ3EZTDvNkKS63W3wyPseudf`
**Kategori:** Solana Ecosystem, Meme, Solana Meme, Cat-Themed
**Dibuat:** 2026-12-12T12:48:27.654Z | **Sumber data:** CoinGecko Demo (tanpa key) API + GeckoTerminal (pool)

## ⚠️ Periksa dulu: token yang dimaksud?

Token hasil resolve (CatWifHat, rank #6999, market cap $38,466) terlihat kecil / tidak aktif — pastikan ini token yang kamu maksud, bukan token lain dengan ticker sama. Pakai alamat kontrak Solana kalau ragu.

## Ringkasan

CatWifHat diperdagangkan di $0.000043 (tidak tersedia / 24j, tidak tersedia / 7 hari), dengan market cap $38,466 dan volume 24j $0. Skor risiko: **63/100** — verdict: **skip**.

## Metrik kunci (semua dari CoinGecko, live)

| Metrik | Nilai | Sumber |
|---|---|---|
| Harga | $0.000043 | CoinGecko /coins/{id} market_data |
| Perubahan 24j | tidak tersedia | CoinGecko market_data |
| Perubahan 7 hari | tidak tersedia | CoinGecko market_data |
| Perubahan 30 hari | -27.07% | CoinGecko market_data |
| Market cap | $38,466 | CoinGecko market_data |
| Volume 24j | $0 | CoinGecko market_data |
| Fully diluted valuation | $38,466 | CoinGecko market_data |
| Circulating / total / max supply | 899,416,992.032 / 899,415,121.646 / 1,000,000,000 | CoinGecko market_data |
| ATH | $0.0085 pada 2024-04-08 (-99.49% dari ATH) | CoinGecko market_data |
| Rank market cap | #6999 | CoinGecko |

## Likuiditas onchain (pool)

- **Pool utama:** CatWif / SOL (`J37wzATp3rvAh1y1tq3Y4M3c9Rg1LJSA4YDDXBm9t3x2`)
- **Reserve pool:** $38,895.79
- **Volume pool 24j:** $0 (vs volume total $0 — sebagian besar volume ada di CEX)
- **Pool dibuat:** 2024-03-28T03:46:00Z
- **Transaksi pool 24j:** 0 beli / 0 jual
- **Sumber:** GeckoTerminal public API (api.geckoterminal.com)

## Skor risiko (transparan, 0-100 — makin tinggi makin berisiko)

| Faktor | Nilai | Skor | Catatan |
|---|---|---|---|
| Likuiditas | 0.00% volume/market-cap 24j | 45/45 | volume 24j dibagi market cap (CoinGecko market_data). >=5% = dalam. |
| Volatilitas (7 hari) | tidak tersedia (imputasi hati-hati — lihat catatan) | 21/35 * | |perubahan harga 7 hari| (CoinGecko market_data). >50% = sangat volatil. *Data tidak tersedia — dihitung dengan imputasi hati-hati 60% dari maksimum (21/35), bukan data asli. |
| Umur token | ~977 hari sejak ATH pertama (2024-04-08) | 0/15 | Umur diukur dari tanggal ATH (CoinGecko) karena genesis_date sering null. Token <90 hari = lebih berisiko. |
| Dilusi / unlock | 100.0% supply beredar dari total supply | 0/10 | circulating / total supply (CoinGecko market_data). <25% beredar = tekanan unlock besar. |
| Konsentrasi holder | tidak tersedia | — | TIDAK TERSEDIA: CoinGecko Demo API tidak punya endpoint top-holders, dan GeckoTerminal juga tidak menyediakannya. Bukan ditebak — butuh Solana RPC / holder API (roadmap). |

**Total: 63/100** (dari 105 poin maksimum — penyebut tetap 105 walau ada faktor yang datanya hilang, jadi skor tetap sebanding). **Kelengkapan data: 3/4 faktor tersedia** — imputasi hati-hati dipakai untuk: Volatilitas (7 hari).

## Verdict

**SKIP**

Profil risiko tinggi dari data yang tersedia. Alasan utama ada di faktor dengan skor tertinggi di atas.

## Yang belum bisa dicek (jujur, bukan ditebak)

- **Konsentrasi holder / top holders:** tidak tersedia di CoinGecko Demo API maupun GeckoTerminal. Butuh Solana RPC / holder API (roadmap).
- **Faktor dengan imputasi hati-hati (3/4 faktor tersedia):** Volatilitas (7 hari) — datanya tidak tersedia di API, jadi dihitung 60% dari maksimum dan ditandai di tabel skor. Verdict tidak membalik hanya karena satu datapoint hilang, tapi angka ini bukan data asli.
- **Endpoint CoinGecko /onchain:** demo-blocked (401 tanpa API key, terverifikasi 2026-12-12). Data pool di atas berasal dari GeckoTerminal publik sebagai fallback. Dengan CoinGecko Analyst key, data pool akan diambil langsung dari CoinGecko /onchain.

---
*Memo ini bukan saran investasi. Semua angka diambil live dari API yang tercantum; periksa ulang sebelum mengambil keputusan.*
