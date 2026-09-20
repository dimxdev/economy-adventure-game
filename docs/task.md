# TASK.md — Economy Adventure

> Checklist urutan pengerjaan. Kerjakan **berurutan dari atas** — tiap fase membangun di atas fase sebelumnya. Centang `[x]` kalau sudah selesai. Baca `PROJECT.md` (apa & bagaimana) dan `DESIGN.md` (tema visual) sebelum mulai.
>
> Legenda: `[ ]` belum · `[x]` selesai · `[~]` sedang dikerjakan
>
> **Revisi brief klien:** scope berubah dari Level 1-4 (+2 TBD) jadi **7 level lengkap** + sistem poin. Fase-fase di bawah sudah direnumber & direvisi mengikuti PROJECT.md versi terbaru. Fase yang sudah `[x]` sebelumnya TIDAK di-reset kecuali disebutkan eksplisit — lihat catatan "⚠️ perlu ditinjau ulang" di tiap fase yang isinya berubah.

---

## FASE 0 — Setup Project & Fondasi

> **Package manager: gunakan Bun** (bukan npm/yarn). Semua perintah install & run pakai `bun install`, `bun run dev`, `bun run build`, dst. Vercel otomatis mendeteksi lockfile Bun dan build memakai Bun tanpa konfigurasi tambahan.

- [x] Inisialisasi project **Vite + Svelte**
- [x] Install & konfigurasi **Phaser.js**
- [x] Install **Dexie.js** (wrapper IndexedDB)
- [x] Setup struktur folder project (`src/game`, `src/components`, `src/services`, `src/data`)
- [x] Setup `config.js`: base resolution **1280×720**, `Scale.FIT`, `autoCenter`, physics **arcade**
- [x] Buat `GameContainer` (mount Phaser ke `<div>`, cleanup saat unmount)
- [x] Setup `eventBridge.js` (event emitter global Phaser ↔ Svelte)
- [x] Pasang **Google Fonts**: Fredoka (display) + Nunito (body)
- [x] Definisikan **design tokens** (warna DESIGN.md §3, radius, spacing) sebagai CSS variables
- [x] Setup **Dexie schema** dasar untuk progress
- [x] Pastikan project bisa `dev` & `build` tanpa error

---

## FASE 1 — Sistem Inti (Progress, Resume, State, Skor)

- [x] Rancang skema **Dexie** untuk progress: `currentLevel`, status penyelesaian tiap level, settings
- [x] Buat `services/progress.js`: `loadProgress()`, `setCurrentLevel()`, `markLevelComplete()`, `resetProgress()` (semua async)
- [x] Buat **Scene Registry / urutan level** yang fleksibel (`src/data/levels.js` + `src/game/sceneRegistry.js`)
- [x] Implement logika **resume**: `tentukanTujuanAwal()` + BootScene
- [x] Uji: selesaikan sebagian, reload browser, lanjut dari titik terakhir

**Tambahan baru (sistem poin — PROJECT.md §5.2-§5.4):**
- [x] Tabel Dexie baru `soalHasil`: `idSoal` (unik per level+soal, PK), `jumlahPercobaan`, `poinDiperoleh` (10/5/0), `indikator`, `refleksi` (opsional, tidak memengaruhi skor) — `db.js` v2
- [x] Fungsi di `services/progress.js`: `catatJawaban(idSoal, { level, indikator, benar, refleksi })` — increment `jumlahPercobaan`, hitung poin (10 di percobaan ke-1, 5 di percobaan ≥2, 0 kalau belum pernah benar), simpan
- [x] Fungsi `getSkorSummary()`: hitung `totalSkor` + `skorPerIndikator` (breakdown 7 indikator) dari tabel `soalHasil` — dipakai layar ending (FASE 11)
- [x] Uji: jawab salah lalu benar pada 1 soal → poin tercatat 5, bukan 10 atau 0 (diverifikasi di Level 1 — FASE 4)
- [x] Mapping indikator Level 1 di `src/data/levels.js` disesuaikan ke PROJECT.md §5.1 (`[MENAFSIRKAN, MEMBERI_CONTOH]`). Level 2-4 masih lama, menyusul saat FASE masing-masing.

