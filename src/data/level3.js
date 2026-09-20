/**
 * Konten Level 3 — Petualangan Produksi ("Bagaimana Roti Dibuat?")
 * Teks & daftar bahan/alat mengikuti PROJECT.md §4 Level 3 persis — termasuk
 * daftar jebakan yang SUDAH DIREVISI (bawang/jeruk/minyak, alat pembakaran/
 * kompor/katel/blender), BUKAN daftar lama (bola/sepatu/wajan/helm dst).
 *
 * Semua item pakai ikon emoji sebagai PLACEHOLDER visual (belum ada asset asli
 * bahan_..., alat_..., jebakan_... — lihat PROJECT.md §10.6 untuk nama file final).
 * Beberapa jebakan sengaja diberi emoji sama dengan pasangan aslinya (oven vs
 * alat pembakaran, mixer vs blender) — melatih siswa membaca label, bukan
 * cuma menebak dari ikon (DESIGN.md §10 aksesibilitas: jangan andalkan ikon saja).
 *
 * Indikator terkait: Menjelaskan (satu-satunya di level ini — PROJECT.md §5.1).
 * 4 "soal" tercatat terpisah lewat catatJawaban(): l3-bahan, l3-alat,
 * l3-urutan, l3-indikator4 (hybrid).
 */

export const BAHAN_BENAR = [
  { id: 'tepung', label: 'Tepung', emoji: '🌾' },
  { id: 'ragi', label: 'Ragi', emoji: null },
  { id: 'air', label: 'Air', emoji: '💧' },
  { id: 'gula', label: 'Gula', emoji: '🍬' },
  { id: 'garam', label: 'Garam', emoji: '🧂' },
  { id: 'telur', label: 'Telur', emoji: '🥚' },
  { id: 'mentega', label: 'Mentega', emoji: '🧈' },
];

export const BAHAN_JEBAKAN = [
  { id: 'bawang', label: 'Bawang', emoji: '🧅' },
  { id: 'jeruk', label: 'Jeruk', emoji: '🍊' },
  { id: 'minyak', label: 'Minyak', emoji: '🛢️' },
];

export const ALAT_BENAR = [
  { id: 'oven', label: 'Oven', emoji: '🔥' },
  { id: 'mixer', label: 'Mixer', emoji: '🌀' },
  { id: 'wadah', label: 'Wadah', emoji: '🥣' },
  { id: 'timbangan', label: 'Timbangan', emoji: '⚖️' },
  { id: 'loyang', label: 'Loyang', emoji: null },
  { id: 'sendok', label: 'Sendok', emoji: '🥄' },
];

export const ALAT_JEBAKAN = [
  { id: 'alat-pembakaran', label: 'Alat Pembakaran', emoji: '🔥' },
  { id: 'kompor', label: 'Kompor', emoji: '🍳' },
  { id: 'katel', label: 'Katel', emoji: '🫕' },
  { id: 'blender', label: 'Blender', emoji: '🌀' },
];

/** Misi 3 — urutan proses produksi roti (5 kartu, urutan benar 1-5). */
export const PROSES_L3 = [
  { id: 'campur', teks: 'Campur bahan', urutan: 1 },
  { id: 'uleni', teks: 'Uleni adonan', urutan: 2 },
  { id: 'panggang', teks: 'Panggang', urutan: 3 },
  { id: 'matang', teks: 'Adonan matang', urutan: 4 },
  { id: 'kemasan', teks: 'Masukkan ke kemasan', urutan: 5 },
];

/** Feedback 3-tier Misi 1 & 2 — teks persis PROJECT.md §4 Level 3. */
export const FEEDBACK_PILIH_L3 = {
  benar: 'Keren! Kamu sudah memilih bahan dan alat dengan tepat.',
  kurang: 'Pilihanmu hampir sempurna, perhatikan kembali bahan dan alat yang kurang.',
  salah: 'Sepertinya ada yang salah, coba perhatikan kembali bahan dan alat yang dibutuhkan sesuai dengan informasi yang didapatkan dari Pak Budi.',
};

/** Soal hybrid Indikator 4 (Menjelaskan) — guided (dinilai) + refleksi bebas (tidak dinilai). */
export const SOAL_HYBRID_L3 = {
  idSoal: 'l3-indikator4',
  pertanyaan:
    'Kamu telah berhasil mengurutkan proses produksi roti, sekarang jelaskan dengan bahasamu secara rinci bagaimana proses produksi roti hingga pada tahap pengemasan!',
  opsi: [
    {
      id: 'a',
      teks: 'Bahan-bahan dicampur, adonan diuleni, kemudian dipanggang hingga matang, lalu dimasukkan ke dalam kemasan.',
      benar: true,
    },
    {
      id: 'b',
      teks: 'Adonan dipanggang lebih dulu, baru dicampur dengan bahan lain, kemudian dikemas.',
      benar: false,
    },
    { id: 'c', teks: 'Bahan dicampur lalu langsung dimasukkan ke kemasan tanpa dipanggang.', benar: false },
    {
      id: 'd',
      teks: 'Adonan diuleni dahulu sebelum bahan-bahan dicampur, lalu dipanggang dan dikemas.',
      benar: false,
    },
  ],
  feedbackBenar:
    'Benar! Itulah urutan proses pembuatan roti: campur bahan, uleni adonan, panggang, hingga matang dan siap dikemas.',
  feedbackSalah: 'Belum tepat, coba ingat lagi urutan proses yang sudah kamu susun tadi.',
};

export const REFLEKSI_L3 = {
  idSoal: SOAL_HYBRID_L3.idSoal,
  judul: 'Ceritakan dengan Bahasamu',
  pertanyaan: 'Coba jelaskan lagi proses pembuatan roti ini dengan kata-katamu sendiri.',
};

export const DIALOG_L3 = {
  tanyaZara: 'Pak Budi apa saja bahan dan alat yang dibutuhkan pada saat membuat roti?',
  jawabPakBudi:
    'Bahan-bahan yang diperlukan yaitu ada tepung, ragi, air, gula, garam, telur, dan mentega. Sedangkan alat yang dibutuhkan yaitu oven, mixer, wadah, timbangan, loyang, dan sendok.',
  ajakanBahan: 'Ayo cari bahan dan alat-alat untuk membuat roti bersama!',
  lanjutProses: 'Setelah semua bahan dan alat terkumpul, kita lanjutkan ke proses pembuatan roti!',
};
