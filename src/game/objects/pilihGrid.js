import Phaser from 'phaser';
import { catatJawaban } from '../../services/progress.js';
import { eventBridge, EV } from '../eventBridge.js';
import { makeButton } from './UiButton.js';
import { layoutRow } from './util.js';
import { WARNA } from '../../data/design.js';

/**
 * Grid "pilih semua yang benar" (toggle-select) dengan feedback 3-tier
 * benar / kurang / salah — dibuat generic supaya bisa dipakai banyak level
 * (Level 6 sekarang; Level 7 nanti untuk langkah pilih bahan/alat).
 * Catatan: Level 3 masih punya versi inline sendiri (`buildPilihGrid`) —
 * bisa dimigrasikan ke helper ini saat FASE 10 (Level 7), sengaja tidak
 * disentuh sekarang supaya level yang sudah teruji tidak berisiko regresi.
 *
 * @param {Phaser.Scene} scene
 * @param {{
 *   idSoal: string, levelId: string, indikator: string,
 *   items: Array<{id:string,label:string,emoji?:string|null}>,
 *   benarIds: string[],
 *   feedback: {benar:string,kurang:string,salah:string},
 *   kolom?: number, y0?: number, periksaY?: number,
 *   onSelesai: () => void,
 * }} opts
 */
export function buatPilihGrid(scene, opts) {
  const { idSoal, levelId, indikator, items, benarIds, feedback, kolom = 4, y0 = 250, periksaY = 500, onSelesai } = opts;
  const benarSet = new Set(benarIds);
  const CARD_W = 220;
  const CARD_H = 90;

  // bagi item ke baris-baris (kolom per baris), tiap baris di-center
  const posisi = [];
  for (let i = 0; i < items.length; i += kolom) {
    const n = Math.min(kolom, items.length - i);
    posisi.push(...layoutRow(n, y0 + (i / kolom) * 110, { cardW: CARD_W, margin: 100 }));
  }

  const kartu = items.map((item, i) => {
    const c = scene.add.container(posisi[i].x, posisi[i].y);
    const g = scene.add.graphics();
    const gambar = (terpilih) => {
      g.clear();
      g.fillStyle(terpilih ? WARNA.primary : WARNA.surface, terpilih ? 0.2 : 1);
      g.fillRoundedRect(-CARD_W / 2, -CARD_H / 2, CARD_W, CARD_H, 14);
      g.lineStyle(terpilih ? 4 : 2, terpilih ? WARNA.primary : WARNA.ink, 1);
      g.strokeRoundedRect(-CARD_W / 2, -CARD_H / 2, CARD_W, CARD_H, 14);
    };
    gambar(false);

    const label = scene.add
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
      gambar(v);
    };
    c.setInteractive(new Phaser.Geom.Rectangle(-CARD_W / 2, -CARD_H / 2, CARD_W, CARD_H), Phaser.Geom.Rectangle.Contains);
    c.on('pointerover', () => scene.input.setDefaultCursor('pointer'));
    c.on('pointerout', () => scene.input.setDefaultCursor('default'));
    c.on('pointerup', () => {
      c.setTerpilih(!c.terpilih);
      periksaBtn.setVisible(kartu.some((k) => k.terpilih));
    });
    return c;
  });

  const periksaBtn = makeButton(scene, scene.scale.width / 2, periksaY, 'Periksa', {
    color: WARNA.primary,
    width: 220,
    onClick: () => cek(),
  });
  periksaBtn.setVisible(false);

  const bersihkan = () => {
    for (const k of kartu) k.destroy();
    periksaBtn.destroy();
  };

  const cek = async () => {
    const dipilihIds = kartu.filter((k) => k.terpilih).map((k) => k.itemId);
    const adaSalah = dipilihIds.some((id) => !benarSet.has(id));
    const lengkap = benarIds.every((id) => dipilihIds.includes(id));
    const status = adaSalah ? 'salah' : lengkap ? 'benar' : 'kurang';

    await catatJawaban(idSoal, { level: levelId, indikator, benar: status === 'benar' });

    eventBridge.emit(EV.SHOW_FEEDBACK, { benar: status === 'benar', pesan: feedback[status] });
    eventBridge.once(EV.UI_CLOSE_FEEDBACK, () => {
      if (status === 'benar') {
        bersihkan();
        onSelesai();
      } else if (status === 'salah') {
        // lepas hanya item yang salah dipilih; pilihan benar dibiarkan
        for (const k of kartu) if (k.terpilih && !benarSet.has(k.itemId)) k.setTerpilih(false);
        periksaBtn.setVisible(kartu.some((k) => k.terpilih));
      }
    });
  };

  return { kartu, bersihkan };
}