---

## FASE 2 — Overlay & Kerangka UI Global

- [x] **Overlay orientasi**: deteksi portrait via `matchMedia`, tampilkan ajakan putar HP
- [x] **HUD global**: judul level + progress bar, tombol kembali ke menu, tombol mute
- [x] **Komponen modal/dialog** reusable: dialog box, panel materi, feedback benar/salah
- [x] Hubungkan ke `eventBridge` (scene Phaser ↔ overlay Svelte)
- [x] Uji komunikasi Phaser → UI

**Catatan:** komponen assessment baru (TTS, susun kalimat, refleksi bebas, badge poin — DESIGN.md §11) dibangun progresif mulai FASE 5 & 6 (saat pertama dibutuhkan), bukan di sini.

---

## FASE 3 — Boot, Preload & Main Menu

- [x] **BootScene**: baca progress, lanjut ke Preload
- [x] **PreloadScene**: loading bar, tunggu font, manifest aset, sistem placeholder otomatis
- [x] **MenuScene**: logo, Zara, narasi ajakan, tombol Mulai/Lanjutkan, tombol Tujuan Belajar
- [x] Uji alur: Menu → Mulai → Level 1
- [ ] ⚠️ **Perlu ditinjau ulang:** teks narasi di `MenuScene.js` saat ini generik ("Ayo bantu warga Desa Sejahtera...") dan belum memakai narasi pembuka first-person + menyebut Pak Ali sesuai PROJECT.md §2 (*"Halo! Aku Zara..."*). Revisi teksnya saat mengerjakan level berikutnya atau sebagai polish kecil terpisah.

---

## FASE 4 — Level 1: Misi Pengamatan ✅

- [x] **Level1Scene**: pasang background (`bg_level1`), 4 tokoh yang bisa diklik: **Pak Tono** (petani), **Bu Sinta** (pedagang), **Pak Rudi** (kurir — baru), **Ani** (pembeli — baru). Tanpa objek truk/pabrik terpisah.
- [x] Tambahkan **Pak Ali** sebagai lawan bicara dialog Zara sepanjang level (bukan objek diamati — pemandu tanya-jawab, dialog-only)
- [x] Misi 1 — Amati: klik tiap tokoh (berulang) → narasi aktivitas (teks persis PROJECT.md §4)
- [x] Indikator 1 (Menafsirkan): 1 soal pilihan ganda 4 opsi (aktivitas Pak Tono) + feedback benar/salah + retry mengarahkan eksplor ulang (wajib klik ≥1 tokoh lagi sebelum tombol Lanjut aktif)
- [x] Indikator 2 (Memberikan contoh): 2 soal pilihan ganda berurutan (contoh distribusi, contoh konsumsi) + feedback spesifik per opsi salah + dialog pembuka Pak Ali→Zara sebelum soal pertama
- [x] Dialog penutup Pak Ali
- [x] Simpan hasil tiap soal via `catatJawaban()` (indikator menafsirkan & memberi-contoh) + `markLevelComplete('level1')`
- [x] Data konten (narasi tokoh, soal, opsi, feedback) ke `src/data/level1.js`
- [x] **Tidak ada** drag & drop kategori di level ini (sudah pindah ke Level 2 — FASE 5)
- [x] Komponen baru **QuizPanel.svelte** (pilihan ganda reusable, dipakai lagi di level lain) + event `show-quiz`/`ui:submit-quiz` di eventBridge
- [x] Uji lengkap Level 1 end-to-end di browser: alur amati → soal1 (salah→amati ulang→benar, 5 poin) → soal2a (benar langsung, 10 poin) → soal2b (salah→benar, 5 poin) → penutup → `markLevelComplete` → lanjut scene. Total 20 poin tercatat benar, nol error console.

---

## FASE 5 — Level 2: Misi Klasifikasi ✅

