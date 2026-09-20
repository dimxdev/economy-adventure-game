import { LevelScene } from './LevelScene.js';
import { eventBridge, EV } from '../eventBridge.js';
import { catatJawaban, simpanRefleksi } from '../../services/progress.js';
import { INDIKATOR } from '../../data/indikator.js';
import { buatPilihGrid } from '../objects/pilihGrid.js';
import { shuffle } from '../objects/util.js';
import {
  BARANG_L6,
  FEEDBACK_BARANG_L6,
  SOAL_PRIORITAS_L6,
  SOAL_ALASAN_L6,
  REFLEKSI_ALASAN_L6,
  INFO_PENDUKUNG_L6,
  SOAL_MERANGKUM_L6,
  REFLEKSI_MERANGKUM_L6,
  DIALOG_L6,
} from '../../data/level6.js';

/**
 * Level 6 — Misi Pasar (PROJECT.md §4 Level 6 — level baru, sebelumnya TBD).
 *
 * Alur: cerita → Misi 1 (pilih barang makanan/minuman, grid `buatPilihGrid`)
 * → twist budget: pilih barang prioritas (QuizPanel) + alasan (QuizPanel guided
 * + refleksi opsional) → info pendukung (MateriPanel) → hybrid Indikator 7
 * Merangkum (QuizPanel guided + refleksi opsional) → selesai.
 */
export class Level6Scene extends LevelScene {
  constructor() {
    super('Level6', 'level6', 'bg_level6');
    this.totalSteps = 3;
  }

  buildLevel() {
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L6.cerita });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => {
      eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L6.pertanyaanFestival });
      eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiMisiBarang());
    });
  }

  // --- Misi 1: pilih barang ------------------------------------------------

  mulaiMisiBarang() {
    this.setStep(0);
    const instruksi = this.add
      .text(this.scale.width / 2, 170, DIALOG_L6.instruksiBarang, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '26px',
        color: '#4A3B2A',
        backgroundColor: 'rgba(251,246,236,0.85)',
        padding: { x: 14, y: 6 },
      })
      .setOrigin(0.5);

    buatPilihGrid(this, {
      idSoal: 'l6-barang',
      levelId: this.levelId,
      indikator: INDIKATOR.MERANGKUM,
      items: shuffle(BARANG_L6),
      benarIds: BARANG_L6.filter((b) => b.makanan).map((b) => b.id),
      feedback: FEEDBACK_BARANG_L6,
      kolom: 4,
      onSelesai: () => {
        instruksi.destroy();
        eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L6.twist });
        eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiTwist());
      },
    });
  }

  // --- Twist budget: prioritas + alasan ------------------------------------

  mulaiTwist() {
    this.setStep(1);
    this.tanyaQuiz(SOAL_PRIORITAS_L6, () => {
      this.tanyaQuiz(SOAL_ALASAN_L6, () => {
        this.tanyaRefleksi(REFLEKSI_ALASAN_L6, () => this.mulaiRangkum());
      });
    });
  }

  // --- Indikator 7 (Merangkum) ---------------------------------------------

  mulaiRangkum() {
    this.setStep(2);
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L6.keRangkum });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => {
      eventBridge.emit(EV.SHOW_MATERI, INFO_PENDUKUNG_L6);
      eventBridge.once(EV.UI_CLOSE_MATERI, () => {
        this.tanyaQuiz(SOAL_MERANGKUM_L6, () => {
          this.tanyaRefleksi(REFLEKSI_MERANGKUM_L6, () => this.selesaiLevel());
        });
      });
    });
  }

  // --- helper alur (QuizPanel & ReflectionPanel) ---------------------------

  /** Tampilkan soal; ulangi sampai benar, catat tiap percobaan, lalu panggil onBenar. */
  tanyaQuiz(soal, onBenar) {
    eventBridge.once(EV.UI_SUBMIT_QUIZ, async (hasil) => {
      if (hasil.idSoal !== soal.idSoal) return;
      await catatJawaban(soal.idSoal, { level: this.levelId, indikator: INDIKATOR.MERANGKUM, benar: hasil.benar });
      eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
        if (hasil.benar) onBenar();
        else this.tanyaQuiz(soal, onBenar);
      });
    });
    eventBridge.emit(EV.SHOW_QUIZ, soal);
  }

  /** Refleksi opsional — hanya disimpan kalau tidak kosong, tidak memengaruhi poin. */
  tanyaRefleksi(refleksi, onSelesai) {
    eventBridge.once(EV.UI_SUBMIT_REFLECTION, async (hasil) => {
      if (hasil.idSoal !== refleksi.idSoal) return;
      if (hasil.teks) await simpanRefleksi(hasil.idSoal, hasil.teks);
      onSelesai();
    });
    eventBridge.emit(EV.SHOW_REFLECTION, refleksi);
  }
}
