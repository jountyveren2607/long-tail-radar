# Uji Live Terakhir — Long Tail Radar, 13 Desember 2026 (pagi)

Dua uji live yang tersisa dari rencana (satu token muda, satu token turnover
ekstrem) dikerjakan pagi ini, lebih cepat dari jadwal Senin. Dijalankan satu
per satu dengan CoinGecko Demo API (tanpa key) + fallback GeckoTerminal.
Tidak ada API key yang dipakai, tidak ada perubahan kode, tidak ada 429.

## Hasil per token

| Token | CoinGecko ID | Harga | Market cap | Rank | Volume 24j | Turnover | Skor risiko | Verdict |
|---|---|---|---|---|---|---|---|---|
| Useless Coin (USELESS) | `useless-3` | $0,078309 | $78,3 jt | #269 | $5,38 jt | 6,87% | **14/100** | **LAYAK DITELITI LANJUT** |
| Peanut the Squirrel (PNUT) | `peanut-the-squirrel` | $0,022763 | $22,8 jt | #646 | $5,01 jt | 22,02% | **19/100** | **LAYAK DITELITI LANJUT** |

Memo tersimpan di `examples/useless-memo.md` dan `examples/pnut-memo.md`.

### USELESS — token muda

- Pool utama dibuat **2026-05-01** (~7 bulan lalu), ATH $0,4346 pada
  2025-10-14 (-81,98% dari ATH). Umur diukur dari ATH: ~424 hari → 5/15.
- Breakdown: Likuiditas 5/45 (turnover 6,87%) · Volatilitas 5/35 (+6,23% / 7 hari)
  · Umur 5/15 · Dilusi 0/10 (100% supply beredar). Total **14/100**.
- Catatan: id awal `useless-coin` 404 di CoinGecko; id benar `useless-3`
  (ditemukan lewat endpoint /search). Peringatan disambiguasi tidak muncul —
  benar, karena rank #269 dan mcap $78 jt (bukan token obscure).
- Volume pool 24j cuma $321.631 dari total $5,38 jt — sebagian besar volume
  ada di CEX, dicatat jujur di memo.

### PNUT — turnover ekstrem

- Turnover **22,02%** (>20% = ekstrem) → faktor likuiditas kena floor
  **15/45** sesuai desain ("kemungkinan wash trading / event luar biasa,
  bukan likuiditas sehat"). Cabang ekstrem-turnover ini sekarang teruji
  live, bukan cuma di teori.
- Breakdown: Likuiditas 15/45 · Volatilitas 5/35 (+4,33% / 7 hari) ·
  Umur 0/15 (ATH 2024-11-13, ~759 hari) · Dilusi 0/10. Total **19/100**.
- -99,07% dari ATH ($2,44) tapi tetap verdict layak — skor memang mengukur
  risiko dari data saat ini (likuiditas + volatilitas + umur + dilusi),
  bukan jarak dari ATH. Itu konsisten dengan desain, tapi layak dicatat
  buat juri: token -99% dari ATH yang tetap "layak" bisa dipertanyakan.
  Kalau sempat sebelum submit, pertimbangkan faktor "jarak dari ATH"
  sebagai sinyal tambahan — bukan wajib, cuma catatan.

## Total pengujian

**13 token Solana diuji live** (8 layak + 2 hati-hati + 1 skip dari 12 Des,
ditambah 2 layak hari ini). Semua verdict di kedua ujung sudah terbukti
jalan, cabang turnover ekstrem sudah teruji live, dan tidak ada token
berisiko yang lolos sebagai "layak".

## Sisa sebelum submit (deadline Selasa 15 Des 23:59 UTC = 16 Des 06:59 WIB)

- Senin 14 Des: polish UX + README, rekam demo max 3 menit.
- Masih ditunggu dari Evan: key CoinGecko (kalau sudah masuk email),
  akun X buat nama tim, akun GitHub buat repo publik.
- Cek inbox key via Gmail pagi ini **gagal** (akses Gmail butuh koneksi
  ulang di sesi ini) — status key belum terverifikasi, tanyakan ke Evan
  langsung kalau dia buka email.
