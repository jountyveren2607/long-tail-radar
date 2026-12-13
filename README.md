# Long Tail Radar

**Token Due-Diligence Agent untuk token Solana — grounded di data live CoinGecko.**

Kasih ticker atau alamat kontrak Solana → agent tarik data live dari CoinGecko API,
hitung skor risiko yang transparan, dan tulis memo due-diligence singkat.
Setiap angka di memo bisa dilacak ke sumber datanya. Tidak ada angka karangan:
yang tidak tersedia ditulis "tidak tersedia", bukan ditebak.

Dibangun untuk hackathon **Long Tail: AI Agents with CoinGecko Data**
(Superteam × CoinGecko) — track **AI Agents**.

- **Deadline submit: 15 Desember 2026, 23:59 UTC (16 Des 06:59 WIB)**
- **Hasil: 22 Desember 2026**
- **Track:** https://superteam.fun/earn/listing/long-tail-ai-agents-with-coingecko-data/

## Cara jalanin dari nol

```bash
git clone <repo-url> long-tail-radar
cd long-tail-radar
npm install          # tidak ada dependency — Node stdlib + fetch saja
npm run memo -- grass
```

Input bisa CoinGecko id (`grass`, `bonk`, `jupiter`...) atau alamat kontrak Solana:

```bash
npm run memo -- Grass7B4RdKfBCjTKgSqnXkqjwiGvQyFbuSCUJr3XXjs
```

Simpan memo ke file:

```bash
npm run memo -- grass --out examples/grass-memo.md
```

Butuh **Node.js 20+** (fetch bawaan). Tidak ada dependency lain.

## Cara kerja

1. **Fetch data live** (`src/coingecko.js`)
   - `GET /coins/{id}` — harga, perubahan 24j/7j/30j, market cap, volume 24j,
     FDV, supply, ATH + tanggal ATH, rank, kategori, alamat kontrak Solana.
   - `GET /coins/solana/contract/{address}` — resolve alamat kontrak jadi coin id.
2. **Data pool / likuiditas onchain**
   - Dengan API key: CoinGecko `/onchain` endpoints (`src/coingecko.js`).
   - Tanpa key: endpoint itu demo-blocked (401) — fallback ke
     **GeckoTerminal public API** (gratis, tanpa key) di `src/geckoterminal.js`.
3. **Skor risiko transparan** (`src/score.js`, 0–100, makin tinggi makin berisiko):
   - Likuiditas — volume 24j / market cap
   - Volatilitas — |perubahan harga 7 hari|
   - Umur token — hari sejak ATH pertama (dipakai karena `genesis_date` sering null)
   - Dilusi — circulating / total supply
   - Konsentrasi holder — **tidak tersedia** di CoinGecko maupun GeckoTerminal,
     dilaporkan apa adanya, bukan ditebak (roadmap: Solana RPC / holder API).
4. **Memo markdown** (`src/memo.js`) — metrik + sumber per baris, breakdown skor,
   verdict: `layak diteliti lanjut` / `hati-hati` / `skip`.

Contoh memo nyata (data live 12 Des 2026): [`examples/sample-memo.md`](examples/sample-memo.md)
— GRASS: $0.3316, +35.53% / 7 hari, market cap $243,4 jt, skor risiko 31/100.

## CoinGecko API key (Analyst)

Tanpa key, app jalan penuh pakai **Demo API publik** (`https://api.coingecko.com/api/v3`)
dengan rate limit rendah — client memberi jeda antar call dan memakai call seminimal
mungkin. Key Analyst (500k calls, 500 RPM) membuka endpoint `/onchain` dan limit
lebih tinggi. Cara pasang:

```bash
cp .env.example .env
# isi COINGECKO_API_KEY=... di .env
```

**Jangan pernah commit `.env` atau key apa pun.** `.env` sudah ada di `.gitignore`.
Key dibaca dari env var `COINGECKO_API_KEY` (dikirim sebagai header
`x-cg-demo-api-key`); kalau tidak ada, otomatis fallback ke Demo API.

## Struktur

```
src/
  cli.js           CLI: npm run memo -- <token> [--out file.md]
  coingecko.js     Client CoinGecko (Demo API / dengan key)
  geckoterminal.js Fallback pool/liquidity (public API, tanpa key)
  score.js         Skor risiko transparan dari data live saja
  memo.js          Generator memo markdown
  index.js         Re-export modul
examples/
  sample-memo.md   Memo contoh end-to-end (GRASS, data live)
```

## Status & roadmap

- [x] Scaffold + CoinGecko Demo API + memo end-to-end (12 Des 2026)
- [ ] Uji di 5–10 token long-tail Solana
- [ ] Tukar Analyst key begitu tiba (via `.env`, tanpa ubah kode)
- [ ] Holder concentration via Solana RPC
- [ ] Watchlist + perbandingan se-kategori
- [ ] Demo video max 3 menit

## Catatan

- Proyek ini dibangun baru untuk hackathon ini — bukan submit ulang kode lama.
- Memo bukan saran investasi. Semua angka diambil live dari API yang tercantum.
