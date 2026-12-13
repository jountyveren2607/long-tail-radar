# Batch Test — Long Tail Radar, 12 Desember 2026

Uji agent di 7 token Solana long-tail tambahan (di luar memo contoh GRASS),
pakai CoinGecko Demo API (tanpa key) + fallback GeckoTerminal.
Dijalankan satu per satu dengan jeda 20 detik antar token; tidak ada API key yang dipakai,
tidak ada perubahan kode.

## Hasil per token

| Token | CoinGecko ID | Harga | Market cap | Rank | Skor risiko | Verdict |
|---|---|---|---|---|---|---|
| Bonk (BONK) | `bonk` | $0,000002 | $168,8 jt | #156 | 10/100 | layak diteliti lanjut |
| Jupiter (JUP) | `jupiter-exchange-solana` | $0,1975 | $655,6 jt | #82 | 16/100 | layak diteliti lanjut |
| Raydium (RAY) | `raydium` | $1,15 | $309,6 jt | #115 | 26/100 | layak diteliti lanjut |
| Drift Protocol (DRIFT) | `drift-protocol` | $0,00699 | $5,1 jt | #1423 | 12/100 | layak diteliti lanjut |
| Helium (HNT) | `helium` | $0,1838 | $38,1 jt | #443 | 19/100 | layak diteliti lanjut |
| Nosana (NOS) | `nosana` | $0,2785 | $27,9 jt | #554 | 33/100 | layak diteliti lanjut |
| Orca (ORCA) | `orca` | $1,017 | $61,8 jt | #317 | 10/100 | layak diteliti lanjut |

Memo tersimpan di `examples/<id>-memo.md` (JUP sebagai `examples/jup-memo.md`,
DRIFT sebagai `examples/drift-protocol-memo.md`).
Pembanding: memo contoh GRASS (`examples/sample-memo.md`) skor 31/100, juga
"layak diteliti lanjut".

**Berhasil: 7 dari 7 token yang dimaksud** (setelah 2 koreksi id, lihat bawah).
Tidak ada token yang gagal total.

## Yang gagal / salah di percobaan pertama

- **`drift` → 404 "coin not found" (3x retry, tetap 404).** ID CoinGecko yang benar
  adalah `drift-protocol`. Retry pada 404 sia-sia — CLI sebaiknya tidak retry 404.
- **`jupiter-exchange` → 404 "coin not found".** ID yang benar adalah
  `jupiter-exchange-solana`, ditemukan dengan resolve lewat alamat kontrak
  `JUPyiwrYJFskUPiHa7hkeR8VUtAeFoSYbKedZNsDvCN` (CLI memang mendukung input
  alamat kontrak — itu yang menyelamatkan kasus ini).
- **`jupiter` → token yang SALAH, tanpa peringatan.** ID `jupiter` adalah "Jupiter
  Project", token lama tak aktif (rank #4839, market cap $142 ribu, ATH 2021),
  bukan Jupiter Exchange (JUP). Agent menulis memo lengkap dengan skor 19/100
  seolah-olah itu token yang diminta. Memo ini sengaja disimpan sebagai
  `examples/jupiter-memo.md` — bukti bug disambiguasi. Ini temuan terpenting:
  agent menerima ID CoinGecko mentah tanpa memverifikasi bahwa nama/rank token
  cocok dengan yang dimaksud user. Minimal, memo harus memberi peringatan saat
  rank sangat rendah atau saat ada beberapa kandidat dengan ticker sama.

## Temuan soal kualitas agent

1. **Disambiguasi ID (paling penting).** Lihat poin `jupiter` di atas. Untuk hackathon,
   ini kelemahan yang mudah didemo-juri: ketik "jupiter", dapat token mati.
   Perbaikan murah: sebelum fetch, jalankan `/search?query=` CoinGecko dan tampilkan
   kandidat; atau beri peringatan di memo bila rank > #1000 / market cap < $1 jt.
2. **Semua verdict sama: 8 dari 8 memo "layak diteliti lanjut".** Tidak satu pun
   "hati-hati" atau "skip" dalam batch ini (skor 10–33, ambang hati-hati di 35).
   Kalibrasi threshold belum teruji pada token yang benar-benar berisiko
   (memecoin baru, low-cap tipis). Untuk demo, uji satu token jelek dengan sengaja
   supaya juri melihat verdict lain bekerja.