- [x] **Level2Scene**: cerita kartu aktivitas tercampur di booth (dialog Zara)
- [x] Komponen **TTS (teka-teki silang)** baru — `TtsPanel.svelte`, reusable (generic, cukup diberi `words`), grid crossword ASLI 3 kata saling berpotongan (PRODUKSI↕ × DISTRIBUSI↔ × KONSUMSI↕, 24 kotak aktif), bukan sekadar 3 kolom lepas
- [x] Mekanik **drag & drop 3 kategori** native Phaser (warna konsisten DESIGN.md §3) — 6 kartu sesuai tabel PROJECT.md §4 Level 2; hanya kartu yang SALAH kembali ke tray saat retry, kartu benar dibiarkan (tidak menghukum)
- [x] Feedback benar/salah (teks persis PROJECT.md) untuk TTS & drag-drop, masing-masing dicatat sebagai "soal" terpisah (`l2-tts`, `l2-klasifikasi`)
- [x] Simpan hasil (indikator Mengklasifikasikan) via `catatJawaban()` ×2 + `markLevelComplete('level2')`
- [x] Data konten ke `src/data/level2.js` (grid TTS + kartu klasifikasi + dialog)
- [x] Uji lengkap Level 2 di browser: TTS salah→highlight merah+input tetap tersimpan→benar; drag-drop salah-sebagian→hanya kartu salah balik ke tray→benar; poin 5 & 10 tercatat benar; `markLevelComplete` + lanjut scene; nol error console

---

## FASE 6 — Level 3: Petualangan Produksi ✅

- [x] **Level3Scene**: dialog Pak Budi (teks persis PROJECT.md §4 Level 3 — 3 giliran: Zara tanya, Pak Budi jawab, Zara ajak)
- [x] Misi 1 — Pilih bahan benar: 7 bahan (tepung, ragi, air, gula, garam, telur, mentega) + jebakan **BAWANG, JERUK, MINYAK** — grid 10 kartu toggle-select
- [x] Misi 2 — Pilih alat benar: 6 alat (oven, mixer, wadah, timbangan, loyang, sendok) + jebakan **ALAT PEMBAKARAN, KOMPOR, KATEL, BLENDER** — beberapa jebakan sengaja pakai ikon sama dengan alat asli (oven↔pembakaran, mixer↔blender) supaya siswa baca label, bukan tebak ikon
- [x] Dukung pemilihan partial (belum lengkap → feedback "hampir sempurna") — 3 jenis feedback teks persis PROJECT.md; jebakan yang salah dipilih otomatis lepas saat retry, pilihan benar dibiarkan
- [x] Misi 3 — Susun urutan proses (5 kartu, mekanik **tap-to-sequence**: ketuk kartu → masuk slot kosong berikutnya, ketuk lagi → lepas); salah → hanya kartu di posisi salah balik ke tray
- [x] Indikator 4 (Menjelaskan) — HYBRID: **reuse `QuizPanel`** (guided, pilihan ganda kalimat penuh) + komponen **BARU reusable** `ReflectionPanel.svelte` (refleksi bebas, DESIGN.md §11.3 — border dashed, label "(opsional)", tombol Lewati/Kirim) — siap dipakai lagi di Level 5, 6, 7
- [x] Simpan hasil via `catatJawaban()` ×4 (`l3-bahan`, `l3-alat`, `l3-urutan`, `l3-indikator4`, semua indikator `menjelaskan`) + `simpanRefleksi()` (baru, tidak pengaruhi poin) + `markLevelComplete('level3')`
- [x] Data konten ke `src/data/level3.js` — bahan/alat jebakan pakai daftar **baru** persis brief
- [x] Uji lengkap Level 3 di browser: 3-tier feedback bahan (salah→kurang→benar) poin 5, alat benar-langsung poin 10, urutan (salah→benar) poin 5 dengan partial-retention, hybrid guided benar poin 10 + refleksi tersimpan tanpa ubah poin, `markLevelComplete` + lanjut scene, nol JS error

---

## FASE 7 — Level 4: Jalur Distribusi ✅

