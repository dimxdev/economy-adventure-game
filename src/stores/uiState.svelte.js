/**
 * State UI overlay global (Svelte 5 runes). Diisi oleh UiLayer saat menerima
 * event dari scene Phaser lewat eventBridge — komponen tinggal membaca.
 *
 * Scene TIDAK menyentuh objek ini langsung; komunikasinya via event (PROJECT.md §8).
 */
export const ui = $state({
  /** HUD atas — indikator level + progress. */
  hud: { visible: false, judul: '', step: 0, totalSteps: 0 },

  /** Audio mute (disinkronkan ke settings di Dexie). */
  muted: false,

  /** Dialog box Zara/NPC — { speaker, text } atau null. */
  dialog: null,

  /** Panel materi akhir misi — { judul, poin: [{ label, teks, warna }] } atau null. */
  materi: null,

  /** Feedback benar/salah — { benar: boolean, pesan: string } atau null. */
  feedback: null,

  /** Soal pilihan ganda aktif — { idSoal, penanya?, pertanyaan, opsi: [{id, teks, benar, feedback?}], feedbackBenar?, feedbackSalah? } atau null. */
  quiz: null,

  /** Soal pilihan ganda MULTI-select aktif — { idSoal, pertanyaan, opsi: [{id, teks, benar}], feedbackBenar, feedbackSalah } atau null. */
  multiQuiz: null,

  /** Soal TTS aktif — { idSoal, rows, cols, words: [{id, nomor, arah, row, col, jawaban, definisi}], feedbackBenar?, feedbackSalah? } atau null. */
  tts: null,

  /** Kolom refleksi bebas aktif (soal hybrid) — { idSoal, judul?, pertanyaan?, placeholder? } atau null. */
  reflection: null,

  /** Ringkasan akhir game — { totalSkor, maksTotal, persen, bintang, pesan, perIndikator: [{key,label,skor,maks}], refleksi: [{judul,refleksi}] } atau null. */
  ringkasan: null,

  /** Poin yang baru didapat untuk feedback benar yang sedang tampil (badge "+N Poin") atau null. */
  poinBaru: null,

  /** Dialog konfirmasi ya/batal — { pesan, ya?, batal? } atau null. */
  konfirmasi: null,
});

/** Reset semua overlay (dipakai saat pindah scene). */
export function resetOverlay() {
  ui.dialog = null;
  ui.materi = null;
  ui.feedback = null;
  ui.quiz = null;
  ui.multiQuiz = null;
  ui.tts = null;
  ui.reflection = null;
  ui.ringkasan = null;
  ui.poinBaru = null;
  ui.konfirmasi = null;
}
