import Phaser from 'phaser';
import { LevelScene } from './LevelScene.js';
import { eventBridge, EV } from '../eventBridge.js';
import { catatJawaban } from '../../services/progress.js';
import { INDIKATOR } from '../../data/indikator.js';
import { makeButton } from '../objects/UiButton.js';
import { WARNA, KATEGORI } from '../../data/design.js';
import { TTS_L2, KARTU_KLASIFIKASI_L2, DIALOG_L2 } from '../../data/level2.js';

/** 3 zona drop kategori — warna & label WAJIB konsisten (DESIGN.md §3). */
const ZONA = [
  { id: 'produksi', x: 230, y: 570 },
  { id: 'distribusi', x: 640, y: 570 },
  { id: 'konsumsi', x: 1050, y: 570 },
];
const ZONA_W = 340;
const ZONA_H = 170;

/** Posisi awal 6 kartu di tray (2 baris × 3 kolom). */
const TRAY_POS = [
  { x: 340, y: 210 },
  { x: 640, y: 210 },
  { x: 940, y: 210 },
  { x: 340, y: 300 },
  { x: 640, y: 300 },
  { x: 940, y: 300 },
];

/**
 * Level 2 — Misi Klasifikasi (PROJECT.md §4 Level 2, revisi brief klien).
 *
 * Alur: dialog pembuka → Kartu Petunjuk 1 (TTS, overlay Svelte) → Kartu
 * Petunjuk 2 (drag & drop 3 kategori, native Phaser) → dialog penutup → selesai.
 * Indikator: Mengklasifikasikan (satu-satunya di level ini).
 */
export class Level2Scene extends LevelScene {
  constructor() {
    super('Level2', 'level2', 'bg_level2');
    this.totalSteps = 2;
  }

