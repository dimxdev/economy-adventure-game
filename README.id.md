[English](README.md) | **Bahasa Indonesia**

# Economy Adventure

Economy Adventure adalah game simulasi edukasi berbasis browser untuk siswa sekolah dasar kelas 5 (sekitar 10 sampai 12 tahun). Judul lengkap proyeknya adalah "Pengembangan Media Game Simulasi 'Economy Adventure' Berbasis Web untuk Meningkatkan Pemahaman Konsep Siswa Kelas V". Game ini mengajarkan tiga kegiatan ekonomi (produksi, distribusi, dan konsumsi) dari kurikulum IPAS, dengan capaian pembelajaran Fase C: menerapkan kegiatan ekonomi masyarakat di lingkungan sekitar.

Game dimainkan dari sudut pandang orang pertama. Siswa berperan sebagai Zara, yang membantu Pak Ali dan warga Desa Sejahtera mempersiapkan Festival Produk Lokal. Materi ekonomi tidak diceramahkan di awal. Siswa belajar dengan menyelesaikan misi, dan setiap misi diakhiri penegasan konsep yang singkat. Pemahaman dinilai di dalam game itu sendiri, bukan lewat tes terpisah.

Semuanya berjalan di browser. Tidak ada backend dan tidak ada login, dan kemajuan disimpan secara lokal di setiap perangkat.

## Struktur game

Game berupa satu alur cerita yang bersambung dengan tujuh level.

| Level | Misi | Yang dilakukan siswa | Indikator yang dinilai |
|---|---|---|---|
| 1 | Misi Pengamatan | Mengeklik tokoh desa untuk mengamati kegiatan masing-masing, lalu menjawab soal pilihan ganda | Menafsirkan, memberikan contoh |
| 2 | Misi Klasifikasi | Mengisi teka-teki silang (TTS), lalu menyeret kartu ke Produksi, Distribusi, atau Konsumsi | Mengklasifikasikan |
| 3 | Petualangan Produksi | Mengikuti proses pembuatan roti: menyusun urutan langkah, lalu menjelaskan dengan kata sendiri | Menjelaskan |
| 4 | Jalur Distribusi | Soal pilihan ganda multi-pilih tentang persamaan dan perbedaan | Membandingkan |
| 5 | Misi Detektif Distribusi | Menganalisis kasus barang yang belum sampai, lalu menarik kesimpulan | Menyimpulkan |
| 6 | Misi Pasar | Memilih barang yang dibutuhkan dengan anggaran terbatas, lalu merangkum | Merangkum |
| 7 | Misi Akhir | Misi integrasi ("selamatkan festival", 100 roti) yang memakai ulang mekanik level sebelumnya | Tidak ada indikator baru |

Setelah level 7, adegan penutup menampilkan total skor, rincian skor untuk tujuh indikator, dan, pada bagian yang dapat dibuka untuk guru dan orang tua, catatan refleksi teks bebas yang ditulis siswa.

### Penilaian

Setiap soal bernilai memberi 10 poin untuk jawaban benar pada percobaan pertama, 5 poin untuk jawaban benar setelah umpan balik dan mencoba lagi, dan 0 jika siswa tidak pernah menjawab benar. Kolom refleksi teks disimpan tetapi tidak memengaruhi skor.

## Teknologi

| Bagian | Teknologi |
|---|---|
| Inti game | Phaser 3 (scene, drag and drop, scale manager) |
| Lapisan UI | Svelte 5 (menu, HUD, modal, overlay orientasi, panel kuis, TTS, dan refleksi) |
| Penyimpanan lokal | Dexie (IndexedDB) |
| Build | Vite, Bun |
| Font | Fredoka dan Nunito lewat `@fontsource` |
| Rencana hosting | Vercel (statis) |

Phaser dan UI Svelte berkomunikasi lewat event emitter di `src/game/eventBridge.js`. Konten setiap level disimpan di `src/data/`, terpisah dari logika game.

## Struktur proyek

```
src/
├── game/            # Konfigurasi Phaser, event bridge, scene (Boot, Preload, Menu, Level1 sampai Level7, Ending), objek yang dapat dipakai ulang
├── components/      # UI Svelte: HUD, kotak dialog, panel kuis, TTS, refleksi, ringkasan
├── services/        # db.js (Dexie) dan progress.js (kemajuan dan skor)
├── data/            # Konten per level, indikator, design token
└── styles/tokens.css
public/assets/       # Folder aset (karakter, ui, bg, level1 sampai level4, audio)
docs/                # project.md (brief), design.md (sistem desain), task.md (daftar tugas per fase)
```

## Memulai

Prasyarat: [Bun](https://bun.sh).

```bash
bun install
bun run dev        # server pengembangan
bun run build      # keluaran ke dist/
bun run preview    # pratinjau hasil build
```

Tidak ada variabel lingkungan yang diperlukan.

## Status

Menurut `docs/task.md`, ketujuh level, adegan penutup, dan ringkasan skor sudah diimplementasikan dan diuji dengan permainan penuh otomatis di Chromium. Folder aset di `public/assets/` saat ini kosong, sehingga game memakai grafik placeholder. Audio, pengujian di browser lain dan di ponsel kelas menengah sungguhan, serta deployment ke Vercel masih menjadi pekerjaan yang tersisa.

## Konteks

Dibuat untuk klien, mengikuti brief tertulis dan sistem desain yang disimpan di `docs/`. Lihat `docs/project.md`, `docs/design.md`, dan `docs/task.md` untuk spesifikasi lengkap.
