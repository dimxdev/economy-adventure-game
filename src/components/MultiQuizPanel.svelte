<script>
  /**
   * Soal pilihan ganda MULTI-select — varian QuizPanel untuk soal "pilih semua
   * yang benar" (mis. Indikator 5 Membandingkan, Level 4). Kartu checkbox,
   * benar hanya jika himpunan terpilih PERSIS sama dengan himpunan opsi benar
   * (tidak kurang, tidak lebih).
   */
  import { SvelteSet } from 'svelte/reactivity';
  import { ui } from '../stores/uiState.svelte.js';
  import { eventBridge, EV } from '../game/eventBridge.js';
  import Button from './Button.svelte';

  // PENTING: $state(new Set()) TIDAK membuat .add()/.delete() reaktif di Svelte 5
  // (cuma reassignment `x = ...` yang reaktif untuk Set/Map biasa). Harus pakai
  // SvelteSet dari 'svelte/reactivity' supaya mutasi in-place ikut ter-render.
  let dipilih = $state(new SvelteSet());
  let idSoalTerakhir = null;

  $effect(() => {
    if (ui.multiQuiz && ui.multiQuiz.idSoal !== idSoalTerakhir) {
      dipilih = new SvelteSet();
      idSoalTerakhir = ui.multiQuiz.idSoal;
    }
  });

  function toggle(id) {
    if (dipilih.has(id)) dipilih.delete(id);
    else dipilih.add(id);
  }

  function periksa() {
    const soal = ui.multiQuiz;
    if (!soal) return;

    const benarIds = new Set(soal.opsi.filter((o) => o.benar).map((o) => o.id));
    const semuaBenar = dipilih.size === benarIds.size && [...dipilih].every((id) => benarIds.has(id));
    const pesan = semuaBenar ? soal.feedbackBenar : soal.feedbackSalah;

    eventBridge.emit(EV.UI_SUBMIT_MULTIQUIZ, { idSoal: soal.idSoal, benar: semuaBenar });
    ui.feedback = { benar: semuaBenar, pesan };
    if (semuaBenar) ui.multiQuiz = null;
  }
</script>

{#if ui.multiQuiz}
  <div class="backdrop">
    <div class="panel" role="dialog" aria-modal="true" tabindex="-1" aria-label={ui.multiQuiz.pertanyaan}>
      <h3>{ui.multiQuiz.pertanyaan}</h3>
      <p class="petunjuk">Pilih semua jawaban yang benar (bisa lebih dari satu).</p>

      <div class="opsi">
        {#each ui.multiQuiz.opsi as o (o.id)}
          <button class="kartu-opsi" class:terpilih={dipilih.has(o.id)} onclick={() => toggle(o.id)}>
            <span class="cek" aria-hidden="true">{dipilih.has(o.id) ? '☑' : '☐'}</span>
            {o.teks}
          </button>
        {/each}
      </div>

      <div class="actions">
        <Button variant="primary" disabled={dipilih.size === 0} onclick={periksa}>Periksa</Button>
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
    padding: var(--space-lg);
  }
  .panel {
    width: 100%;
    max-width: 640px;
    max-height: 90%;
    overflow-y: auto;
    background: var(--c-surface);
    border-radius: var(--radius-lg);
    padding: var(--space-lg);
    box-shadow: var(--shadow-lift);
  }
  h3 {
    margin: 0 0 4px;
    font-family: var(--font-body);
    font-weight: 800;
    font-size: 1.1rem;
    line-height: var(--leading-body);
    color: var(--c-ink);
  }
  .petunjuk {
    margin: 0 0 var(--space-md);
    font-family: var(--font-body);
    font-size: 0.85rem;
    font-style: italic;
    color: var(--c-ink);
    opacity: 0.7;
  }
  .opsi {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }
  .kartu-opsi {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    text-align: left;
    font-family: var(--font-body);
    font-size: 0.98rem;
    color: var(--c-ink);
    background: var(--c-white);
    border: 2px solid var(--c-muted);
    border-radius: var(--radius-md);
    padding: var(--space-sm) var(--space-md);
    cursor: pointer;
    transition: border-color 0.12s ease;
  }
  .kartu-opsi:hover {
    border-color: var(--c-secondary);
  }
  .kartu-opsi.terpilih {
    border-color: var(--c-primary);
    border-width: 3px;
    font-weight: 700;
  }
  .cek {
    flex: none;
    font-size: 1.1rem;
    line-height: 1.3;
  }
  .actions {
    /* menempel di dasar panel — tombol tetap terlihat di HP landscape yang pendek */
    position: sticky;
    bottom: calc(-1 * var(--space-lg));
    display: flex;
    justify-content: center;
    margin: var(--space-md) calc(-1 * var(--space-lg)) calc(-1 * var(--space-lg));
    padding: var(--space-sm) var(--space-lg) var(--space-md);
    background: var(--c-surface);
    border-top: 2px solid var(--c-muted);
  }
</style>