- [x] **Level4Scene**: dialog Pak Dimas (teks persis), susun 2 jalur (Beras 5 tahap, Roti 4 tahap) — reuse mekanik tap-to-sequence dari Level 3 (generic via `layoutRow()` di `util.js`, dukung jumlah kartu berapa pun)
- [x] Indikator 5 (Membandingkan) — **baru**: komponen **BARU reusable** `MultiQuizPanel.svelte` (checkbox multi-select, benar hanya jika himpunan terpilih persis sama) — soal persamaan & perbedaan jalur Beras vs Roti, 4 pernyataan benar persis PROJECT.md + 3 pengecoh buatan sendiri
- [x] Simpan hasil (indikator membandingkan) via `catatJawaban()` ×3 (`l4-jalur-beras`, `l4-jalur-roti`, `l4-membandingkan`) + `markLevelComplete('level4')`
- [x] Data konten ke `src/data/level4.js` (dua jalur + soal membandingkan + pengecoh)
- [x] Uji lengkap Level 4 di browser: jalur beras (salah→benar, partial-retention, poin 5), jalur roti (benar langsung, poin 10), membandingkan (salah→benar, poin 5), `markLevelComplete` + lanjut scene, nol JS error
- [x] 🐛 **Bug ditemukan & diperbaiki**: `$state(new Set())` di Svelte 5 TIDAK membuat `.add()`/`.delete()` reaktif (cuma reassignment yang reaktif) — checkbox `MultiQuizPanel` awalnya tidak merespons klik. Diperbaiki pakai `SvelteSet` dari `svelte/reactivity`; `TtsPanel.js`'s `salahSet` (FASE 5) punya pola sama & ikut diperbaiki sekalian (highlight merah TTS saat diketik ulang)

---

## FASE 8 — Level 5: Misi Detektif Distribusi ✅

- [x] **Level5Scene**: cerita Zara dapat laporan barang belum sampai — **tidak ada komponen baru**, 100% reuse (`QuizPanel`, `MateriPanel`, `ReflectionPanel`, `layoutRow()` dari Level 4)
- [x] Kasus 1: jalur "Petani → Konsumen" (lompat tahap) ditampilkan sebagai kartu non-interaktif (Petani→?→?→?→Konsumen) + `QuizPanel` "Apa yang salah dengan jalur tersebut?"
- [x] Kasus 2: jalur "Pabrik → Konsumen" (lompat distributor & toko) — sama, soal akibat kalau barang tidak disalurkan lewat jalur sesuai
- [x] Indikator 6 (Menyimpulkan) — HYBRID: info pendukung via `MateriPanel` (3 poin) + `QuizPanel` guided kesimpulan (target persis PROJECT.md) + `ReflectionPanel` opsional
- [x] Simpan hasil via `catatJawaban()` ×3 (`l5-kasus1`, `l5-kasus2`, `l5-indikator6`, semua indikator `menyimpulkan`) + `markLevelComplete('level5')`
- [x] Data konten ke `src/data/level5.js` — opsi pilihan ganda & pengecoh dibuat sendiri (brief hanya beri inti jawaban benar, ditandai di komentar)
- [x] Aktifkan slot Level 5 di `src/data/levels.js` (dari komentar TBD) + daftarkan `Level5Scene` di `config.js`; tambah `bg_level5` ke manifest aset
- [x] Uji lengkap Level 5 di browser: kasus 1 (salah→benar, poin 5, jalur tetap tampil saat retry), kasus 2 (benar langsung, poin 10), hybrid (benar langsung poin 10) + refleksi "Lewati" tersimpan kosong, `markLevelComplete` + lanjut scene, nol JS error

---

## FASE 9 — Level 6: Misi Pasar ✅

