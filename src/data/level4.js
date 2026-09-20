/**
 * Konten Level 4 — Jalur Distribusi ("Bagaimana Barang Sampai ke Pembeli?")
 * Dua jalur produk TIDAK berubah dari rencana lama (PROJECT.md §4 Level 4).
 * Indikator 5 (Membandingkan) BARU — soal multi-select persamaan & perbedaan.
 *
 * Indikator terkait: Membandingkan (satu-satunya di level ini — PROJECT.md §5.1).
 * 3 "soal" tercatat lewat catatJawaban(): l4-jalur-beras, l4-jalur-roti, l4-membandingkan.
 */

export const JALUR_BERAS = [
  { id: 'petani', teks: 'Petani', urutan: 1 },
  { id: 'penggilingan', teks: 'Penggilingan Padi', urutan: 2 },
  { id: 'distributor-beras', teks: 'Distributor', urutan: 3 },
  { id: 'pasar', teks: 'Pasar', urutan: 4 },
  { id: 'konsumen-beras', teks: 'Konsumen', urutan: 5 },
];

export const JALUR_ROTI = [
  { id: 'pabrik', teks: 'Pabrik', urutan: 1 },
  { id: 'distributor-roti', teks: 'Distributor', urutan: 2 },
  { id: 'toko', teks: 'Toko', urutan: 3 },
  { id: 'konsumen-roti', teks: 'Konsumen', urutan: 4 },
];

/**
 * Soal Indikator 5 (Membandingkan) — 4 pernyataan benar persis dari
 * PROJECT.md §4 Level 4 (2 persamaan + 2 perbedaan) + 3 pengecoh buatan
 * sendiri (brief tidak menyediakan pengecoh, hanya pernyataan target).
 * Benar hanya jika siswa memilih PERSIS 4 pernyataan yang benar, tidak kurang/lebih.
 */
export const SOAL_MEMBANDINGKAN_L4 = {
  idSoal: 'l4-membandingkan',
  pertanyaan: 'Apa persamaan dan perbedaan perjalanan beras dan roti sampai kepada konsumen?',
  opsi: [
    { id: 'persamaan-1', teks: 'Beras dan roti sama-sama merupakan barang yang diproduksi.', benar: true },
    { id: 'persamaan-2', teks: 'Beras dan roti sama-sama disalurkan sebelum sampai kepada konsumen.', benar: true },
    { id: 'perbedaan-1', teks: 'Beras berasal dari petani dan melalui penggilingan.', benar: true },
    {
      id: 'perbedaan-2',
      teks: 'Roti berasal dari pabrik dan langsung didistribusikan melalui distributor.',
      benar: true,
    },
    { id: 'pengecoh-1', teks: 'Beras dan roti sama-sama tidak melalui proses distribusi.', benar: false },
    { id: 'pengecoh-2', teks: 'Roti juga melalui proses penggilingan seperti beras.', benar: false },
    { id: 'pengecoh-3', teks: 'Beras dan roti sampai ke konsumen tanpa melalui distributor.', benar: false },
  ],
  feedbackBenar: 'Benar! Kamu berhasil membandingkan jalur distribusi beras dan roti.',
  feedbackSalah: 'Belum tepat, coba periksa lagi persamaan dan perbedaannya.',
};

export const DIALOG_L4 = {
  pakDimas:
    'Semua produk sudah berhasil dibuat. Namun produk belum dapat dinikmati masyarakat. Bantu Pak Dimas mengirimkan barang ke tempat yang tepat sebelum Festival Produk Lokal dimulai.',
  instruksiBeras: 'Susun jalur distribusi BERAS dari petani sampai ke konsumen',
  instruksiRoti: 'Sekarang susun jalur distribusi ROTI dari pabrik sampai ke konsumen',
  // teks feedback urutan salah/benar buatan sendiri (brief tidak memberi teks persis untuk misi ini)
  feedbackUrutanBenar: 'Urutan jalur distribusinya tepat!',
  feedbackUrutanSalah: 'Urutannya belum tepat — coba perhatikan lagi tahapan yang tidak boleh dilompati.',
};
