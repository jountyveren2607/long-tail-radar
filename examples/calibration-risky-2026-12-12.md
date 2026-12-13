# Kalibrasi Risiko — Long Tail Radar, 12 Desember 2026 (sore)

Uji agent pada 3 token Solana yang **benar-benar berisiko** (lanjutan batch pagi
12 Des yang menguji 7 token sehat — semuanya "layak diteliti lanjut", skor 10–33).
Tujuan: membuktikan verdict "hati-hati" dan "skip" bisa muncul, dan memeriksa
perilaku faktor umur + turnover likuiditas pada token jelek.

Dijalankan satu per satu dengan jeda 20 detik antar token, CoinGecko Demo API
(tanpa key) + fallback GeckoTerminal. Tidak ada API key yang dipakai, tidak ada
perubahan kode. Tidak ada 429 selama batch.

## Hasil per token

| Token | CoinGecko ID | Harga | Market cap | Rank | Volume 24j | Skor risiko | Verdict |
|---|---|---|---|---|---|---|---|
| CatWifHat (CATWIF) | `catwifhat-3` | $0,000043 | $38.466 | #6999 | $0 | **64/100** | **SKIP** |
| Slerf (SLERF) | `slerf-2` | $0,001329 | $1.329.136 | #2419 | $657 | **52/100** | **HATI-HATI** |
| michi (MICHI) | `michi` | $0,002187 | $2.185.058 | #2001 | $25.404 | **52/100** | **HATI-HATI** |

Memo tersimpan di `examples/catwifhat-3-memo.md`, `examples/slerf-2-memo.md`,
`examples/michi-memo.md`.

### CatWifHat — token praktis mati, SKIP pertama

- ATH $0,0085 (2024-04-08), **-99,49% dari ATH**. Pool utama reserve $38.896
  (≈ market cap — pool praktis = seluruh pasar), **0 transaksi pool 24j**,
  volume total $0.
- Breakdown: Likuiditas **45/45** (turnover 0,00%) · Volatilitas **— (tidak
  tersedia)** · Umur **0/15** (~977 hari sejak ATH) · Dilusi **0/10** (100%
  supply beredar). Total **45/70 → 64/100**, verdict **SKIP**.
