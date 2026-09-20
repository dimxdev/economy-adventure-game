/** Fisher-Yates shuffle — dipakai untuk mengacak posisi kartu/item di level. */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Hitung posisi {x,y} n kartu berjejer, rata tengah, lebar kartu tetap.
 * Dipakai untuk tray/slot kartu urutan (Level 3 & 4) supaya jumlah kartu
 * berapa pun (4, 5, dst) tetap tersusun rapi & simetris di 1280px.
 */
export function layoutRow(n, y, { width = 1280, cardW = 200, margin = 60 } = {}) {
  const totalW = width - margin * 2;
  const gap = n > 1 ? (totalW - n * cardW) / (n - 1) : 0;
  return Array.from({ length: n }, (_, i) => ({ x: margin + cardW / 2 + i * (cardW + gap), y }));
}
