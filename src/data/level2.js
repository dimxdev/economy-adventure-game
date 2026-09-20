/**
 * Konten Level 2 — Misi Klasifikasi ("Kelompokkan Kegiatan Ekonomi!")
 * Teks & struktur mengikuti PROJECT.md §4 Level 2 persis.
 *
 * Indikator terkait: Mengklasifikasikan (satu-satunya di level ini — PROJECT.md §5.1).
 * Dua "soal" tercatat terpisah lewat catatJawaban() supaya masing-masing punya
 * tracking percobaan/poin sendiri: TTS (l2-tts) dan drag-drop (l2-klasifikasi).
 */

/**
 * Grid TTS — 3 kata saling berpotongan (crossword asli, bukan sekadar 3 kolom
 * lepas): PRODUKSI (turun, kol 0) × DISTRIBUSI (mendatar, baris 3, berpotongan
 * huruf "D") × KONSUMSI (turun, kol 8, berpotongan huruf "S" dengan DISTRIBUSI).
 */
export const TTS_L2 = {
  idSoal: 'l2-tts',
  rows: 8,
  cols: 10,
  feedbackBenar: 'Hebat! Semua jawaban teka-teki silang benar.',
  feedbackSalah: 'Ada jawaban yang belum tepat, coba periksa lagi ya.',
  words: [
    {
      id: 'produksi',
      nomor: 1,
      arah: 'bawah',
      row: 0,
      col: 0,
      jawaban: 'PRODUKSI',
      definisi: 'Kegiatan ekonomi yang menghasilkan/membuat barang.',
    },
    {
      id: 'distribusi',
      nomor: 2,
      arah: 'kanan',
      row: 3,
      col: 0,
      jawaban: 'DISTRIBUSI',
      definisi: 'Kegiatan ekonomi yang menyalurkan/mengantarkan barang.',
    },
    {
      id: 'konsumsi',
      nomor: 3,
      arah: 'bawah',
      row: 0,
      col: 8,
      jawaban: 'KONSUMSI',
      definisi: 'Kegiatan ekonomi yang menggunakan barang/jasa untuk memenuhi kebutuhan sehari-hari.',
    },
  ],
};

/** 6 kartu drag & drop ke 3 kategori — PROJECT.md §4 Level 2 tabel persis. */
export const KARTU_KLASIFIKASI_L2 = {
  idSoal: 'l2-klasifikasi',
  feedbackBenar: 'Hebat! Kamu berhasil mengelompokkan kegiatan ekonomi.',
  feedbackSalah: 'Coba perhatikan kembali kegiatan yang dilakukan tokoh tersebut.',
  kartu: [
    { id: 'petani', teks: 'Petani menghasilkan padi', kategori: 'produksi' },
    { id: 'pabrik', teks: 'Pabrik membuat roti', kategori: 'produksi' },
    { id: 'kurir', teks: 'Kurir mengantarkan barang', kategori: 'distribusi' },
    { id: 'pedagang', teks: 'Pedagang menyalurkan barang', kategori: 'distribusi' },
    { id: 'ibu', teks: 'Ibu membeli beras', kategori: 'konsumsi' },
    { id: 'anak', teks: 'Anak memakan roti', kategori: 'konsumsi' },
  ],
};

export const DIALOG_L2 = {
  intro:
    'Aku menemukan kartu-kartu aktivitas warga yang tercampur di booth ini! Ada juga kartu petunjuk di meja booth.',
  ajakanTts: 'Yuk isi kartu petunjuk pertama ini — teka-teki silangnya!',
  ajakanKlasifikasi: 'Sekarang kartu petunjuk kedua: kelompokkan kartu aktivitas ke kategori yang tepat!',
  penutup: 'Semua kartu sudah tersusun rapi! Yuk lanjut ke booth berikutnya.',
};