3. **Faktor umur tidak membedakan.** Semua token di batch ini berumur >2 tahun
   (diukur dari tanggal ATH), jadi skor umur 0/15 di semua memo. Faktor ini hanya
   akan bicara pada token muda — belum teruji.
4. **Faktor likuiditas jenuh di ≥5% turnover.** DRIFT mencatat turnover 45,38%
   dalam 24 jam (volume $2,3 jt vs market cap $5,1 jt — pola pasca-exploit,
   bukan likuiditas sehat) tapi mendapat skor likuiditas yang sama (5/45) dengan
   token sehat. Turnover ekstrem tidak dibedakan dari turnover sehat.
   Sinyal terkait yang tidak masuk skor: reserve pool onchain DRIFT cuma $2.187
   sementara volume hariannya $2,3 jt — pool onchain praktis mati, volume ada di CEX.
5. **Tanggal "Pool dibuat" dari GeckoTerminal tidak bisa dipercaya untuk sebagian pool.**
   BONK, RAY, dan GRASS semuanya tercatat dibuat 2026-05-01T00:00:0X — jelas tanggal
   indexing/default, bukan tanggal pembuatan pool sebenarnya. Token lain wajar
   (HNT 2023-04-22, ORCA 2024-01-04, JUP 2024-03-19, DRIFT 2024-05-16,
   NOS 2025-11-24). Sebaiknya tanggal ini ditandai "perkiraan" atau disembunyikan
   bila polanya mencurigakan.
6. **Konsentrasi holder tetap tidak tersedia di 8/8 memo** (sudah diketahui, masuk
   roadmap). Untuk due diligence long-tail ini gap terbesar — token kecil justru
   paling rawan konsentrasi holder.
7. **Data harga terverifikasi akurat.** Cek silang BONK via web: CoinGecko dan
   CoinMarketCap sepakat harga ~$0,0000019 dan market cap ~$167 jt — cocok dengan
   memo. Angka-angka yang tampak "terlalu rendah" vs ingatan 2024-2025 memang
   kondisi pasar Desember 2026, bukan bug.
8. **Rate limit Demo API aman.** Tidak ada satu pun 429 selama batch (jeda 20 detik
   antar token + throttle internal 1,2 detik cukup). Beberapa fetch lambat
   (~40 detik untuk jupiter/raydium) tapi berhasil. Total waktu batch ~4 menit
   untuk 7 token, plus ~1 menit untuk 2 koreksi.

## Catatan

- Tidak ada API key yang dipakai atau di-commit; semua jalan di Demo API.
- Tidak ada perubahan kode scaffold selama batch ini.
- `examples/jupiter-memo.md` (Jupiter Project, token salah) sengaja dipertahankan
  sebagai bukti temuan disambiguasi — jangan dipakai sebagai contoh memo yang benar.

## Tindak lanjut (12 Des sore, setelah batch)

- **Bug disambiguasi diperbaiki di kode** (`src/coingecko.js` + `src/cli.js` + `src/memo.js`):
  CLI sekarang cek `/search` untuk input id biasa dan memberi peringatan bila
  hasil pencarian teratas adalah token lain dengan ticker sama, plus peringatan
  bila rank > #1000 / market cap < $1 jt. Peringatan tampil sebagai seksi
  "⚠️ Periksa dulu: token yang dimaksud?" di memo dan di stderr.
  Terverifikasi: `jupiter` sekarang menghasilkan memo berperingatan yang menunjuk
  ke `jupiter-exchange-solana` (bukti: `examples/jupiter-memo-fixed.md`),
  sementara `bonk` (sehat) tidak memicu peringatan palsu.
- **Tanggal pool dibuat** yang polanya tanggal default indexing GeckoTerminal
  (`2026-05-01T00:00:0X`) sekarang ditandai sebagai tanggal default di memo,
  bukan disajikan sebagai fakta.
- Belum dikerjakan: uji satu token benar-benar berisiko supaya verdict
  "hati-hati"/"skip" teruji; konsentrasi holder tetap tidak tersedia (roadmap).
