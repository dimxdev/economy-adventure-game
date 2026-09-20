<script>
  /**
   * TTS (Teka-Teki Silang) — DESIGN.md §11.1: grid kotak uniform rounded,
   * kosong = Abu lembut, aktif/fokus = Krem Kertas + border Mentari, nomor
   * soal kecil di pojok kotak pertama tiap kata.
   *
   * Komponen GENERIC/reusable — cukup diberi `words` (baris/kolom/arah/jawaban)
   * lewat event `show-tts`, tidak tahu-menahu soal Level 2 secara spesifik.
   *
   * Auto-advance fokus setelah mengetik dibuat SEDERHANA: urut berdasar posisi
   * baris→kolom (bukan per-arah-kata), cukup untuk grid kecil seperti ini —
   * siswa tetap bisa tap kotak mana pun langsung kalau urutan itu tidak pas.
   */
  import { SvelteSet } from 'svelte/reactivity';
  import { ui } from '../stores/uiState.svelte.js';
  import { eventBridge, EV } from '../game/eventBridge.js';
  import Button from './Button.svelte';

  let isi = $state({}); // "r,c" -> 1 huruf
  // PENTING: $state(new Set()) TIDAK membuat .add()/.delete() reaktif di Svelte 5 —
  // harus SvelteSet dari 'svelte/reactivity' supaya mutasi in-place (bukan reassignment) ikut ter-render.
  let salahSet = $state(new SvelteSet());
  let idSoalTerakhir = null;

  const sel = $derived(buildGrid(ui.tts));

  // reset input cuma saat soal BARU dibuka (idSoal beda) — bukan saat retry
  // soal yang sama, supaya huruf yang sudah diisi siswa tidak hilang.
  $effect(() => {
    if (ui.tts && ui.tts.idSoal !== idSoalTerakhir) {
      isi = {};
      salahSet = new SvelteSet();
      idSoalTerakhir = ui.tts.idSoal;
    }
  });

  function buildGrid(soal) {
    if (!soal) return null;
    const cells = new Map();
    for (const w of soal.words) {
      for (let i = 0; i < w.jawaban.length; i++) {
        const r = w.arah === 'bawah' ? w.row + i : w.row;
        const c = w.arah === 'kanan' ? w.col + i : w.col;
        const key = `${r},${c}`;
        const existing = cells.get(key);
        cells.set(key, { r, c, nomor: i === 0 ? w.nomor : existing?.nomor ?? null });
      }
    }
    const order = [...cells.keys()].sort((a, b) => {
      const [ra, ca] = a.split(',').map(Number);
      const [rb, cb] = b.split(',').map(Number);
      return ra - rb || ca - cb;
    });
    return { cells, order };
  }

  function focusCell(key) {
    document.getElementById(`tts-${key}`)?.focus();
  }

  function onInput(key, e) {
    const v = (e.target.value || '').slice(-1).toUpperCase();
    isi[key] = v;
    e.target.value = v;
    salahSet.delete(key);
    if (v && sel) {
      const idx = sel.order.indexOf(key);
      const next = sel.order[idx + 1];
      if (next) focusCell(next);
    }
  }

  function onKeydown(key, e) {
    if (e.key === 'Backspace' && !isi[key] && sel) {
      const idx = sel.order.indexOf(key);
      const prev = sel.order[idx - 1];
      if (prev) focusCell(prev);
    }
  }

  function kataSiswa(w) {
    let s = '';
    for (let i = 0; i < w.jawaban.length; i++) {
      const r = w.arah === 'bawah' ? w.row + i : w.row;
      const c = w.arah === 'kanan' ? w.col + i : w.col;
      s += isi[`${r},${c}`] ?? '';
    }
    return s;
  }

  function periksa() {
    const soal = ui.tts;
    if (!soal) return;

    const hasilPerKata = soal.words.map((w) => ({ w, benar: kataSiswa(w) === w.jawaban }));
    const semuaBenar = hasilPerKata.every((h) => h.benar);

    const salahBaru = new SvelteSet();
    if (!semuaBenar) {
      for (const { w, benar } of hasilPerKata) {
        if (benar) continue;
        for (let i = 0; i < w.jawaban.length; i++) {
          const r = w.arah === 'bawah' ? w.row + i : w.row;
          const c = w.arah === 'kanan' ? w.col + i : w.col;
          salahBaru.add(`${r},${c}`);
        }
      }
    }
    salahSet = salahBaru;

    const pesan = semuaBenar ? soal.feedbackBenar : soal.feedbackSalah;
    eventBridge.emit(EV.UI_SUBMIT_TTS, { idSoal: soal.idSoal, benar: semuaBenar });
    ui.feedback = { benar: semuaBenar, pesan };
    if (semuaBenar) ui.tts = null;
  }
