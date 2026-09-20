/**
 * Konten Level 5 — Misi Detektif Distribusi ("Barang Belum Sampai!")
 * Teks cerita & kasus mengikuti PROJECT.md §4 Level 5 persis. Brief hanya
 * memberi INTI jawaban benar (bukan daftar opsi pilihan ganda) — opsi &
 * pengecoh di bawah dibuat sendiri, ditandai di komentar masing-masing.
 *
 * Indikator terkait: Menyimpulkan (satu-satunya di level ini — PROJECT.md §5.1).
 * 3 "soal" tercatat lewat catatJawaban(): l5-kasus1, l5-kasus2, l5-indikator6 (hybrid).
 *
 * Tampilan jalur bermasalah: reuse "kartu jalur" ala Level 4, tapi non-interaktif
 * — tahap yang dilompati ditampilkan sebagai kartu "?" (placeholder ikon
 * icon_tandatanya — PROJECT.md §10.8), bukan aset baru per tahap.
 */

export const KASUS_1_L5 = {
  idSoal: 'l5-kasus1',
  tampilan: ['Petani', '?', '?', '?', 'Konsumen'], // lompat: penggilingan, distributor, pasar
  pertanyaan: 'Apa yang salah dengan jalur tersebut?',
  opsi: [
    { id: 'a', teks: 'Barang belum melalui proses penyaluran yang tepat.', benar: true },
    { id: 'b', teks: 'Petani tidak menghasilkan barang yang cukup.', benar: false },
    { id: 'c', teks: 'Konsumen tidak membutuhkan barang tersebut.', benar: false },
    { id: 'd', teks: 'Barang tersebut terlalu mahal untuk dijual.', benar: false },
  ],
  feedbackBenar: 'Benar! Barang harus melalui proses penyaluran (distribusi) yang tepat sebelum sampai ke konsumen.',
  feedbackSalah: 'Belum tepat, coba perhatikan lagi tahapan apa yang hilang dari jalur tersebut.',
};

export const KASUS_2_L5 = {
  idSoal: 'l5-kasus2',
  tampilan: ['Pabrik', '?', '?', 'Konsumen'], // lompat: distributor, toko
  pertanyaan: 'Menurutmu, apa yang mungkin terjadi jika barang tidak disalurkan melalui jalur yang sesuai?',
  opsi: [
    { id: 'a', teks: 'Barang bisa terlambat atau tidak sampai ke konsumen dengan baik.', benar: true },
    { id: 'b', teks: 'Barang akan menjadi lebih murah.', benar: false },
    { id: 'c', teks: 'Barang otomatis sampai ke pembeli tanpa masalah.', benar: false },
    { id: 'd', teks: 'Tidak ada pengaruh apa pun terhadap barang.', benar: false },
  ],
  feedbackBenar:
    'Betul! Kalau tidak disalurkan melalui jalur yang tepat, barang bisa terlambat, rusak, atau tidak sampai ke konsumen dengan baik.',
  feedbackSalah: 'Belum tepat, pikirkan lagi apa akibatnya kalau tahapan distribusi dilewati.',
};

/** Info pendukung sebelum soal menyimpulkan — ditampilkan lewat MateriPanel (reuse). */
export const INFO_PENDUKUNG_L5 = {
  judul: 'Sebelum Menyimpulkan',
  poin: [
    { label: '1', teks: 'Barang harus disalurkan dari produsen.', warna: 'var(--c-kategori-distribusi)' },
    { label: '2', teks: 'Distributor membantu menyalurkan barang.', warna: 'var(--c-kategori-distribusi)' },
    { label: '3', teks: 'Barang kemudian sampai kepada konsumen.', warna: 'var(--c-kategori-distribusi)' },
  ],
  tombol: 'Lanjut',
};

/**
 * Soal hybrid Indikator 6 (Menyimpulkan) — guided (dinilai) + refleksi bebas.
 * Target jawaban persis PROJECT.md §4 Level 5. 3 pengecoh dibuat sendiri.
 */
export const SOAL_HYBRID_L5 = {
  idSoal: 'l5-indikator6',
  pertanyaan: 'Apa kesimpulanmu tentang kegiatan distribusi?',
  opsi: [
    {
      id: 'a',
      teks: 'Distribusi merupakan kegiatan menyalurkan barang dari produsen agar dapat sampai kepada konsumen.',
      benar: true,
    },
    { id: 'b', teks: 'Distribusi merupakan kegiatan menghasilkan barang dari bahan mentah.', benar: false },
    { id: 'c', teks: 'Distribusi merupakan kegiatan menggunakan barang untuk memenuhi kebutuhan.', benar: false },
    { id: 'd', teks: 'Distribusi hanya terjadi jika konsumen memintanya secara langsung.', benar: false },
  ],
  feedbackBenar:
    'Benar! Distribusi merupakan kegiatan menyalurkan barang dari produsen agar dapat sampai kepada konsumen.',
  feedbackSalah: 'Belum tepat, coba ingat lagi info pendukung tadi.',
};

export const REFLEKSI_L5 = {
  idSoal: SOAL_HYBRID_L5.idSoal,
  judul: 'Ceritakan dengan Bahasamu',
  pertanyaan: 'Coba jelaskan lagi dengan katamu sendiri, mengapa kegiatan distribusi itu penting.',
};

export const DIALOG_L5 = {
  laporan: 'Waduh! Ada barang yang belum sampai ke toko. Bantu Zara menemukan apa yang menyebabkan masalah distribusi!',
  keKasus2: 'Nah, sekarang ada satu jalur lagi yang bermasalah. Yuk kita cari tahu bersama!',
  keSimpulan: 'Setelah dua kasus itu, coba kita simpulkan bersama tentang kegiatan distribusi.',
};
