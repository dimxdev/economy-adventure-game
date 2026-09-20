import { INDIKATOR } from './indikator.js';

/**
 * Konten Level 7 — Misi Akhir ("Selamatkan Festival Produk Lokal!")
 * Level integrasi: me-reuse DATA bahan/alat/proses dari level3.js — TIDAK ada
 * asset atau data konten baru untuk 3 langkah pertama (PROJECT.md §4 Level 7).
 *
 * Brief hanya merinci 6 langkah + pertanyaan akhir, TANPA soal/opsi untuk
 * langkah 4-6 dan pertanyaan akhir. Soal, opsi, pengecoh, dan teks feedback di
 * bawah dibuat sendiri (bagian yang dibuat sendiri ditandai). Langkah 4-6 dibuat
 * sebagai pilihan ganda ("memilih/menentukan") — jalur distribusi roti mengikuti
 * Level 4 (Pabrik → Distributor → Toko → Konsumen).
 *
 * INDIKATOR: Level 7 tidak punya indikator baru (PROJECT.md §5.1), jadi tiap
 * langkah memakai indikator dari level asal mekaniknya, supaya breakdown skor
 * per indikator tidak menyimpang. Ubah di tabel INDIKATOR_L7 kalau klien
 * menginginkan pemetaan lain — cukup satu tempat ini.
 */
export const INDIKATOR_L7 = {
  bahan: INDIKATOR.MENJELASKAN, // asal: Level 3
  alat: INDIKATOR.MENJELASKAN, // asal: Level 3
  urutan: INDIKATOR.MENJELASKAN, // asal: Level 3
  jalur: INDIKATOR.MEMBANDINGKAN, // asal: Level 4 (jalur distribusi)
  tempat: INDIKATOR.MERANGKUM, // asal: alur produksi→distribusi→konsumsi (Level 6)
  pengguna: INDIKATOR.MERANGKUM,
  akhir: INDIKATOR.MENJELASKAN, // kata kerja soal: "Jelaskan…"
};

export const FEEDBACK_PILIH_L7 = {
  benar: 'Keren! Kamu sudah memilih dengan tepat.',
  kurang: 'Pilihanmu hampir sempurna, masih ada yang kurang. Coba ingat lagi pelajaran tadi.',
  salah: 'Sepertinya ada yang salah. Coba ingat lagi bahan dan alat pembuat roti yang sudah kamu pelajari.',
};

export const FEEDBACK_URUTAN_L7 = {
  benar: 'Urutan prosesnya tepat!',
  salah: 'Urutannya belum tepat, coba susun ulang ya.',
};

/** Langkah 4 — memilih jalur distribusi roti. */
export const SOAL_JALUR_L7 = {
  idSoal: 'l7-jalur',
  pertanyaan: 'Jalur distribusi mana yang tepat agar roti dari pabrik sampai ke pengunjung festival?',
  opsi: [
    { id: 'a', teks: 'Pabrik → Distributor → Toko → Konsumen', benar: true },
    { id: 'b', teks: 'Pabrik → Konsumen', benar: false },
    { id: 'c', teks: 'Petani → Penggilingan Padi → Distributor → Pasar → Konsumen', benar: false },
    { id: 'd', teks: 'Pabrik → Toko → Distributor → Konsumen', benar: false },
  ],
  feedbackBenar: 'Benar! Roti dari pabrik disalurkan lewat distributor ke toko sebelum sampai ke konsumen.',
  feedbackSalah: 'Belum tepat. Ingat jalur roti: pabrik, distributor, toko, lalu konsumen.',
};

/** Langkah 5 — menentukan tempat barang sampai. */
export const SOAL_TEMPAT_L7 = {
  idSoal: 'l7-tempat',
  pertanyaan: 'Setelah disalurkan oleh distributor, di mana roti sampai supaya bisa dibeli pengunjung festival?',
  opsi: [
    { id: 'a', teks: 'Di toko', benar: true },
    { id: 'b', teks: 'Di penggilingan padi', benar: false },
    { id: 'c', teks: 'Di pabrik roti', benar: false },
    { id: 'd', teks: 'Di sawah', benar: false },
  ],
  feedbackBenar: 'Betul! Roti sampai di toko, tempat pengunjung bisa membelinya.',
  feedbackSalah: 'Belum tepat. Pikirkan tempat yang menjual roti kepada pembeli.',
};