- [x] **Level6Scene**: cerita Zara di pasar — 7 barang (Beras, Roti, Sepatu, Buku, Mainan, Sayuran, Air minum), ikon emoji placeholder
- [x] Misi 1: pilih barang makanan/minuman yang dibutuhkan festival (benar: Beras, Roti, Sayuran, Air minum) — helper baru generic `src/game/objects/pilihGrid.js` (`buatPilihGrid`, 3-tier benar/kurang/salah) — siap dipakai Level 7; Level 3 sengaja belum dimigrasi (hindari regresi), bisa di FASE 10
- [x] Twist budget terbatas: pilih barang prioritas (`QuizPanel`; semua makanan/minuman dianggap benar karena brief tidak menentukan satu jawaban) + pilih alasan (guided, target: kebutuhan didahulukan) + refleksi opsional
- [x] Indikator 7 (Merangkum) — HYBRID: info pendukung (`MateriPanel`, warna kategori) + `QuizPanel` guided (target persis PROJECT.md) + `ReflectionPanel` opsional
- [x] Simpan hasil via `catatJawaban()` ×4 (`l6-barang`, `l6-prioritas`, `l6-alasan`, `l6-indikator7`, indikator `merangkum`) + `markLevelComplete('level6')`
- [x] Data konten ke `src/data/level6.js` — narasi twist ditulis first-person ("Uangku terbatas…") sesuai aturan avatar Zara; opsi alasan & pengecoh buatan sendiri
- [x] Aktifkan Level 6 di `levels.js`, daftar di `config.js`, tambah `bg_level6` ke manifest aset
- [x] Uji lengkap di browser: pilih barang (salah→kurang→benar), prioritas (salah→benar), alasan (benar + refleksi "Kirim" tersimpan), merangkum (salah→benar + "Lewati" kosong), poin & `markLevelComplete` benar, nol JS error

---

## FASE 10 — Level 7: Misi Akhir

> ✅ Dikerjakan paling akhir setelah Level 1-6 matang. Level integrasi — reuse mekanik & data lama, **tanpa asset baru** (kecuali `bg_level7` opsional, placeholder otomatis).

- [x] **Level7Scene**: skenario "Festival membutuhkan 100 roti" (banner permanen + dialog pembuka, narasi diadaptasi first-person)
- [x] 6 langkah berurutan: (1) pilih bahan & (2) pilih alat → `buatPilihGrid` + data `level3.js`; (3) susun proses → helper baru generic `src/game/objects/urutanGrid.js` (`buatUrutan`, tap-to-sequence) + data `level3.js`; (4) pilih jalur distribusi, (5) tentukan tempat sampai, (6) tentukan pengguna → `QuizPanel`
- [x] Pertanyaan akhir HYBRID penutup: `QuizPanel` guided (Produksi → Distribusi → Konsumsi) + `ReflectionPanel` opsional
- [x] Tidak ada indikator baru — tiap langkah pakai indikator level asal mekaniknya (bahan/alat/urutan/akhir → menjelaskan, jalur → membandingkan, tempat/pengguna → merangkum); satu tabel `INDIKATOR_L7` di `data/level7.js`, mudah diubah kalau klien mau pemetaan lain
- [x] `markLevelComplete('level7')` + `catatJawaban()` ×7 (`l7-bahan/alat/urutan/jalur/tempat/pengguna/akhir`)
- [x] Data konten ke `src/data/level7.js` — **soal langkah 4-6, pengecoh, dan pertanyaan akhir dibuat sendiri** (brief hanya beri kerangka 6 langkah + pertanyaan akhir)
- [x] Aktifkan Level 7 di `levels.js` (`indikator: []`), daftar di `config.js`, tambah `bg_level7` (opsional) ke manifest aset
- [x] Uji lengkap Level 7 di browser: 7 langkah semua jalur (salah/benar), poin 10/5 benar, refleksi tersimpan, `markLevelComplete`, nol JS error
- [x] **Uji regresi Level 1-6** — lolos di FASE 13 (2 putaran penuh Menu → Ending); Level 3 & 4 belum dimigrasi ke helper `buatPilihGrid`/`buatUrutan` (sengaja, hindari regresi)

---

## FASE 11 — Penyelesaian Cerita & Assessment Akhir

