import Phaser from 'phaser';
import { eventBridge, EV } from '../eventBridge.js';
import { getSkorSummary, getRefleksiList, resetProgress } from '../../services/progress.js';
import { infoLevel } from '../sceneRegistry.js';
import { INDIKATOR_LABEL, SEMUA_INDIKATOR } from '../../data/indikator.js';
import { WARNA } from '../../data/design.js';
import { fadeMasuk, pindahScene } from '../objects/transisi.js';

const PESAN = {
  3: 'Luar biasa! Kamu benar-benar paham kegiatan ekonomi: produksi, distribusi, dan konsumsi!',
  2: 'Bagus sekali! Kamu sudah paham banyak hal. Ayo terus belajar!',
  1: 'Hebat, kamu sudah menyelesaikan petualangan ini! Coba main lagi untuk skor yang lebih tinggi.',
};

/** Bintang ramah: minimal 1 (tidak menghukum — DESIGN.md §1 prinsip 4). */
export function hitungBintang(persen) {
  return persen >= 80 ? 3 : persen >= 50 ? 2 : 1;
}

/**
 * EndingScene — penutup cerita + ringkasan (PROJECT.md §4 Level 7 & §5.4):
 * Festival berhasil, total skor, breakdown 7 indikator, catatan refleksi,
 * opsi ulang dari awal / ke menu. Datanya murni lokal (Dexie), tidak dikirim ke mana pun.
 */
export class EndingScene extends Phaser.Scene {
  constructor() {
    super('Ending');
  }

  async create() {
    const { width, height } = this.scale;
    fadeMasuk(this);
    eventBridge.emit(EV.SCENE_CHANGED, { showHud: false });

    if (this.textures.exists('bg_ending')) {
      this.add.image(width / 2, height / 2, 'bg_ending').setDisplaySize(width, height);
    }
    this.confetti();

    const [skor, refleksi] = await Promise.all([getSkorSummary(), getRefleksiList()]);
    const persen = skor.maksTotal > 0 ? Math.round((skor.totalSkor / skor.maksTotal) * 100) : 0;
    const bintang = hitungBintang(persen);

    eventBridge.emit(EV.SHOW_RINGKASAN, {
      totalSkor: skor.totalSkor,
      maksTotal: skor.maksTotal,
      persen,
      bintang,
      pesan: PESAN[bintang],
      // hanya indikator yang punya soal (maks > 0), urut sesuai daftar resmi
      perIndikator: SEMUA_INDIKATOR.filter((k) => skor.maksPerIndikator[k] > 0).map((k) => ({
        key: k,
        label: INDIKATOR_LABEL[k],
        skor: skor.skorPerIndikator[k],
        maks: skor.maksPerIndikator[k],
      })),
      refleksi: refleksi.map((r) => ({
        idSoal: r.idSoal,
        judul: `Level ${String(r.level).replace('level', '')}: ${infoLevel(r.level)?.judul ?? r.level}`,
        refleksi: r.refleksi,
      })),
    });

    const onAksi = async ({ aksi }) => {
      if (aksi === 'ulang') await resetProgress();
      pindahScene(this, 'Menu');
    };
    eventBridge.once(EV.UI_ENDING_AKSI, onAksi);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => eventBridge.off(EV.UI_ENDING_AKSI, onAksi));
  }

  /** Confetti mini sekali jalan (DESIGN.md §8) — dilewati kalau user memilih reduced-motion. */
  confetti() {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const { width, height } = this.scale;
    const warna = [WARNA.primary, WARNA.secondary, WARNA.accent, WARNA.warning];
    for (let i = 0; i < 40; i++) {
      const p = this.add.rectangle(
        Phaser.Math.Between(0, width),
        Phaser.Math.Between(-200, -20),
        Phaser.Math.Between(8, 14),
        Phaser.Math.Between(14, 22),
        Phaser.Utils.Array.GetRandom(warna),
      );
      this.tweens.add({
        targets: p,
        y: height + 40,
        x: p.x + Phaser.Math.Between(-80, 80),
        angle: Phaser.Math.Between(180, 540),
        duration: Phaser.Math.Between(2500, 4500),
        delay: Phaser.Math.Between(0, 1500),
        onComplete: () => p.destroy(),
      });
    }
  }
}
