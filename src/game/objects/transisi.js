/**
 * Transisi antar-scene: fade sederhana (DESIGN.md §8 — "jangan transisi rumit").
 * Dilewati sepenuhnya kalau user memakai `prefers-reduced-motion`.
 */
const WARNA_FADE = [46, 42, 36]; // sama dengan latar canvas (#2e2a24)
const DURASI_KELUAR = 180;
const DURASI_MASUK = 220;

const kurangiGerak = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Panggil di awal `create()` scene: fade-in + reset penjaga pindah. */
export function fadeMasuk(scene) {
  scene._sedangPindah = false;
  if (!kurangiGerak()) scene.cameras.main.fadeIn(DURASI_MASUK, ...WARNA_FADE);
}

/** Ganti scene dengan fade-out singkat. Aman dipanggil berulang (klik ganda diabaikan). */
export function pindahScene(scene, key, data) {
  if (scene._sedangPindah) return;
  scene._sedangPindah = true;
  if (kurangiGerak()) {
    scene.scene.start(key, data);
    return;
  }
  const cam = scene.cameras.main;
  cam.once('camerafadeoutcomplete', () => scene.scene.start(key, data));
  cam.fadeOut(DURASI_KELUAR, ...WARNA_FADE);
}
