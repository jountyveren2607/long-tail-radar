# Naskah Demo 3 Menit — Long Tail Radar

Siap rekam Senin 14 Des. Narasi dalam bahasa Inggris (buat juri Superteam × CoinGecko),
total ±170 detik kalau dibaca santai. Perintah dan file yang disebut semuanya sudah
ada dan sudah teruji live — tidak ada yang perlu dibuat dadakan saat rekam.

## Checklist sebelum rekam (5 menit)

- [ ] Terminal dibuka di folder `long-tail-radar`, font diperbesar, jendela bersih
- [ ] Sudah pernah jalanin sekali: `npm run memo -- bonk` (biar tidak ada jeda download/cold start di rekaman)
- [ ] Buka 3 file ini di tab editor, siap ditampilkan:
  - `examples/bonk-memo-v2.md` (BONK, skor 10 — layak)
  - `examples/catwifhat-3-memo-v2.md` (CatWifHat, skor 63 — SKIP)
  - `examples/pnut-memo.md` (PNUT, turnover ekstrem)
- [ ] Rekam layar + suara, 1080p. Tidak perlu wajah di kamera.

## Naskah (dengan waktu)

### 0:00–0:15 — Masalahnya

> "Every day, new tokens launch on Solana. Most due-diligence agents will happily
> invent numbers for them. Long Tail Radar does the opposite: give it a ticker or a
> contract address, and every number in its memo comes from live CoinGecko data —
> or it says so when the data isn't there."

*Yang tampil di layar: README / judul proyek.*

### 0:15–1:15 — Demo live: BONK

> "Let me run it live on BONK."

*Ketik di terminal (sambil bicara):*

```
npm run memo -- bonk
```

> "It pulls price, market cap, volume, supply and all-time high from CoinGecko,
> and pool liquidity from GeckoTerminal. Then it scores risk transparently —
> liquidity, volatility, token age, dilution — and writes a memo.
> BONK scores 10 out of 100: layak diteliti lanjut. And look — every metric
> lists its source. Nothing here is guessed."

*Yang tampil di layar: terminal saat jalan, lalu memo BONK (bagian Metrik kunci + Skor risiko).*

### 1:15–2:00 — Kalibrasi: verdict-nya jalan dua arah

> "A score that always says yes is useless. So I tested it on genuinely risky
> tokens too. Same agent, CatWifHat: 63 out of 100 — SKIP. Slerf and michi came
> out hati-hati at 52. Across 13 Solana tokens tested live: 10 layak, 2 hati-hati,
> 1 skip. The verdicts work at both ends."

*Yang tampil di layar: memo CatWifHat (skor 63 + verdict SKIP), lalu tabel ringkasan
13 token dari `examples/final-tests-2026-12-13.md`.*

### 2:00–2:35 — Jujur soal batasnya

> "Two honest notes. First, holder concentration isn't available from CoinGecko
> or GeckoTerminal — so the memo says 'tidak tersedia' instead of inventing it.
> Second, PNUT is 99 percent down from its all-time high and still scores 'layak',
> because the score measures risk from current data, not distance from ATH.
> That's by design — and worth knowing."

*Yang tampil di layar: bagian "Yang belum bisa dicek" di memo BONK, lalu baris PNUT di tabel.*

### 2:35–3:00 — Penutup

> "CoinGecko is the core of the product: every price, volume and supply figure
> comes from its API, with the onchain endpoints unlocked once the Analyst key
> is in. The Solana side is real too — contract addresses resolve to tokens,
> and pool data comes onchain. It runs from the README with zero dependencies,
> just Node 20. Long Tail Radar — due diligence you can trace back to the data."

*Yang tampil di layar: README bagian "Cara jalanin dari nol", lalu layar akhir: nama proyek + link repo.*

## Kalau key CoinGecko sudah sampai sebelum rekam

Tambahkan satu kalimat di bagian penutup, ganti "with the onchain endpoints
unlocked once the Analyst key is in" menjadi:

> "With the Analyst key in place, pool data comes straight from CoinGecko's
> onchain endpoints instead of the GeckoTerminal fallback."

Tidak perlu ubah apa pun di kode — key tinggal masuk `.env`, jangan pernah di-commit.

## Catatan durasi

- Kalau kepanjangan saat latihan, potong dulu bagian 2:00–2:35 (catatan PNUT) — jangan potong demo live-nya.
- Kalau kependekan, tambahkan satu token kedua di demo live (mis. `npm run memo -- jupiter`) — tapi jangan lebih dari itu, juri menilai kejelasan, bukan jumlah token.