/** Langkah 6 — menentukan siapa yang menggunakan barang. */
export const SOAL_PENGGUNA_L7 = {
  idSoal: 'l7-pengguna',
  pertanyaan: 'Siapa yang menggunakan roti tersebut untuk memenuhi kebutuhannya?',
  opsi: [
    { id: 'a', teks: 'Pengunjung festival (konsumen)', benar: true },
    { id: 'b', teks: 'Petani', benar: false },
    { id: 'c', teks: 'Distributor', benar: false },
    { id: 'd', teks: 'Pabrik yang membuat roti', benar: false },
  ],
  feedbackBenar: 'Tepat! Konsumen menggunakan barang untuk memenuhi kebutuhannya.',
  feedbackSalah: 'Belum tepat. Ingat, yang menggunakan barang untuk memenuhi kebutuhan disebut konsumen.',
};

/** Pertanyaan akhir HYBRID (penutup seluruh game) — guided + refleksi opsional. */
export const SOAL_AKHIR_L7 = {
  idSoal: 'l7-akhir',
  pertanyaan: 'Jelaskan bagaimana roti dapat sampai dan digunakan oleh pengunjung Festival Produk Lokal!',
  opsi: [
    {
      id: 'a',
      teks: 'Roti dibuat melalui kegiatan produksi, kemudian disalurkan melalui kegiatan distribusi dari pabrik lewat distributor ke toko, dan akhirnya digunakan oleh pengunjung festival melalui kegiatan konsumsi.',
      benar: true,
    },
    {
      id: 'b',
      teks: 'Roti digunakan pengunjung lebih dulu, kemudian disalurkan oleh distributor, dan terakhir dibuat di pabrik.',
      benar: false,
    },
    {
      id: 'c',
      teks: 'Roti dibuat oleh pengunjung festival, lalu disalurkan kembali ke pabrik.',
      benar: false,
    },
    {
      id: 'd',
      teks: 'Roti langsung sampai ke pengunjung tanpa dibuat dan tanpa disalurkan.',
      benar: false,
    },
  ],
  feedbackBenar:
    'Benar! Roti melalui produksi, distribusi, dan konsumsi sampai digunakan pengunjung festival.',
  feedbackSalah: 'Belum tepat, coba ingat lagi urutan produksi → distribusi → konsumsi.',
};

export const REFLEKSI_L7 = {
  idSoal: SOAL_AKHIR_L7.idSoal,
  judul: 'Ceritakan dengan Bahasamu',
  pertanyaan: 'Coba jelaskan dengan katamu sendiri, bagaimana roti bisa sampai dan digunakan pengunjung festival.',
};

export const DIALOG_L7 = {
  // narasi brief ("Bantu Zara…") diadaptasi first-person sesuai aturan avatar Zara
  cerita:
    'Festival akan dimulai! Semua kegiatan ekonomi harus berjalan dengan baik. Festival membutuhkan 100 roti — ayo pastikan produksi, distribusi, dan konsumsi berjalan dengan tepat!',
  skenario: 'Misi: siapkan 100 roti untuk Festival Produk Lokal',
  l1: 'Langkah 1 — Pilih BAHAN untuk membuat roti',
  l2: 'Langkah 2 — Pilih ALAT untuk membuat roti',
  l3: 'Langkah 3 — Susun PROSES pembuatan roti',
  l4: 'Langkah 4 — Pilih JALUR DISTRIBUSI',
  l5: 'Langkah 5 — Tentukan TEMPAT roti sampai',
  l6: 'Langkah 6 — Tentukan siapa yang MENGGUNAKAN roti',
  keAkhir: 'Semua langkah sudah beres! Sekarang coba jelaskan perjalanan roti kita.',
};