  buildLevel() {
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L2.intro });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiTts());

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.onSubmitTts) eventBridge.off(EV.UI_SUBMIT_TTS, this.onSubmitTts);
    });
  }

  // --- Tahap 1: TTS (overlay Svelte) ---------------------------------------

  mulaiTts() {
    this.setStep(0);
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L2.ajakanTts });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => {
      this.onSubmitTts = async (hasil) => {
        if (hasil.idSoal !== TTS_L2.idSoal) return;
        await catatJawaban(hasil.idSoal, {
          level: this.levelId,
          indikator: INDIKATOR.MENGKLASIFIKASIKAN,
          benar: hasil.benar,
        });
        if (hasil.benar) {
          eventBridge.off(EV.UI_SUBMIT_TTS, this.onSubmitTts);
          eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => this.mulaiKlasifikasi());
        }
        // salah → TtsPanel tetap terbuka di UI, tunggu percobaan berikutnya
      };
      eventBridge.on(EV.UI_SUBMIT_TTS, this.onSubmitTts);
      eventBridge.emit(EV.SHOW_TTS, TTS_L2);
    });
  }

  // --- Tahap 2: drag & drop 3 kategori (native Phaser) ---------------------

  mulaiKlasifikasi() {
    this.setStep(1);
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L2.ajakanKlasifikasi });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.buildKlasifikasi());
  }

  buildKlasifikasi() {
    const { width } = this.scale;

    this.add
      .text(width / 2, 130, 'Seret tiap kartu ke kategori yang tepat', {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '26px',
        color: '#4A3B2A',
        align: 'center',
        backgroundColor: 'rgba(251,246,236,0.85)',
        padding: { x: 14, y: 6 },
      })
      .setOrigin(0.5);

    this.zonaRects = ZONA.map((z) => {
      const kat = KATEGORI[z.id];
      const g = this.add.graphics();
      // `aktif` = ada kartu yang sedang diseret di atas zona ini → menyala (DESIGN.md §8)
      const gambar = (aktif) => {
        g.clear();
        g.fillStyle(kat.hex, aktif ? 0.4 : 0.18);
        g.fillRoundedRect(z.x - ZONA_W / 2, z.y - ZONA_H / 2, ZONA_W, ZONA_H, 20);
        g.lineStyle(aktif ? 6 : 4, kat.hex, 1);
        g.strokeRoundedRect(z.x - ZONA_W / 2, z.y - ZONA_H / 2, ZONA_W, ZONA_H, 20);
      };
      gambar(false);
      this.add
        .text(z.x, z.y - ZONA_H / 2 + 22, `${kat.ikon} ${kat.label}`, {
          fontFamily: 'Fredoka, sans-serif',
          fontSize: '26px',
          color: '#4A3B2A',
        })
        .setOrigin(0.5);
      return { ...z, w: ZONA_W, h: ZONA_H, gambar };
    });

    this.kartuList = KARTU_KLASIFIKASI_L2.kartu.map((k, i) => this.buatKartu(k, TRAY_POS[i]));

    this.periksaBtn = makeButton(this, width / 2, 682, 'Periksa', {
      color: WARNA.primary,
      width: 220,
      onClick: () => this.periksaKlasifikasi(),
    });
    this.periksaBtn.setVisible(false);
  }

  buatKartu(data, trayPos) {
    const w = 220;
    const h = 74;
    const c = this.add.container(trayPos.x, trayPos.y);

    const g = this.add.graphics();
    g.fillStyle(WARNA.surface, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
    g.lineStyle(2, WARNA.ink, 1);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);

    const t = this.add
      .text(0, 0, data.teks, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '21px',
        color: '#4A3B2A',
        align: 'center',
        wordWrap: { width: w - 20 },
      })
      .setOrigin(0.5);

    c.add([g, t]);
    c.trayX = trayPos.x;
    c.trayY = trayPos.y;
    c.kategoriBenar = data.kategori;
    c.zona = null;

    c.setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    this.input.setDraggable(c);
    c.on('pointerover', () => this.input.setDefaultCursor('pointer'));
    c.on('pointerout', () => this.input.setDefaultCursor('default'));
    c.on('dragstart', () => {
      this.children.bringToTop(c);
      c.setScale(1.06);
    });
    c.on('drag', (_pointer, dragX, dragY) => {
      c.x = dragX;
      c.y = dragY;
      const di = this.zonaDi(c);
      for (const z of this.zonaRects) z.gambar(z === di);
    });
    c.on('dragend', () => this.selesaiDrag(c));

    return c;
  }

  /** Zona yang sedang berada di bawah pusat kartu (atau undefined). */
  zonaDi(card) {
    return this.zonaRects.find(
      (z) => card.x > z.x - z.w / 2 && card.x < z.x + z.w / 2 && card.y > z.y - z.h / 2 && card.y < z.y + z.h / 2,
    );
  }

  selesaiDrag(card) {
    const zonaKena = this.zonaDi(card);
    for (const z of this.zonaRects) z.gambar(false);
    card.setScale(1);
    card.zona = zonaKena?.id ?? null;

    if (zonaKena) {
      // susun rapi dalam zona berdasar berapa kartu lain yang sudah di sana
      const isiZona = this.kartuList.filter((k) => k !== card && k.zona === zonaKena.id);
      const slot = isiZona.length;
      const tx = zonaKena.x + (slot % 2 === 0 ? -80 : 80);
      const ty = zonaKena.y + 32 + Math.floor(slot / 2) * 48;
      this.tweens.add({ targets: card, x: tx, y: ty, duration: 150 });
    } else {
      // di luar semua zona → kembali ke tray (DESIGN.md §8: gerak halus, bukan ditolak kasar)
      this.tweens.add({ targets: card, x: card.trayX, y: card.trayY, duration: 150 });
    }

    this.periksaBtn.setVisible(this.kartuList.every((k) => k.zona));
  }

  async periksaKlasifikasi() {
    const semuaBenar = this.kartuList.every((k) => k.zona === k.kategoriBenar);
    await catatJawaban(KARTU_KLASIFIKASI_L2.idSoal, {
      level: this.levelId,
      indikator: INDIKATOR.MENGKLASIFIKASIKAN,
      benar: semuaBenar,
    });

    const pesan = semuaBenar ? KARTU_KLASIFIKASI_L2.feedbackBenar : KARTU_KLASIFIKASI_L2.feedbackSalah;
    eventBridge.emit(EV.SHOW_FEEDBACK, { benar: semuaBenar, pesan });
    eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => this.setelahPeriksa(semuaBenar));
  }

  setelahPeriksa(semuaBenar) {
    if (semuaBenar) {
      this.tutupCerita();
      return;
    }
    // kembalikan HANYA kartu yang salah ke tray — yang sudah benar dibiarkan (tidak menghukum)
    this.periksaBtn.setVisible(false);
    for (const k of this.kartuList) {
      if (k.zona !== k.kategoriBenar) {
        k.zona = null;
        this.tweens.add({ targets: k, x: k.trayX, y: k.trayY, duration: 200 });
      }
    }
  }

  tutupCerita() {
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L2.penutup });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.selesaiLevel());
  }
}