- [x] Scene **penutup/ending** (`EndingScene`): Festival Produk Lokal berhasil, confetti mini (dilewati kalau `prefers-reduced-motion`), pesan penutup ramah
- [x] Tampilkan **total skor** + **breakdown skor per 7 indikator** — komponen baru `RingkasanPanel.svelte`; `getSkorSummary()` diperluas dengan `maksTotal`/`maksPerIndikator` (jumlah soal × 10) supaya tampil "skor/maks" + bar; bintang ramah (min. 1★; ≥50% 2★; ≥80% 3★)
- [x] **Catatan refleksi** (teks bebas hasil hybrid) ditampilkan di `<details>` "untuk guru / orang tua" — via `getRefleksiList()` baru; tidak memengaruhi skor
- [x] Opsi **ulangi dari awal** (dengan konfirmasi "Yakin? Semua skor dan progress akan dihapus" — Batal / Ya, ulangi) + **Ke Menu**; tombol menempel di dasar panel agar terlihat di HP landscape pendek
- [x] Uji di browser: data seed 9 soal → total/maks/bintang/breakdown/refleksi benar & konsisten; Batal menjaga data; "Ya, ulangi" mengosongkan `soalHasil`+`levelStatus` lalu ke Menu; kasus DB kosong aman (0/0, 1★, tanpa NaN/error)

---

## FASE 12 — Polish, Audio & Optimasi

- [ ] Tambahkan **audio** (SFX + BGM) dengan toggle mute — **ditunda atas permintaan** (file audio belum ada; toggle mute di HUD sudah tersimpan ke settings, tinggal disambungkan ke audio nanti)
- [x] Pas-kan animasi/transisi: fade antar-scene (`objects/transisi.js`, dilewati saat `prefers-reduced-motion`); **badge "+10/+5 Poin"** di feedback benar (DESIGN.md §11.4, tidak pernah "+0"; event `poin-didapat` dari `catatJawaban`); zona drop menyala saat kartu diseret di atasnya (Level 2); confetti ending
- [x] **Halaman Awal** dirapikan sesuai brief: sapaan first-person, narasi pembuka persis ("Halo! Aku Zara…" menyebut Pak Ali) setelah Mulai, panel "Tujuan Belajar" berisi Capaian Pembelajaran IPAS Fase C + cara bermain; "Mulai dari awal" sekarang minta konfirmasi (`KonfirmasiDialog.svelte`)
- [x] 🐛 **Bug laten diperbaiki**: keluar level lewat "‹ Menu" di tengah dialog/soal meninggalkan listener `once` yang bisa terpicu di scene berikutnya → dibersihkan saat scene shutdown (`bersihkanListenerUI()`); terverifikasi tidak ada dialog/soal "hantu"
- [~] **Optimasi asset**: aset asli belum ada → belum bisa dikonversi WebP. Yang sudah: font di-host sendiri (`@fontsource`, ~115 KB, **jalan offline**, 0 request Google Fonts), chunk Phaser terpisah; `dist` 2.0 MB, unduhan awal ≈ 535 KB gzip. **Tersisa: konversi/kompres WebP saat aset final masuk**
- [ ] Uji performa di **HP kelas menengah-bawah** — butuh perangkat fisik (belum bisa dari sini)
- [~] Keterbacaan teks & hit-area: diuji pada emulasi 812×375. Teks di kanvas dibesarkan (kartu 15→21px, banner 20→26px) karena kanvas 1280px menyusut ~0,63× di HP; tombol/kotak TTS ≥44px; tombol aksi panel soal/TTS/ringkasan menempel di dasar panel & spacing dipadatkan di layar pendek; tidak ada teks meluber di kartu. **Tersisa: cek di HP fisik**
- [x] Konsistensi warna kategori: semua sumber warna kategori lewat `data/design.js` / `tokens.css` (zona Level 2, panel materi L5/L6/Menu) — ditinjau lewat kode

---

## FASE 13 — Testing & QA

> Metode: "pemain otomatis" di halaman (dev) yang membaca kunci jawaban dari `src/data/*` lalu memainkan game lewat UI/scene yang sama seperti siswa, diverifikasi terhadap IndexedDB. Dua putaran penuh: (A) semua benar di percobaan pertama, (B) salah dulu di semua soal panel (14 pilihan ganda + 1 multi-select + TTS) lalu benar.

