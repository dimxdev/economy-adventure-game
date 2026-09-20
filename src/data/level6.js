import { KATEGORI } from './design.js';

/**
 * Konten Level 6 — Misi Pasar ("Pilih Barang yang Dibutuhkan!")
 * Mengikuti PROJECT.md §4 Level 6. Brief hanya memberi daftar barang, jawaban
 * benar Misi 1, teks twist budget, dan target kalimat rangkuman — opsi alasan,
 * pengecoh, dan teks feedback di bawah dibuat sendiri (ditandai komentar).
 * Narasi twist ditulis first-person ("Uangku…") mengikuti aturan avatar Zara
 * (PROJECT.md §2), bukan "Ia" seperti di brief.
 *
 * Indikator terkait: Merangkum (satu-satunya di level ini — PROJECT.md §5.1).
 * Soal tercatat via catatJawaban(): l6-barang, l6-prioritas, l6-alasan, l6-indikator7.
 * Ikon barang = emoji PLACEHOLDER (aset asli barang_* — PROJECT.md §10.9).
 */

export const BARANG_L6 = [
  { id: 'beras', label: 'Beras', emoji: '🍚', makanan: true },
  { id: 'roti', label: 'Roti', emoji: '🍞', makanan: true },
  { id: 'sayuran', label: 'Sayuran', emoji: '🥬', makanan: true },
  { id: 'airminum', label: 'Air Minum', emoji: '💧', makanan: true },
  { id: 'sepatu', label: 'Sepatu', emoji: '👟', makanan: false },
  { id: 'buku', label: 'Buku', emoji: '📚', makanan: false },
  { id: 'mainan', label: 'Mainan', emoji: '🧸', makanan: false },
];

export const FEEDBACK_BARANG_L6 = {
  benar: 'Tepat! Festival membutuhkan makanan dan minuman untuk pengunjung, jadi pilihanmu sudah sesuai.',
  kurang: 'Pilihanmu sudah benar, tapi masih ada makanan atau minuman yang belum kamu pilih.',
  salah: 'Ada barang yang bukan makanan atau minuman. Ingat, festival membutuhkan makanan untuk para pengunjung.',
};

/** Twist budget — pilih barang paling dibutuhkan (semua makanan/minuman dianggap benar). */
export const SOAL_PRIORITAS_L6 = {
  idSoal: 'l6-prioritas',
  pertanyaan: 'Uangku hanya cukup untuk satu barang dulu. Barang mana yang paling dibutuhkan pengunjung festival?',
  opsi: BARANG_L6.map((b) => ({
    id: b.id,
    teks: `${b.emoji} ${b.label}`,
    benar: b.makanan,
    feedback: b.makanan
      ? 'Betul! Makanan dan minuman adalah kebutuhan yang harus dipenuhi lebih dahulu.'
      : 'Barang itu bukan makanan atau minuman. Festival lebih dulu membutuhkan makanan dan minuman untuk pengunjung.',
  })),
};

export const SOAL_ALASAN_L6 = {
  idSoal: 'l6-alasan',
  pertanyaan: 'Mengapa kamu memilih barang itu lebih dulu?',
  opsi: [
    { id: 'a', teks: 'Karena makanan dan minuman termasuk kebutuhan yang harus dipenuhi lebih dahulu.', benar: true },
    { id: 'b', teks: 'Karena bentuknya paling bagus dan menarik.', benar: false },
    { id: 'c', teks: 'Karena harganya paling murah dari semua barang.', benar: false },
    { id: 'd', teks: 'Karena aku sendiri paling menyukainya.', benar: false },
  ],
  feedbackBenar: 'Benar! Saat uang terbatas, kita mendahulukan kebutuhan dibanding keinginan.',
  feedbackSalah: 'Belum tepat. Ingat, uang terbatas berarti kita harus mendahulukan apa yang paling dibutuhkan.',
};

export const REFLEKSI_ALASAN_L6 = {
  idSoal: SOAL_ALASAN_L6.idSoal,
  judul: 'Ceritakan Alasanmu',
  pertanyaan: 'Coba ceritakan dengan katamu sendiri, kenapa kamu memilih barang itu?',
};

/** Info pendukung sebelum merangkum — MateriPanel, warna kategori konsisten (DESIGN.md §3). */
export const INFO_PENDUKUNG_L6 = {
  judul: 'Sebelum Merangkum',
  poin: [
    { label: KATEGORI.produksi.label, teks: 'Kegiatan yang menghasilkan barang.', warna: KATEGORI.produksi.css },
    { label: KATEGORI.distribusi.label, teks: 'Kegiatan yang menyalurkan barang.', warna: KATEGORI.distribusi.css },
    {
      label: KATEGORI.konsumsi.label,
      teks: 'Kegiatan menggunakan barang untuk memenuhi kebutuhan.',
      warna: KATEGORI.konsumsi.css,
    },
  ],
  tombol: 'Lanjut',
};

/** Hybrid Indikator 7 (Merangkum) — target kalimat persis PROJECT.md §4 Level 6. */
export const SOAL_MERANGKUM_L6 = {
  idSoal: 'l6-indikator7',
  pertanyaan: 'Rangkum perjalanan barang dari produsen sampai digunakan oleh konsumen!',
  opsi: [
    {
      id: 'a',
      teks: 'Barang dibuat melalui kegiatan produksi, kemudian disalurkan melalui kegiatan distribusi, dan akhirnya digunakan oleh konsumen melalui kegiatan konsumsi.',
      benar: true,
    },
    {
      id: 'b',
      teks: 'Barang dibuat melalui kegiatan konsumsi, kemudian disalurkan melalui kegiatan produksi, dan akhirnya digunakan melalui kegiatan distribusi.',
      benar: false,
    },
    {
      id: 'c',
      teks: 'Barang langsung digunakan oleh konsumen tanpa melalui kegiatan produksi dan distribusi.',
      benar: false,
    },
    {
      id: 'd',
      teks: 'Barang disalurkan melalui distribusi lebih dulu, baru dibuat melalui produksi, lalu digunakan melalui konsumsi.',
      benar: false,
    },
  ],
  feedbackBenar:
    'Benar! Barang dibuat (produksi), disalurkan (distribusi), lalu digunakan konsumen (konsumsi).',
  feedbackSalah: 'Belum tepat, coba ingat lagi urutan perjalanan barang dari info pendukung tadi.',
};

export const REFLEKSI_MERANGKUM_L6 = {
  idSoal: SOAL_MERANGKUM_L6.idSoal,
  judul: 'Ceritakan dengan Bahasamu',
  pertanyaan: 'Coba rangkum lagi perjalanan barang itu dengan kata-katamu sendiri.',
};

export const DIALOG_L6 = {
  cerita: 'Produksi dan distribusi sudah selesai. Sekarang aku pergi ke pasar untuk membeli barang yang dibutuhkan Festival!',
  pertanyaanFestival: 'Festival membutuhkan makanan untuk para pengunjung. Barang apa saja yang harus dipilih?',
  twist: 'Uangku terbatas. Aku harus memilih barang yang paling dibutuhkan terlebih dahulu.',
  keRangkum: 'Barang sudah kubeli! Sekarang coba kita rangkum perjalanan barang tadi.',
  instruksiBarang: 'Pilih semua barang yang dibutuhkan Festival',
};
