import Phaser from 'phaser';
import { LevelScene } from './LevelScene.js';
import { eventBridge, EV } from '../eventBridge.js';
import { catatJawaban, simpanRefleksi } from '../../services/progress.js';
import { INDIKATOR } from '../../data/indikator.js';
import { makeButton } from '../objects/UiButton.js';
import { shuffle } from '../objects/util.js';
import { WARNA } from '../../data/design.js';
import {
  BAHAN_BENAR,
  BAHAN_JEBAKAN,
  ALAT_BENAR,
  ALAT_JEBAKAN,
  PROSES_L3,
  FEEDBACK_PILIH_L3,
  SOAL_HYBRID_L3,
  REFLEKSI_L3,
  DIALOG_L3,
} from '../../data/level3.js';

/** 10 slot grid (5 kolom × 2 baris) — dipakai ulang untuk Misi 1 (bahan) & Misi 2 (alat). */
const GRID_POS = Array.from({ length: 10 }, (_, i) => ({
  x: 155 + (i % 5) * 250,
  y: 250 + Math.floor(i / 5) * 110,
}));

/** 5 posisi tray & slot untuk Misi 3 (urutan proses). */
const TRAY_PROSES = [160, 400, 640, 880, 1120].map((x) => ({ x, y: 260 }));
const SLOT_PROSES = [160, 400, 640, 880, 1120].map((x) => ({ x, y: 460 }));

/**
 * Level 3 — Petualangan Produksi (PROJECT.md §4 Level 3, revisi brief klien:
 * jebakan bahan/alat BARU, hybrid Indikator 4).
 *
 * Alur: dialog Pak Budi → Misi 1 (pilih bahan) → Misi 2 (pilih alat) →
 * dialog transisi → Misi 3 (susun proses, tap-to-sequence) → dialog →
 * hybrid Indikator 4 (QuizPanel guided + ReflectionPanel opsional) → selesai.
 */
export class Level3Scene extends LevelScene {
  constructor() {
    super('Level3', 'level3', 'bg_level3');
    this.totalSteps = 4;
  }

