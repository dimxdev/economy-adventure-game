import { KATEGORI } from './design.js';

/**
 * Teks Halaman Awal (PROJECT.md §1, §2, §4). Bisa direvisi klien tanpa
 * menyentuh kode scene.
 */

/** Sapaan singkat di menu (first-person — Zara = avatar siswa). */
export const SAPAAN_MENU = '"Halo! Aku Zara.\nYuk, ikut berpetualang bersamaku!"';

/** Narasi pembuka setelah Mulai — teks persis dari brief klien (PROJECT.md §2). */
export const NARASI_PEMBUKA =
  'Halo! Aku Zara. Hari ini aku akan membantu Pak Ali sebagai ketua pelaksana dan warga Desa Sejahtera mempersiapkan Festival Produk Lokal. Namun sebelum itu, aku harus memahami bagaimana kegiatan ekonomi berlangsung. Yuk, ikut berpetualang bersamaku!';

/** Panel "Tujuan Belajar": Capaian Pembelajaran resmi + petunjuk bermain + 3 kegiatan ekonomi. */
export const TUJUAN_BELAJAR = {
  judul: 'Tujuan Belajar',
  poin: [
    {
      label: 'Capaian Pembelajaran',
      teks: 'IPAS Fase C: menerapkan kegiatan ekonomi masyarakat di lingkungan sekitar.',
      warna: 'var(--c-ink)',
    },
    {
      label: 'Cara bermain',
      teks: 'Ketuk atau seret untuk menjawab. Kalau belum tepat, jangan khawatir — kamu boleh mencoba lagi. Benar di percobaan pertama dapat 10 poin!',
      warna: 'var(--c-ink)',
    },
    { label: KATEGORI.produksi.label, teks: 'Kegiatan menghasilkan barang atau jasa.', warna: KATEGORI.produksi.css },
    {
      label: KATEGORI.distribusi.label,
      teks: 'Kegiatan menyalurkan barang dari produsen sampai ke konsumen.',
      warna: KATEGORI.distribusi.css,
    },
    {
      label: KATEGORI.konsumsi.label,
      teks: 'Kegiatan memakai atau menghabiskan barang dan jasa.',
      warna: KATEGORI.konsumsi.css,
    },
  ],
  tombol: 'Siap!',
};
