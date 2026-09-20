import { LevelScene } from './LevelScene.js';
import { eventBridge, EV } from '../eventBridge.js';
import { catatJawaban, simpanRefleksi } from '../../services/progress.js';
import { INDIKATOR } from '../../data/indikator.js';
import { layoutRow } from '../objects/util.js';
import { WARNA } from '../../data/design.js';
import {
  KASUS_1_L5,
  KASUS_2_L5,
  INFO_PENDUKUNG_L5,
  SOAL_HYBRID_L5,
  REFLEKSI_L5,
  DIALOG_L5,
} from '../../data/level5.js';

/**
 * Level 5 — Misi Detektif Distribusi (PROJECT.md §4 Level 5 — level baru,
 * sebelumnya TBD). Murni dialog + QuizPanel + MateriPanel + ReflectionPanel,
 * SEMUA reuse komponen yang sudah ada — tidak ada komponen baru di level ini.
 *
 * Alur: laporan Zara → Kasus 1 (jalur "Petani→Konsumen" timpang, tampilan
 * non-interaktif + QuizPanel) → Kasus 2 ("Pabrik→Konsumen") → info pendukung
 * (MateriPanel) → hybrid Indikator 6 (QuizPanel guided + ReflectionPanel) → selesai.
 */
export class Level5Scene extends LevelScene {
  constructor() {
    super('Level5', 'level5', 'bg_level5');
    this.totalSteps = 3;
  }

  buildLevel() {
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L5.laporan });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiKasus(1));
  }

  /** Render kartu jalur non-interaktif (dipisah tanda panah) — reuse layoutRow dari Level 4. */
  tampilkanJalur(items) {
    const n = items.length;
    const pos = layoutRow(n, 260, { cardW: 180, margin: 100 });
    const objek = [];

    items.forEach((label, i) => {
      const bermasalah = label === '?';
      const w = 180;
      const h = 72;
      const c = this.add.container(pos[i].x, pos[i].y);
      const g = this.add.graphics();
      g.fillStyle(bermasalah ? WARNA.muted : WARNA.surface, 1);
      g.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
      g.lineStyle(2, bermasalah ? WARNA.warning : WARNA.ink, 1);
      if (bermasalah) {
        // border putus-putus sederhana (beberapa segmen pendek)
        for (let a = 0; a < 4; a++) {
          const seg = [
            [-w / 2, -h / 2, w / 2, -h / 2],
            [w / 2, -h / 2, w / 2, h / 2],
            [w / 2, h / 2, -w / 2, h / 2],
            [-w / 2, h / 2, -w / 2, -h / 2],
          ][a];
          g.lineBetween(seg[0], seg[1], seg[2], seg[3]);
        }
      } else {
        g.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
      }
      const t = this.add
        .text(0, 0, label, {
          fontFamily: bermasalah ? 'Fredoka, sans-serif' : 'Nunito, sans-serif',
          fontSize: bermasalah ? '30px' : '21px',
          color: bermasalah ? '#E4685A' : '#4A3B2A',
          align: 'center',
          wordWrap: { width: w - 16 },
        })
        .setOrigin(0.5);
      c.add([g, t]);
      objek.push(c);

      if (i < n - 1) {
        const gap = pos[i + 1].x - pos[i].x;
        const arrow = this.add
          .text(pos[i].x + gap / 2, pos[i].y, '→', { fontFamily: 'Fredoka, sans-serif', fontSize: '22px', color: '#4A3B2A' })
          .setOrigin(0.5);
        objek.push(arrow);
      }
    });

    return objek;
  }

  buatInstruksi(teks) {
    return this.add
      .text(this.scale.width / 2, 130, teks, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '26px',
        color: '#4A3B2A',
        align: 'center',
        backgroundColor: 'rgba(251,246,236,0.85)',
        padding: { x: 14, y: 6 },
      })
      .setOrigin(0.5);
  }

  mulaiKasus(nomor) {
    this.setStep(nomor - 1);
    const kasus = nomor === 1 ? KASUS_1_L5 : KASUS_2_L5;
    const instruksi = this.buatInstruksi(`Kasus ${nomor} — Jalur "${kasus.tampilan[0]} → ${kasus.tampilan.at(-1)}"`);
    const jalur = this.tampilkanJalur(kasus.tampilan);

    const tanya = () => {
      eventBridge.once(EV.UI_SUBMIT_QUIZ, async (hasil) => {
        if (hasil.idSoal !== kasus.idSoal) return;
        await catatJawaban(kasus.idSoal, { level: this.levelId, indikator: INDIKATOR.MENYIMPULKAN, benar: hasil.benar });
        eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
          if (hasil.benar) {
            instruksi.destroy();
            jalur.forEach((o) => o.destroy());
            if (nomor === 1) {
              eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L5.keKasus2 });
              eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiKasus(2));
            } else {
              eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L5.keSimpulan });
              eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiHybrid());
            }
          } else {
            tanya(); // ulangi soal yang sama, jalur tetap tampil
          }
        });
      });
      eventBridge.emit(EV.SHOW_QUIZ, kasus);
    };
    tanya();
  }

  // --- Indikator 6 (Menyimpulkan) — info pendukung + hybrid ----------------

  mulaiHybrid() {
    this.setStep(2);
    eventBridge.emit(EV.SHOW_MATERI, INFO_PENDUKUNG_L5);
    eventBridge.once(EV.UI_CLOSE_MATERI, () => this.tanyaKesimpulan());
  }

  tanyaKesimpulan() {
    eventBridge.once(EV.UI_SUBMIT_QUIZ, async (hasil) => {
      if (hasil.idSoal !== SOAL_HYBRID_L5.idSoal) return;
      await catatJawaban(hasil.idSoal, {
        level: this.levelId,
        indikator: INDIKATOR.MENYIMPULKAN,
        benar: hasil.benar,
      });
      eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
        if (hasil.benar) this.mulaiRefleksi();
        else this.tanyaKesimpulan();
      });
    });
    eventBridge.emit(EV.SHOW_QUIZ, SOAL_HYBRID_L5);
  }

  mulaiRefleksi() {
    eventBridge.once(EV.UI_SUBMIT_REFLECTION, async (hasil) => {
      if (hasil.idSoal !== REFLEKSI_L5.idSoal) return;
      if (hasil.teks) await simpanRefleksi(hasil.idSoal, hasil.teks);
      this.selesaiLevel();
    });
    eventBridge.emit(EV.SHOW_REFLECTION, REFLEKSI_L5);
  }
}