  buildLevel() {
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L3.tanyaZara });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => {
      eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Pak Budi', text: DIALOG_L3.jawabPakBudi });
      eventBridge.once(EV.UI_CLOSE_DIALOG, () => {
        eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L3.ajakanBahan });
        eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiMisiBahan());
      });
    });
  }

  // --- Misi 1 & 2: pilih item dari campuran (grid toggle-select) -----------

  mulaiMisiBahan() {
    this.setStep(0);
    this.instruksi?.destroy();
    this.instruksi = this.buatInstruksi('Pilih BAHAN yang dibutuhkan Pak Budi');
    this.buildPilihGrid({
      idSoal: 'l3-bahan',
      items: shuffle([...BAHAN_BENAR, ...BAHAN_JEBAKAN]),
      benarIds: BAHAN_BENAR.map((b) => b.id),
      onSelesai: () => this.mulaiMisiAlat(),
    });
  }

  mulaiMisiAlat() {
    this.setStep(1);
    this.instruksi?.destroy();
    this.instruksi = this.buatInstruksi('Sekarang pilih ALAT yang dibutuhkan Pak Budi');
    this.buildPilihGrid({
      idSoal: 'l3-alat',
      items: shuffle([...ALAT_BENAR, ...ALAT_JEBAKAN]),
      benarIds: ALAT_BENAR.map((a) => a.id),
      onSelesai: () => {
        this.instruksi?.destroy();
        this.instruksi = null;
        eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: DIALOG_L3.lanjutProses });
        eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiMisiUrutan());
      },
    });
  }

  buatInstruksi(teks) {
    const { width } = this.scale;
    return this.add
      .text(width / 2, 170, teks, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '26px',
        color: '#4A3B2A',
        align: 'center',
        backgroundColor: 'rgba(251,246,236,0.85)',
        padding: { x: 14, y: 6 },
      })
      .setOrigin(0.5);
  }

  buildPilihGrid({ idSoal, items, benarIds, onSelesai }) {
    const kartu = items.map((item, i) => this.buatItemCard(item, GRID_POS[i]));
    const benarSet = new Set(benarIds);

    const periksaBtn = makeButton(this, this.scale.width / 2, 480, 'Periksa', {
      color: WARNA.primary,
      width: 220,
      onClick: () => cek(),
    });
    periksaBtn.setVisible(false);

    const perbaruiVisibilitas = () => periksaBtn.setVisible(kartu.some((k) => k.terpilih));
    for (const k of kartu) k.onToggle = perbaruiVisibilitas;

    const bersihkan = () => {
      for (const k of kartu) k.destroy();
      periksaBtn.destroy();
    };

    const cek = async () => {
      const dipilih = kartu.filter((k) => k.terpilih);
      const dipilihIds = dipilih.map((k) => k.itemId);
      const adaSalah = dipilihIds.some((id) => !benarSet.has(id));
      const semuaBenarTerpilih = benarIds.every((id) => dipilihIds.includes(id));

      const status = adaSalah ? 'salah' : semuaBenarTerpilih ? 'benar' : 'kurang';
      await catatJawaban(idSoal, {
        level: this.levelId,
        indikator: INDIKATOR.MENJELASKAN,
        benar: status === 'benar',
      });

      eventBridge.emit(EV.SHOW_FEEDBACK, { benar: status === 'benar', pesan: FEEDBACK_PILIH_L3[status] });
      eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
        if (status === 'benar') {
          bersihkan();
          onSelesai();
        } else if (status === 'salah') {
          // lepas hanya item jebakan yang (salah) terpilih; yang benar dibiarkan
          for (const k of kartu) {
            if (k.terpilih && !benarSet.has(k.itemId)) k.setTerpilih(false);
          }
          periksaBtn.setVisible(kartu.some((k) => k.terpilih));
        }
        // 'kurang' → biarkan apa adanya, siswa tambah pilihan lagi
      });
    };
  }

  buatItemCard(item, pos) {
    const w = 220;
    const h = 90;
    const c = this.add.container(pos.x, pos.y);
    const g = this.add.graphics();

    const draw = (terpilih) => {
      g.clear();
      g.fillStyle(terpilih ? WARNA.primary : WARNA.surface, terpilih ? 0.2 : 1);
      g.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
      g.lineStyle(terpilih ? 4 : 2, terpilih ? WARNA.primary : WARNA.ink, 1);
      g.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
    };
    draw(false);

    const label = this.add
      .text(0, 6, item.emoji ? `${item.emoji}\n${item.label}` : item.label, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '21px',
        color: '#4A3B2A',
        align: 'center',
      })
      .setOrigin(0.5);

    c.add([g, label]);
    c.itemId = item.id;
    c.terpilih = false;
    c.setTerpilih = (v) => {
      c.terpilih = v;
      draw(v);
    };

    c.setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => this.input.setDefaultCursor('pointer'));
    c.on('pointerout', () => this.input.setDefaultCursor('default'));
    c.on('pointerup', () => {
      c.setTerpilih(!c.terpilih);
      c.onToggle?.();
    });

    return c;
  }

  // --- Misi 3: susun urutan proses (tap-to-sequence) ------------------------

  mulaiMisiUrutan() {
    this.setStep(2);
    this.instruksi = this.buatInstruksi('Ketuk kartu sesuai urutan proses pembuatan roti');

    this.slotProses = [null, null, null, null, null];
    this.kartuProses = shuffle(PROSES_L3).map((item, i) => this.buatKartuProses(item, TRAY_PROSES[i]));

    for (const pos of SLOT_PROSES) {
      const ph = this.add.graphics();
      ph.lineStyle(3, WARNA.muted, 1);
      ph.strokeRoundedRect(pos.x - 100, pos.y - 40, 200, 80, 12);
    }

    this.periksaUrutanBtn = makeButton(this, this.scale.width / 2, 590, 'Periksa', {
      color: WARNA.primary,
      width: 220,
      onClick: () => this.periksaUrutan(),
    });
    this.periksaUrutanBtn.setVisible(false);
  }

  buatKartuProses(item, trayPos) {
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
    c.urutan = item.urutan;
    c.slotIndex = null;

    c.setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => this.input.setDefaultCursor('pointer'));
    c.on('pointerout', () => this.input.setDefaultCursor('default'));
    c.on('pointerup', () => {
      if (c.slotIndex != null) {
        this.slotProses[c.slotIndex] = null;
        c.slotIndex = null;
        nomor.setText('');
        this.tweens.add({ targets: c, x: c.trayX, y: c.trayY, duration: 150 });
      } else {
        const idx = this.slotProses.findIndex((s) => s === null);
        if (idx === -1) return;
        this.slotProses[idx] = c;
        c.slotIndex = idx;
        nomor.setText(String(idx + 1));
        this.tweens.add({ targets: c, x: SLOT_PROSES[idx].x, y: SLOT_PROSES[idx].y, duration: 150 });
      }
      this.periksaUrutanBtn.setVisible(this.slotProses.every((s) => s !== null));
    });

    return c;
  }

  async periksaUrutan() {
    const semuaBenar = this.slotProses.every((c, i) => c && c.urutan === i + 1);
    await catatJawaban('l3-urutan', {
      level: this.levelId,
      indikator: INDIKATOR.MENJELASKAN,
      benar: semuaBenar,
    });

    const pesan = semuaBenar
      ? 'Urutan proses pembuatan rotinya tepat!'
      : 'Urutannya belum tepat, coba susun ulang ya.';
    eventBridge.emit(EV.SHOW_FEEDBACK, { benar: semuaBenar, pesan });
    eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
      if (semuaBenar) {
        for (const c of this.kartuProses) c.destroy();
        this.periksaUrutanBtn.destroy();
        this.instruksi?.destroy();
        this.instruksi = null;
        eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: SOAL_HYBRID_L3.pertanyaan });
        eventBridge.once(EV.UI_CLOSE_DIALOG, () => this.mulaiHybrid());
      } else {
        // hanya kartu yang salah posisi dikembalikan ke tray
        this.periksaUrutanBtn.setVisible(false);
        this.kartuProses.forEach((c, i) => {
          if (c.slotIndex != null && c.urutan !== c.slotIndex + 1) {
            this.slotProses[c.slotIndex] = null;
            c.slotIndex = null;
            c.list[2].setText('');
            this.tweens.add({ targets: c, x: c.trayX, y: c.trayY, duration: 200 });
          }
        });
      }
    });
  }

  // --- Indikator 4 (Menjelaskan) — hybrid: guided + refleksi bebas --------

  mulaiHybrid() {
    this.setStep(3);
    eventBridge.once(EV.UI_SUBMIT_QUIZ, async (hasil) => {
      if (hasil.idSoal !== SOAL_HYBRID_L3.idSoal) return;
      await catatJawaban(hasil.idSoal, {
        level: this.levelId,
        indikator: INDIKATOR.MENJELASKAN,
        benar: hasil.benar,
      });
      eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
        if (hasil.benar) this.mulaiRefleksi();
        else this.mulaiHybrid();
      });
    });
    eventBridge.emit(EV.SHOW_QUIZ, SOAL_HYBRID_L3);
  }

  mulaiRefleksi() {
    eventBridge.once(EV.UI_SUBMIT_REFLECTION, async (hasil) => {
      if (hasil.idSoal !== REFLEKSI_L3.idSoal) return;
      if (hasil.teks) await simpanRefleksi(hasil.idSoal, hasil.teks);
      this.selesaiLevel();
    });
    eventBridge.emit(EV.SHOW_REFLECTION, REFLEKSI_L3);
  }
}
