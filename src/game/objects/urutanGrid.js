import Phaser from 'phaser';
import { catatJawaban } from '../../services/progress.js';
import { eventBridge, EV } from '../eventBridge.js';
import { makeButton } from './UiButton.js';
import { shuffle, layoutRow } from './util.js';
import { WARNA } from '../../data/design.js';

/**
 * Susun urutan "tap-to-sequence" generic: kartu teracak di tray, ketuk kartu →
 * masuk slot kosong berikutnya, ketuk lagi → lepas. Salah → hanya kartu di posisi
 * salah yang kembali ke tray. Sama dengan mekanik Level 3 (Misi 3) & Level 4,
 * dijadikan helper bersama untuk Level 7. (Level 3 & 4 masih punya versi inline
 * masing-masing — bisa dimigrasi nanti, sengaja tidak disentuh supaya tidak regresi.)
 *
 * @param {Phaser.Scene} scene
 * @param {{
 *   idSoal: string, levelId: string, indikator: string,
 *   items: Array<{id:string,teks:string,urutan:number}>,
 *   feedback: {benar:string,salah:string},
 *   trayY?: number, slotY?: number,
 *   onSelesai: () => void,
 * }} opts
 */
export function buatUrutan(scene, opts) {
  const { idSoal, levelId, indikator, items, feedback, trayY = 290, slotY = 470, onSelesai } = opts;
  const n = items.length;
  const trayPos = layoutRow(n, trayY);
  const slotPos = layoutRow(n, slotY);
  const slotState = new Array(n).fill(null);

  const slotGraphics = slotPos.map((pos) => {
    const ph = scene.add.graphics();
    ph.lineStyle(3, WARNA.muted, 1);
    ph.strokeRoundedRect(pos.x - 100, pos.y - 40, 200, 80, 12);
    return ph;
  });

  const periksaBtn = makeButton(scene, scene.scale.width / 2, slotY + 90, 'Periksa', {
    color: WARNA.primary,
    width: 220,
    onClick: () => cek(),
  });
  periksaBtn.setVisible(false);

  const kartuList = shuffle(items).map((item, i) => {
    const w = 200;
    const h = 80;
    const c = scene.add.container(trayPos[i].x, trayPos[i].y);
    const g = scene.add.graphics();
    g.fillStyle(WARNA.surface, 1);
    g.fillRoundedRect(-w / 2, -h / 2, w, h, 14);
    g.lineStyle(2, WARNA.ink, 1);
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, 14);
    const t = scene.add
      .text(0, 6, item.teks, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '21px',
        color: '#4A3B2A',
        align: 'center',
        wordWrap: { width: w - 20 },
      })
      .setOrigin(0.5);
    const nomor = scene.add
      .text(-w / 2 + 14, -h / 2 + 12, '', {
        fontFamily: 'Fredoka, sans-serif',
        fontSize: '22px',
        color: '#F5A623',
        fontStyle: 'bold',
      })
      .setOrigin(0.5);
    c.add([g, t, nomor]);
    c.trayX = trayPos[i].x;
    c.trayY = trayPos[i].y;
    c.urutanVal = item.urutan;
    c.slotIndex = null;
    c.nomorTeks = nomor;

    c.setInteractive(new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => scene.input.setDefaultCursor('pointer'));
    c.on('pointerout', () => scene.input.setDefaultCursor('default'));
    c.on('pointerup', () => {
      if (c.slotIndex != null) {
        slotState[c.slotIndex] = null;
        c.slotIndex = null;
        nomor.setText('');
        scene.tweens.add({ targets: c, x: c.trayX, y: c.trayY, duration: 150 });
      } else {
        const idx = slotState.findIndex((s) => s === null);
        if (idx === -1) return;
        slotState[idx] = c;
        c.slotIndex = idx;
        nomor.setText(String(idx + 1));
        scene.tweens.add({ targets: c, x: slotPos[idx].x, y: slotPos[idx].y, duration: 150 });
      }
      periksaBtn.setVisible(slotState.every((s) => s !== null));
    });
    return c;
  });

  const bersihkan = () => {
    for (const k of kartuList) k.destroy();
    for (const g of slotGraphics) g.destroy();
    periksaBtn.destroy();
  };

  const cek = async () => {
    const benar = slotState.every((c, i) => c && c.urutanVal === i + 1);
    await catatJawaban(idSoal, { level: levelId, indikator, benar });
    eventBridge.emit(EV.SHOW_FEEDBACK, { benar, pesan: benar ? feedback.benar : feedback.salah });
    eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
      if (benar) {
        bersihkan();
        onSelesai();
      } else {
        periksaBtn.setVisible(false);
        for (const c of kartuList) {
          if (c.slotIndex != null && c.urutanVal !== c.slotIndex + 1) {
            slotState[c.slotIndex] = null;
            c.slotIndex = null;
            c.nomorTeks.setText('');
            scene.tweens.add({ targets: c, x: c.trayX, y: c.trayY, duration: 200 });
          }
        }
      }
    });
  };

  return { kartuList, bersihkan };
}