- Peringatan disambiguasi ("⚠️ Periksa dulu: token yang dimaksud?") **muncul
  dengan benar** (rank #6999, mcap < $1 jt) — perbaikan pagi ini bekerja di
  token berisiko juga.
- Catatan data: CoinGecko `/coins/{id}` mengembalikan perubahan 7 hari =
  null untuk token ini, padahal endpoint `/markets` mencatat -16,41% / 7 hari.
  Jadi faktor volatilitas hilang dari skor (lihat Temuan 1).

### Slerf — likuiditas tipis, HATI-HATI

- ATH $0,0209 (2025-10-22), **-93,64% dari ATH**. Volume 24j cuma $657
  (turnover 0,05%), pool reserve $132.200 (~10% dari market cap).
- Breakdown: Likuiditas **45/45** (0,05%) · Volatilitas **5/35** (-0,70% / 7 hari)
  · Umur **5/15** (~415 hari) · Dilusi **0/10**. Total **55/105 → 52/100**,
  verdict **HATI-HATI**.
- Peringatan disambiguasi muncul dengan benar (rank #2419).

### michi — menengah-berisiko, HATI-HATI

- ATH $0,0049 (2026-08-25), **-55,70% dari ATH**. Volume 24j $25.404
  (turnover 1,16%), pool reserve $100.609, transaksi pool 12 beli / 31 jual
  (jual > beli ~2,6x). Volume pool cuma $804 vs volume total $25.404 —
  sebagian besar volume ada di CEX, seperti pola DRIFT di batch pagi.
- Breakdown: Likuiditas **30/45** (1,16%) · Volatilitas **15/35** (+13,97% /
  7 hari) · Umur **10/15** (~108 hari) · Dilusi **0/10**. Total **55/105 →
  52/100**, verdict **HATI-HATI**.
- Peringatan disambiguasi muncul dengan benar (rank #2001).

## Pertanyaan kalibrasi — terjawab?

### 1. Apakah verdict "hati-hati" / "skip" berhasil muncul? ✅ Ya

Dari 11 token yang diuji hari ini (8 pagi + 3 sore): 8 "layak diteliti lanjut",
2 "hati-hati", 1 "skip". Ketiga token berisiko **tidak satu pun** lolos sebagai
"layak". Kalibrasi ujung berisiko sekarang teruji — bukan cuma ujung sehat.

### 2. Apakah faktor umur berperilaku benar? ✅ Ya, di 3 dari 4 band

- ~977 hari → 0/15 (CatWifHat) · ~415 hari → 5/15 (Slerf) · ~108 hari → 10/15
  (michi). Ketiga band (2+ tahun / 1–2 tahun / 90–365 hari) berperilaku sesuai
  `src/score.js`.
- **Belum teruji: band <90 hari (15/15).** Tidak ada token di batch ini yang
  ATH-nya <90 hari lalu. Cek cepat kandidat sore ini: `troll-2` (ATH
  2025-08-22) dan `retardio` (ATH 2024-11-07) sama-sama sudah tua. Perlu satu
  token muda untuk demo Senin — cari token yang ATH-nya dalam 90 hari terakhir
  (token yang baru saja mencetak ATH juga masuk band ini, karena umur diukur
  dari tanggal ATH).
- Kelemahan proxy yang makin jelas: umur diukur dari **tanggal ATH**, bukan
  tanggal peluncuran. Token tua yang baru saja mencetak ATH akan dinilai
  "muda" (skor 15), dan token muda yang ATH-nya sudah lama… tidak mungkin —
  ATH pertama token muda pasti baru. Jadi proxy ini bias ke arah menghukum
  token yang sedang naik. Untuk demo, sebutkan ini apa adanya di memo/narasi;
  perbaikan (pakai `genesis_date` / tanggal pool GeckoTerminal) masuk roadmap,
  bukan blocker.

### 3. Apakah turnover likuiditas berperilaku benar? ⚠️ Sebagian

- Ujung tipis bekerja: 0,00% → 45/45 · 0,05% → 45/45 · 1,16% → 30/45.
  Ketiga token berisiko mendapat skor likuiditas 30–45, sesuai harapan.
- **Ujung ekstrem (>5%) tetap belum teruji di batch ini** — tidak ada token
  dengan turnover >5%. Temuan pagi soal DRIFT (turnover 45,38% pasca-exploit
  mendapat skor sama 5/45 dengan token sehat) masih berdiri. Turnover ekstrem
  tidak dibedakan dari turnover sehat.

## Temuan baru dari batch ini

### Temuan A — Normalisasi saat faktor hilang bisa membalik verdict (penting)

CatWifHat: volatilitas 7 hari tidak tersedia di `/coins/{id}`, jadi skor
dinormalisasi dari **70** (bukan 105): 45/70 = **64 → SKIP**. Kalau volatilitas
tersedia (endpoint `/markets` mencatat -16,41% → skor volatilitas 15), skornya
jadi 60/105 = **57 → HATI-HATI**. Token yang sama membalik verdict hanya karena
satu datapoint hilang. Mekanisme normalisasi membuat verdict sensitif terhadap
ketersediaan data, bukan cuma terhadap risiko. Ini kelemahan yang bisa
didemo-juri kalau mereka menguji token kecil yang datanya tidak lengkap.

### Temuan B — Token mati terlihat "tenang" di faktor volatilitas

Slerf: -0,70% / 7 hari → volatilitas **5/35** ("tenang"). Padahal token ini
hampir tidak diperdagangkan ($657/hari, -93,64% dari ATH). Harga tidak bergerak
karena tidak ada yang trading, bukan karena stabil. Faktor volatilitas
menghadiahi ilikuiditas — arahnya salah untuk token mati. CatWifHat lolos dari
jebakan ini hanya karena datanya null.

### Temuan C — Faktor dilusi tidak pernah bicara pada memecoin

Ketiga token: 100% supply beredar → 0/10. Wajar (memecoin umumnya full
circulating), tapi artinya pada token jenis ini skor efektif hanya dibangun
tiga faktor. Bukan bug — cuma batasan yang patut disebut saat demo.

### Temuan D — Peringatan disambiguasi bekerja di semua token berisiko

Ketiga memo menampilkan seksi "⚠️ Periksa dulu" (rank > #1000). Perbaikan
pagi ini terverifikasi di ujung berisiko, bukan cuma di kasus `jupiter`.

## Rekomendasi konkret (sebelum polish/demo Senin)

**Ambang verdict 35 / 60: JANGAN diubah.** Dari 11 token, ambang ini
menghasilkan pemisahan yang masuk akal di kedua ujung (sehat 10–33 → layak;
tipis/mati 52–64 → hati-hati/skip). Menggeser ambang tanpa data baru hanya
menukar satu mis-klasifikasi dengan yang lain.

Yang perlu diubah adalah **tiga mekanisme kecil** di `src/score.js` (+
penjelasan di memo), bukan ambangnya:

1. **Faktor hilang jangan dinormalisasi diam-diam (Temuan A).** Imputasi
   eksplisit: faktor yang datanya tidak tersedia diberi skor **tengah-atas
   yang disclosed** (misal volatilitas hilang → 20/35, ditandai "tidak
   tersedia — dihitung hati-hati"), atau bekukan penyebut di 105 dan tampilkan
   "kelengkapan data: 3/4 faktor". Tujuannya: token yang sama tidak membalik
   verdict hanya karena satu field null. Paling murah dan paling jujur:
   tampilkan kelengkapan data + imputasi disclosed.
2. **Volatilitas jangan dinilai "tenang" saat token nyaris tidak
   diperdagangkan (Temuan B).** Aturan: bila skor likuiditas 45/45 (turnover
   <0,5%), floor skor volatilitas di **15/35** (atau jangan beri skor 5).
   Alasan: harga yang tidak bergerak karena tidak ada perdagangan bukan
   stabilitas. Ini mengubah Slerf dari 52 → ~62 (tetap hati-hati, di tepi
   skip) dan membuat cerita demo lebih kuat.
3. **Turnover ekstrem beri sinyal risiko, bukan skor terbaik (temuan pagi,
   belum teruji ulang).** Aturan: turnover >20% dalam 24j → skor likuiditas
   minimal **15/45** (bukan 5), dengan catatan "turnover ekstrem — kemungkinan
   wash trading / event luar biasa, bukan likuiditas sehat". Butuh satu token
   uji bert turnover >20% untuk memverifikasi (cari dari trending
   GeckoTerminal Senin pagi; DRIFT pagi ini turnover 45% adalah kandidat uji
   ulang yang sudah dikenal).
4. **Satu token muda untuk demo.** Uji satu token dengan ATH <90 hari lalu
   supaya band umur 15/15 teruji sebelum Senin. Kandidat: token Solana yang
   baru mencetak ATH dalam 90 hari terakhir (cek via CoinGecko `/markets`
   atau trending GeckoTerminal). Kalau tidak ketemu, sebutkan di README/demo
   bahwa band <90 hari belum teruji live — jangan klaim sudah.
5. **Tidak mendesak / roadmap:** konsentrasi holder tetap tidak tersedia
   (3/3 memo), dan proxy umur dari tanggal ATH tetap bias menghukum token
   yang baru naik — keduanya sudah dicatat sebagai keterbatasan, bukan
   blocker demo.

## Ringkasan eksekutif

- **3 token berisiko diuji, 0 lolos sebagai "layak":** CatWifHat SKIP 64/100,
  Slerf HATI-HATI 52/100, michi HATI-HATI 52/100.
- **Ambang 35/60 sudah benar — jangan diubah.** Yang perlu diperbaiki sebelum
  Senin: (1) faktor hilang jangan dinormalisasi diam-diam, (2) token mati
  jangan dinilai "tenang" di volatilitas, (3) turnover ekstrem jangan
  dinilai likuiditas sehat.
- **Sisa yang belum teruji:** band umur <90 hari dan turnover >20% — masing-
  masing butuh satu token uji Senin pagi.

---

## Uji ulang pasca-perbaikan — 12 Desember 2026 malam (~19:50 WIB)

Tiga perbaikan di atas diterapkan di `src/score.js` (+ tampilan di
`src/memo.js`); ambang verdict 35/60 **tidak diubah**. Tidak ada API key,
Demo API, jeda ~20 detik antar panggilan, tidak ada 429.

### Apa yang diubah

1. **Imputasi disclosed, penyebut dibekukan (Temuan A).** Faktor yang datanya
   hilang tidak lagi mengecilkan penyebut: penyebut tetap **105** (45+35+15+10)
   dan faktor hilang diberi imputasi hati-hati **60% dari maksimum**
   (volatilitas → 21/35, likuiditas → 27/45, umur → 9/15, dilusi → 6/10),
   ditandai `*` di tabel skor. Memo menampilkan **"Kelengkapan data: X/4
   faktor tersedia"** dan menyebut faktor yang diimputasi di seksi "Yang
   belum bisa dicek". Nilai 60% dipilih sebagai tengah-atas yang hati-hati —
   sedikit di atas nilai volatilitas CatWifHat dari `/markets` (-16,41% →
   15/35), jadi arahnya konservatif.
2. **Floor volatilitas 15/35 saat likuiditas 45/45 (Temuan B).** Ditandai `†`
   di memo dengan penjelasan "harga 'tenang' karena tidak ada yang trading,
   bukan karena stabil".
3. **Turnover >20% → skor likuiditas minimal 15/45 (temuan pagi).** Dengan
   catatan "turnover ekstrem — kemungkinan wash trading / event luar biasa,
   bukan likuiditas sehat".

### Hasil uji ulang live

| Token | Sebelum | Sesudah | Verdict | Memo v2 |
|---|---|---|---|---|
| CatWifHat (`catwifhat-3`) | 64/100 SKIP (penyebut 70) | **63/100 SKIP** (penyebut 105, vol imputasi 21/35*) | SKIP — stabil ✅ | `examples/catwifhat-3-memo-v2.md` |
| BONK (`bonk`) | 10/100 layak | **10/100 layak** (kelengkapan 4/4) | layak — tidak berubah ✅ | `examples/bonk-memo-v2.md` |

- **CatWifHat:** data live identik dengan sore ini (harga $0,000043, mcap
  $38.466, volume $0, -99,49% dari ATH). Skor cuma bergeser 64 → 63 dan
  verdict tetap SKIP — justru ini buktinya: dengan penyebut beku + imputasi
  disclosed, token yang sama tidak lagi membalik verdict karena satu
  datapoint hilang. Kalau volatilitasnya tersedia (-16,41% → 15/35), skor
  jadi 60/105 = 57 → HATI-HATI; selisih imputasi-vs-data-asli sekarang
  cuma 6 poin (63 vs 57), bukan pembalikan verdict yang disebabkan
  normalisasi diam-diam — dan memo menunjukkan angka mana yang imputasi.
- **BONK:** skor dan verdict identik dengan batch pagi (10/100, layak).
  Data live sedikit bergerak (mcap $168,8 jt → $165,6 jt, volume $13,3 jt
  → $12,3 jt, turnover 7,87% → 7,45%) tapi semua faktor tetap di band yang
  sama. Kelengkapan data 4/4, tidak ada imputasi, tidak ada floor yang
  terpicu.

### Cek sintetis (tanpa API, `node --input-type=module`, 5 kasus)

- Slerf-like (vol -0,70%, liq 0,05%): floor volatilitas 5 → 15, total
  **62/100** — ⚠️ **koreksi terhadap prediksi sore ini:** dokumen ini
  memperkirakan Slerf "tetap hati-hati, di tepi skip" di ~62, tapi ambang
  35/60 membuat 62 = **SKIP**, bukan hati-hati. Bukan bug — ambang memang
  tidak diubah — tapi prediksi sore itu salah hitung. Untuk token yang
  -93,64% dari ATH dengan volume $657/hari, SKIP adalah verdict yang bisa
  dipertahankan; catat saja bahwa floor volatilitas mendorong Slerf
  melewati garis, bukan berhenti di tepinya.
- DRIFT-like (turnover 45%): likuiditas 5 → **15/45** ✅, total 31/100 —
  tetap "layak" karena faktor lainnya bersih. Floor turnover bekerja di
  level faktor, bukan memaksa verdict; token dengan turnover ekstrem tapi
  profil lain sehat tetap bisa lolos — ini batasan yang disengaja, bukan
  bug.
- Turnover 25%: likuiditas 15/45 ✅ (batas >20% terpicu dengan benar).

### Sisa yang masih perlu dicek Senin pagi

1. **Turnover >20% belum teruji live** — cek sintetis di atas membuktikan
   mekanismenya, tapi belum ada token nyata bert turnover >20% yang
   di-memo ulang. Kandidat: DRIFT (turnover 45,38% di batch pagi).
2. **Band umur <90 hari (15/15) masih belum teruji live** — tidak berubah
   dari sore ini; cari token Solana yang ATH-nya dalam 90 hari terakhir.
3. **Slerf belum di-memo ulang live pasca-floor** — prediksi sintetis 62 →
   SKIP perlu konfirmasi dari data live (bukan cuma angka tiruan).
4. Bila CoinGecko Analyst key sudah tiba, uji ulang satu token dengan key
   aktif untuk memastikan jalur `/onchain` tidak mengubah skor (skor
   seharusnya tidak berubah — pool hanya memengaruhi narasi, bukan angka).
