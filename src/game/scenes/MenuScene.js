import Phaser from 'phaser';
import { eventBridge, EV, bersihkanListenerUI } from '../eventBridge.js';
import { loadProgress, resetProgress } from '../../services/progress.js';
import { tentukanTujuanAwal } from '../sceneRegistry.js';
import { LEVEL_AKTIF } from '../../data/levels.js';
import { makeButton } from '../objects/UiButton.js';
import { fadeMasuk, pindahScene } from '../objects/transisi.js';
import { WARNA } from '../../data/design.js';
import { TUJUAN_BELAJAR, NARASI_PEMBUKA, SAPAAN_MENU } from '../../data/learning.js';

/**
 * MenuScene — Main Menu (PROJECT.md §4): judul, Zara + animasi pembuka,
 * sapaan first-person, tombol Mulai / Lanjutkan, tombol Tujuan Belajar
 * (Capaian Pembelajaran + cara bermain). Saat memulai petualangan baru, tampil
 * narasi pembuka first-person yang memperkenalkan Pak Ali (PROJECT.md §2).
 */
export class MenuScene extends Phaser.Scene {
  constructor() {
    super('Menu');
  }

  async create() {
    const { width, height } = this.scale;
    fadeMasuk(this);
    this.sedangMulai = false;
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, bersihkanListenerUI);
    eventBridge.emit(EV.SCENE_CHANGED, { showHud: false });

    this.add.image(width / 2, height / 2, 'bg_menu').setDisplaySize(width, height);
    this.add.image(width / 2, 128, 'logo').setOrigin(0.5);

    // Zara di kiri-bawah + idle bob (animasi pembuka sederhana)
    const zara = this.add.image(232, height + 6, 'zara_idle').setOrigin(0.5, 1);
    this.tweens.add({
      targets: zara,
      y: zara.y - 14,
      duration: 1600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    const colX = width / 2 + 80;

    this.add
      .text(colX, 248, SAPAAN_MENU, {
        fontFamily: 'Nunito, sans-serif',
        fontSize: '28px',
        color: '#4A3B2A',
        align: 'center',
        backgroundColor: '#FBF6EC',
        padding: { x: 18, y: 14 },
      })
      .setOrigin(0.5);

    const progress = await loadProgress();
    const tujuan = tentukanTujuanAwal(progress);

    let y = 372;
    const gap = 82;

    if (tujuan.adaProgress) {
      // semua level selesai → tombol utama membuka layar hasil (Ending), bukan mengulang Level 1
      const tamat = tujuan.lanjutLevelId === null;
      makeButton(this, colX, y, tamat ? 'LIHAT HASIL' : 'LANJUTKAN', {
        color: WARNA.primary,
        width: 300,
        onClick: () => pindahScene(this, tujuan.lanjutSceneKey),
      });
      y += gap;
      makeButton(this, colX, y, 'Mulai dari awal', {
        color: WARNA.secondary,
        width: 300,
        fontSize: 20,
        onClick: () => this.konfirmasiMulaiBaru(),
      });
      y += gap;
    } else {
      makeButton(this, colX, y, 'MULAI', {
        color: WARNA.primary,
        width: 300,
        onClick: () => this.mulaiPetualangan(false),
      });
      y += gap;
    }

    makeButton(this, colX, y, 'Tujuan Belajar', {
      color: WARNA.accent,
      width: 300,
      fontSize: 20,
      onClick: () => eventBridge.emit(EV.SHOW_MATERI, TUJUAN_BELAJAR),
    });
  }

  /** "Mulai dari awal" menghapus progress lokal — minta konfirmasi dulu. */
  konfirmasiMulaiBaru() {
    if (this.sedangMulai) return;
    eventBridge.emit(EV.SHOW_KONFIRMASI, {
      pesan: 'Mulai dari awal? Semua skor dan progress yang tersimpan akan dihapus.',
      ya: 'Ya, mulai dari awal',
      batal: 'Batal',
    });
    eventBridge.once(EV.UI_KONFIRMASI, ({ ya }) => {
      if (ya) this.mulaiPetualangan(true);
    });
  }

  /** Narasi pembuka first-person → Level 1. `reset` = hapus progress lama dulu. */
  async mulaiPetualangan(reset) {
    if (this.sedangMulai) return;
    this.sedangMulai = true;
    if (reset) await resetProgress();
    eventBridge.emit(EV.SHOW_DIALOG, { speaker: 'Zara', text: NARASI_PEMBUKA });
    eventBridge.once(EV.UI_CLOSE_DIALOG, () => pindahScene(this, LEVEL_AKTIF[0]?.sceneKey ?? 'Level1'));
  }
}
