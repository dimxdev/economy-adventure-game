import { INDIKATOR } from './indikator.js';

/**
 * Urutan level game — SATU SUMBER KEBENARAN.
 *
 * Game berbentuk 1 alur menyambung (PROJECT.md §2). Untuk menambah Level 5 & 6
 * nanti: cukup tambahkan entri di array ini + daftarkan scene-nya di
 * `sceneRegistry.js` + buat `src/data/level5.js`. TIDAK perlu refactor.
 *
 * Field:
 *  - id        : kunci progress (dipakai di Dexie & resume)
 *  - sceneKey  : key scene Phaser (this.scene.start(sceneKey))
 *  - judul     : ditampilkan di HUD / menu
 *  - indikator : indikator pemahaman yang dinilai di level ini (PROJECT.md §5)
 *  - tbd       : true = konten belum turun dari klien, jangan dimasukkan alur main
 */
export const LEVELS = [
  {
    id: 'level1',
    sceneKey: 'Level1',
    judul: 'Misi Pengamatan',
    // sesuai mapping resmi PROJECT.md §5.1 (revisi brief klien)
    indikator: [INDIKATOR.MENAFSIRKAN, INDIKATOR.MEMBERI_CONTOH],
  },
  {
    id: 'level2',
    sceneKey: 'Level2',
    judul: 'Misi Klasifikasi',
    // sesuai mapping resmi PROJECT.md §5.1 (revisi brief klien)
    indikator: [INDIKATOR.MENGKLASIFIKASIKAN],
  },
  {
    id: 'level3',
    sceneKey: 'Level3',
    judul: 'Petualangan Produksi',
    // sesuai mapping resmi PROJECT.md §5.1 (revisi brief klien)
    indikator: [INDIKATOR.MENJELASKAN],
  },
  {
    id: 'level4',
    sceneKey: 'Level4',
    judul: 'Jalur Distribusi',
    // sesuai mapping resmi PROJECT.md §5.1 (revisi brief klien)
    indikator: [INDIKATOR.MEMBANDINGKAN],
  },
  {
    id: 'level5',
    sceneKey: 'Level5',
    judul: 'Misi Detektif Distribusi',
    // sesuai mapping resmi PROJECT.md §5.1 (revisi brief klien)
    indikator: [INDIKATOR.MENYIMPULKAN],
  },
  {
    id: 'level6',
    sceneKey: 'Level6',
    judul: 'Misi Pasar',
    // sesuai mapping resmi PROJECT.md §5.1 (revisi brief klien)
    indikator: [INDIKATOR.MERANGKUM],
  },
  {
    id: 'level7',
    sceneKey: 'Level7',
    judul: 'Misi Akhir',
    // Level 7 tidak punya indikator baru (PROJECT.md §5.1); pemetaan per-langkah ada di data/level7.js
    indikator: [],
  },
];

/** Scene setelah semua level selesai (FASE 9). */
export const ENDING_SCENE_KEY = 'Ending';
export const MENU_SCENE_KEY = 'Menu';

/** Level yang benar-benar dimainkan sekarang (buang yang masih TBD). */
export const LEVEL_AKTIF = LEVELS.filter((l) => !l.tbd);