- [x] Uji alur penuh Menu → Level 1 → 2 → 3 → 4 → 5 → 6 → 7 → ending — 2 putaran penuh tanpa macet; 26 soal / 7 level tercatat & `levelStatus` 7/7 selesai
- [x] Uji **resume** dari tiap level — selesai 1…6 level → "LANJUTKAN" membuka Level 2…7 tepat; data bertahan setelah reload sungguhan; 🐛 **bug ditemukan & diperbaiki**: setelah semua 7 level selesai Menu menampilkan "MULAI" (tak bisa lihat hasil, dan memutar ulang Level 1 di atas progress lama) → sekarang tombol "**LIHAT HASIL**" → Ending
- [x] Uji **sistem poin** (10/5/0) konsisten — Putaran A: 26/26 soal = 10 poin, total **260/260**, ★★★; Putaran B: 16 soal = 5 poin & 10 soal = 10 poin, total **180/260** (persis prediksi), ★★. Badge "+10/+5 Poin" muncul di **semua** 42 feedback benar/salah yang sesuai (26 benar; 16 salah **tanpa** badge), termasuk alur di mana scene mencatat poin sebelum feedback tampil
- [x] Uji kolom refleksi bebas tersimpan tapi tidak memengaruhi skor — "Kirim" tersimpan (3 dari 5 prompt, sesuai skenario), "Lewati" tetap kosong, bagian refleksi di Ending tersembunyi kalau kosong; skor tidak berubah
- [~] Uji di beberapa browser — **hanya Chromium** (pane bawaan) yang bisa diuji dari sini. **Firefox, Safari, dan Safari iOS (orientasi) belum diuji** — perlu dicoba manual di perangkat/browser aslinya
- [x] Uji di beberapa ukuran/rasio layar — canvas FIT terpusat & utuh di 16:9 (1280×720), 18:9 (1280×640 → pillarbox 71px), 20:9 (1440×648 → 144px), 4:3 (1024×768 → letterbox 96px); overlay portrait tampil di viewport portrait; layar HP landscape 812×375 dicek di FASE 12
- [x] Uji reset progress berjalan bersih — Batal menjaga 26 soal; "Ya" mengosongkan `soalHasil`+`levelStatus`, tampil narasi pembuka, masuk Level 1 (dari Menu & dari Ending)
- [x] Cek tidak ada error di console — 0 exception JS pada 2 putaran penuh; yang tampak hanya 404 aset placeholder (diharapkan sampai aset asli masuk) & WebSocket HMR dev-server (hanya di dev, bukan di build)
- [ ] Belum dicakup: uji jalur salah untuk grid pilih (Level 3/6/7) & susun urutan pada putaran otomatis (sudah diuji manual per-fase di FASE 6/7/9/10), dan skenario keluar level lewat "‹ Menu" di tengah alur (pembersihan listener diuji di FASE 12)

---

## FASE 14 — Deploy

- [ ] `bun run build` — pastikan build sukses tanpa error
- [ ] Deploy ke **Vercel** (free tier)
- [ ] Uji versi production (loading asset via CDN, orientasi, resume, semua 7 level, skor)
- [ ] Siapkan dokumentasi singkat untuk klien (cara pakai / demo)

---

## Catatan Prioritas

- Urutan **FASE 0 → 3 wajib beres dulu** sebelum menyentuh level — sudah beres, ini fondasinya.
- **Pisahkan data konten dari logika** (folder `src/data/`) — makin penting sekarang karena 7 level + komponen hybrid reusable.
- **Level 7 jangan dikerjakan lebih dulu** dari Level 1-6 — ia reuse mekanik & asset, jadi harus menunggu semuanya matang (lihat FASE 10).
- Komponen assessment baru (TTS, susun kalimat, refleksi bebas) dibangun **reusable** sejak Level 3 (FASE 6) supaya Level 5, 6, 7 tinggal pakai ulang — jangan ditulis ulang tiap level.
