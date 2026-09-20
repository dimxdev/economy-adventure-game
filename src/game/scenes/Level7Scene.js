import { LevelScene } from './LevelScene.js';
import { eventBridge, EV } from '../eventBridge.js';
import { catatJawaban, simpanRefleksi } from '../../services/progress.js';
import { buatPilihGrid } from '../objects/pilihGrid.js';
import { buatUrutan } from '../objects/urutanGrid.js';
import { shuffle } from '../objects/util.js';
import { BAHAN_BENAR, BAHAN_JEBAKAN, ALAT_BENAR, ALAT_JEBAKAN, PROSES_L3 } from '../../data/level3.js';
import {
  INDIKATOR_L7,
  FEEDBACK_PILIH_L7,
  FEEDBACK_URUTAN_L7,
  SOAL_JALUR_L7,
  SOAL_TEMPAT_L7,
  SOAL_PENGGUNA_L7,
  SOAL_AKHIR_L7,
  REFLEKSI_L7,
  DIALOG_L7,
} from '../../data/level7.js';

/**
 * Level 7 — Misi Akhir (PROJECT.md §4 Level 7): integrasi produksi → distribusi
 * → konsumsi dalam skenario "Festival membutuhkan 100 roti". Dikerjakan paling
 * akhir karena murni me-reuse mekanik & data level sebelumnya:
 *   langkah 1-2 → grid pilih (`buatPilihGrid`, data Level 3)
 *   langkah 3   → tap-to-sequence (`buatUrutan`, data Level 3)
 *   langkah 4-6 → QuizPanel (jalur distribusi, tempat, pengguna)
 *   akhir       → hybrid: QuizPanel guided + ReflectionPanel opsional
 */
export class Level7Scene extends LevelScene {
  constructor() {
    super('Level7', 'level7', 'bg_level7');
    this.totalSteps = 7;
  }

  buildLevel() {
    this.add
      .text(this.scale.width / 2, 100, DIALOG_L7.skenario, {
        fontFamily: 'Fredoka, sans-serif',
        fontSize: '26px',
        color: '#4A3B2A',
        backgroundColor: 'rgba(245,166,35,0.85)',
        padding: { x: 16, y: 6 },
      })
      .setOrigin(0.5);

    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L7.cerita });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.langkah1());
  }

  /** Ganti banner instruksi langkah aktif. */
  banner(teks) {
    this.bannerObj?.destroy();
    this.bannerObj = this.add
      .text(this.scale.width / 2, 160, teks, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '26px',
        color: '#4A3B2A',
        align: 'center',
        backgroundColor: 'rgba(251,246,236,0.85)',
        padding: { x: 14, y: 6 },
      })
      .setOrigin(0.5);
  }

  // --- Langkah 1-3: produksi (reuse Level 3) -------------------------------

  langkah1() {
    this.setStep(0);
    this.banner(DIALOG_L7.l1);
    buatPilihGrid(this, {
      idSoal: 'l7-bahan',
      levelId: this.levelId,
      indikator: INDIKATOR_L7.bahan,
      items: shuffle([...BAHAN_BENAR, ...BAHAN_JEBAKAN]),
      benarIds: BAHAN_BENAR.map((b) => b.id),
      feedback: FEEDBACK_PILIH_L7,
      kolom: 5,
      onSelesai: () => this.langkah2(),
    });
  }

  langkah2() {
    this.setStep(1);
    this.banner(DIALOG_L7.l2);
    buatPilihGrid(this, {
      idSoal: 'l7-alat',
      levelId: this.levelId,
      indikator: INDIKATOR_L7.alat,
      items: shuffle([...ALAT_BENAR, ...ALAT_JEBAKAN]),
      benarIds: ALAT_BENAR.map((a) => a.id),
      feedback: FEEDBACK_PILIH_L7,
      kolom: 5,
      onSelesai: () => this.langkah3(),
    });
  }

  langkah3() {
    this.setStep(2);
    this.banner(DIALOG_L7.l3);
    buatUrutan(this, {
      idSoal: 'l7-urutan',
      levelId: this.levelId,
      indikator: INDIKATOR_L7.urutan,
      items: PROSES_L3,
      feedback: FEEDBACK_URUTAN_L7,
      onSelesai: () => this.langkah4(),
    });
  }

  // --- Langkah 4-6: distribusi & konsumsi (QuizPanel) ----------------------

  langkah4() {
    this.setStep(3);
    this.banner(DIALOG_L7.l4);
    this.tanyaQuiz(SOAL_JALUR_L7, INDIKATOR_L7.jalur, () => this.langkah5());
  }

  langkah5() {
    this.setStep(4);
    this.banner(DIALOG_L7.l5);
    this.tanyaQuiz(SOAL_TEMPAT_L7, INDIKATOR_L7.tempat, () => this.langkah6());
  }

  langkah6() {
    this.setStep(5);
    this.banner(DIALOG_L7.l6);
    this.tanyaQuiz(SOAL_PENGGUNA_L7, INDIKATOR_L7.pengguna, () => this.pertanyaanAkhir());
  }

  // --- Pertanyaan akhir (hybrid) -------------------------------------------

  pertanyaanAkhir() {
    this.setStep(6);
    this.bannerObj?.destroy();
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L7.keAkhir });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => {
      this.tanyaQuiz(SOAL_AKHIR_L7, INDIKATOR_L7.akhir, () => this.refleksiAkhir());
    });
  }

  refleksiAkhir() {
    eventBridge.once(EV.UI_SUBMIT_REFLECTION, async (hasil) => {
      if (hasil.idSoal !== REFLEKSI_L7.idSoal) return;
      if (hasil.teks) await simpanRefleksi(hasil.idSoal, hasil.teks);
      this.selesaiLevel();
    });
    eventBridge.emit(EV.SHOW_REFLECTION, REFLEKSI_L7);
  }

  /** Tampilkan soal pilihan ganda; ulangi sampai benar, catat tiap percobaan. */
  tanyaQuiz(soal, indikator, onBenar) {
    eventBridge.once(EV.UI_SUBMIT_QUIZ, async (hasil) => {
      if (hasil.idSoal !== soal.idSoal) return;
      await catatJawaban(soal.idSoal, { level: this.levelId, indikator, benar: hasil.benar });
      eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
        if (hasil.benar) onBenar();
        else this.tanyaQuiz(soal, indikator, onBenar);
      });
    });
    eventBridge.emit(EV.SHOW_QUIZ, soal);
  }
}
