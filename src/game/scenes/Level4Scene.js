import Phaser from 'phaser';
import { LevelScene } from './LevelScene.js';
import { eventBridge, EV } from '../eventBridge.js';
import { catatJawaban } from '../../services/progress.js';
import { INDIKATOR } from '../../data/indikator.js';
import { makeButton } from '../objects/UiButton.js';
import { shuffle, layoutRow } from '../objects/util.js';
import { WARNA } from '../../data/design.js';
import { JALUR_BERAS, JALUR_ROTI, SOAL_MEMBANDINGKAN_L4, DIALOG_L4 } from '../../data/level4.js';

/**
 * Level 4 — Jalur Distribusi (PROJECT.md §4 Level 4: 2 jalur tidak berubah,
 * + Indikator 5 Membandingkan yang baru).
 *
 * Alur: dialog Pak Dimas → susun jalur Beras (5 tahap, tap-to-sequence,
 * sama seperti mekanik Misi 3 Level 3) → susun jalur Roti (4 tahap) →
 * soal multi-select Membandingkan → selesai.
 */
export class Level4Scene extends LevelScene {
  constructor() {
    super('Level4', 'level4', 'bg_level4');
    this.totalSteps = 3;
  }

  buildLevel() {
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Pak Dimas', text: DIALOG_L4.pakDimas });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiJalurBeras());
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

  mulaiJalurBeras() {
    this.setStep(0);
    this.instruksi = this.buatInstruksi(DIALOG_L4.instruksiBeras);
    this.buildUrutan({
      idSoal: 'l4-jalur-beras',
      items: JALUR_BERAS,
      trayY: 280,
      slotY: 470,
      onSelesai: () => {
        this.instruksi?.destroy();
        this.mulaiJalurRoti();
      },
    });
  }

  mulaiJalurRoti() {
    this.setStep(1);
    this.instruksi = this.buatInstruksi(DIALOG_L4.instruksiRoti);
    this.buildUrutan({
      idSoal: 'l4-jalur-roti',
      items: JALUR_ROTI,
      trayY: 280,
      slotY: 470,
      onSelesai: () => {
        this.instruksi?.destroy();
        this.instruksi = null;
        this.mulaiMembandingkan();
      },
    });
  }

  /**
   * Susun urutan generic (tap-to-sequence) — pola sama dengan Misi 3 Level 3,
   * diparameterisasi supaya bisa dipakai untuk jalur 4 ATAU 5 tahap.
   */
  buildUrutan({ idSoal, items, trayY, slotY, onSelesai }) {
    const n = items.length;
    const trayPos = layoutRow(n, trayY);
    const slotPos = layoutRow(n, slotY);
    const slotState = new Array(n).fill(null);

    const slotGraphics = slotPos.map((pos) => {
      const ph = this.add.graphics();
      ph.lineStyle(3, WARNA.muted, 1);
      ph.strokeRoundedRect(pos.x - 100, pos.y - 40, 200, 80, 12);
      return ph;
    });

    const periksaBtn = makeButton(this, this.scale.width / 2, slotY + 90, 'Periksa', {
      color: WARNA.primary,
      width: 220,
      onClick: () => cek(),
    });
    periksaBtn.setVisible(false);

    const kartuList = shuffle(items).map((item, i) =>
      this.buatKartuUrutan(item, trayPos[i], slotState, slotPos, () =>
        periksaBtn.setVisible(slotState.every((s) => s !== null)),
      ),
    );

    const bersihkan = () => {
      for (const k of kartuList) k.destroy();
      for (const g of slotGraphics) g.destroy();
      periksaBtn.destroy();
    };

    const cek = async () => {
      const semuaBenar = slotState.every((c, i) => c && c.urutanVal === i + 1);
      await catatJawaban(idSoal, {
        level: this.levelId,
        indikator: INDIKATOR.MEMBANDINGKAN,
        benar: semuaBenar,
      });

      const pesan = semuaBenar ? DIALOG_L4.feedbackUrutanBenar : DIALOG_L4.feedbackUrutanSalah;
      eventBridge.emit(EV.SHOW_FEEDBACK, { benar: semuaBenar, pesan });
      eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
        if (semuaBenar) {
          bersihkan();
          onSelesai();
        } else {
          // hanya kartu di posisi salah balik ke tray — yang sudah benar dibiarkan
          periksaBtn.setVisible(false);
          for (const c of kartuList) {
            if (c.slotIndex != null && c.urutanVal !== c.slotIndex + 1) {
              slotState[c.slotIndex] = null;
              c.slotIndex = null;
              c.list[2].setText('');
              this.tweens.add({ targets: c, x: c.trayX, y: c.trayY, duration: 200 });
            }
          }
        }
      });
    };
  }

  buatKartuUrutan(item, trayPos, slotState, slotPos, onUbah) {
    const w = 200;
    const h = 80;
    const c = this.add.container(trayPos.x, trayPos.y);
    const g = this.add.graphics();
    g.fillStyle(WARNA.surface, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
    g.lineStyle(2, WARNA.ink, 1);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);

    const t = this.add
      .text(0, 6, item.teks, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '21px',
        color: '#4A3B2A',
        align: 'center',
        wordWrap: { width: w - 20 },
      })
      .setOrigin(0.5);

    const nomor = this.add
      .text(-w / 2 + 14, -h / 2 + 12, '', {
        fontFamily: 'Fredoka, sans-serif',
        fontSize: '22px',
        color: '#F5A623',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);

    c.add([g, t, nomor]);
    c.trayX = trayPos.x;
    c.trayY = trayPos.y;
    c.urutanVal = item.urutan;
    c.slotIndex = null;

    c.setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => this.input.setDefaultCursor('pointer'));
    c.on('pointerout', () => this.input.setDefaultCursor('default'));
    c.on('pointerup', () => {
      if (c.slotIndex != null) {
        slotState[c.slotIndex] = null;
        c.slotIndex = null;
        nomor.setText('');
        this.tweens.add({ targets: c, x: c.trayX, y: c.trayY, duration: 150 });
      } else {
        const idx = slotState.findIndex((s) => s === null);
        if (idx === -1) return;
        slotState[idx] = c;
        c.slotIndex = idx;
        nomor.setText(String(idx + 1));
        this.tweens.add({ targets: c, x: slotPos[idx].x, y: slotPos[idx].y, duration: 150 });
      }
      onUbah();
    });

    return c;
  }

  // --- Indikator 5 (Membandingkan) — multi-select -------------------------

  mulaiMembandingkan() {
    this.setStep(2);
    eventBridge.once(EV.UI_SUBMIT_MULTIQUIZ, async (hasil) => {
      if (hasil.idSoal !== SOAL_MEMBANDINGKAN_L4.idSoal) return;
      await catatJawaban(hasil.idSoal, {
        level: this.levelId,
        indikator: INDIKATOR.MEMBANDINGKAN,
        benar: hasil.benar,
      });
      eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
        if (hasil.benar) this.selesaiLevel();
        else this.mulaiMembandingkan();
      });
    });
    eventBridge.emit(EV.SHOW_MULTIQUIZ, SOAL_MEMBANDINGKAN_L4);
  }
}