</script>

{#if ui.tts && sel}
  <div class="backdrop">
    <div class="panel" role="dialog" aria-modal="true" tabindex="-1">
      <h3>Teka-Teki Silang</h3>

      <div
        class="grid"
        style="grid-template-columns: repeat({ui.tts.cols}, 44px); grid-template-rows: repeat({ui.tts.rows}, 44px);"
      >
        {#each Array(ui.tts.rows) as _, r}
          {#each Array(ui.tts.cols) as _, c}
            {@const key = `${r},${c}`}
            {@const cell = sel.cells.get(key)}
            <div class="slot" style="grid-row:{r + 1}; grid-column:{c + 1}">
              {#if cell}
                <div class="kotak" class:salah={salahSet.has(key)}>
                  {#if cell.nomor}<span class="nomor">{cell.nomor}</span>{/if}
                  <input
                    id="tts-{key}"
                    maxlength="1"
                    value={isi[key] ?? ''}
                    oninput={(e) => onInput(key, e)}
                    onkeydown={(e) => onKeydown(key, e)}
                    aria-label="kotak baris {r + 1} kolom {c + 1}"
                  />
                </div>
              {/if}
            </div>
          {/each}
        {/each}
      </div>

      <ol class="definisi">
        {#each ui.tts.words as w (w.id)}
          <li><strong>{w.nomor}.</strong> {w.definisi}</li>
        {/each}
      </ol>

      <div class="actions">
        <Button variant="primary" onclick={periksa}>Periksa</Button>
      </div>
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: absolute;
    inset: 0;
    z-index: 25;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(74, 59, 42, 0.45);
    padding: var(--space-md);
    overflow-y: auto;
  }
  .panel {
    width: 100%;
    max-width: 620px;
    max-height: 96%;
    overflow-y: auto;
    background: var(--c-surface);
    border-radius: var(--radius-lg);
    padding: var(--space-lg);
    box-shadow: var(--shadow-lift);
  }
  h3 {
    margin: 0 0 var(--space-md);
    font-family: var(--font-display);
    color: var(--c-ink);
    text-align: center;
  }
  .grid {
    display: grid;
    gap: 3px;
    justify-content: center;
    margin: 0 auto var(--space-md);
  }
  .slot {
    width: 44px;
    height: 44px;
  }
  .kotak {
    position: relative;
    width: 100%;
    height: 100%;
    background: var(--c-muted);
    border: 2px solid var(--c-ink);
    border-radius: var(--radius-sm);
  }
  .kotak.salah {
    border-color: var(--c-warning);
    background: #f6d9d5;
  }
  .kotak input {
    width: 100%;
    height: 100%;
    border: none;
    background: transparent;
    text-align: center;
    text-transform: uppercase;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 20px;
    color: var(--c-ink);
    padding: 0;
  }
  .kotak input:focus {
    outline: none;
    background: var(--c-surface);
    box-shadow: inset 0 0 0 2px var(--c-accent);
    border-radius: var(--radius-sm);
  }
  .nomor {
    position: absolute;
    top: 1px;
    left: 2px;
    font-size: 11px;
    color: var(--c-ink);
    opacity: 0.6;
    line-height: 1;
    pointer-events: none;
  }
  .definisi {
    margin: 0 0 var(--space-md);
    padding-left: 1.2em;
    font-family: var(--font-body);
    font-size: 0.92rem;
    line-height: var(--leading-body);
    color: var(--c-ink);
  }
  .definisi li {
    margin-bottom: 4px;
  }
  .actions {
    /* menempel di dasar panel — tombol tetap terlihat di HP landscape yang pendek */
    position: sticky;
    bottom: calc(-1 * var(--space-lg));
    display: flex;
    justify-content: center;
    margin: 0 calc(-1 * var(--space-lg)) calc(-1 * var(--space-lg));
    padding: var(--space-sm) var(--space-lg) var(--space-md);
    background: var(--c-surface);
    border-top: 2px solid var(--c-muted);
  }
</style>
