<script>
  /**
   * Kolom refleksi bebas — DESIGN.md §11.3: soal "jelaskan/simpulkan dengan
   * bahasamu sendiri" (Level 3, 5, 6, 7). SELALU opsional & TIDAK dinilai —
   * disimpan sebagai catatan untuk direview guru/orang tua, tidak memengaruhi
   * poin (bedanya dari QuizPanel: border dashed, label "(opsional)", ada
   * tombol "Lewati" yang sama pentingnya secara visual dengan "Kirim").
   */
  import { ui } from '../stores/uiState.svelte.js';
  import { eventBridge, EV } from '../game/eventBridge.js';
  import Button from './Button.svelte';

  let teks = $state('');
  let idSoalTerakhir = null;

  $effect(() => {
    if (ui.reflection && ui.reflection.idSoal !== idSoalTerakhir) {
      teks = '';
      idSoalTerakhir = ui.reflection.idSoal;
    }
  });

  function kirim(lewati) {
    const soal = ui.reflection;
    if (!soal) return;
    const nilai = lewati ? '' : teks.trim();
    ui.reflection = null;
    eventBridge.emit(EV.UI_SUBMIT_REFLECTION, { idSoal: soal.idSoal, teks: nilai });
  }
</script>

{#if ui.reflection}
  <div class="backdrop">
    <div class="panel" role="dialog" aria-modal="true" tabindex="-1">
      <h3>{ui.reflection.judul ?? 'Ceritakan dengan Bahasamu'}</h3>
      {#if ui.reflection.pertanyaan}
        <p class="pertanyaan">{ui.reflection.pertanyaan}</p>
      {/if}

      <label for="refleksi-teks" class="label-opsional">(opsional — tidak dinilai)</label>
      <textarea
        id="refleksi-teks"
        rows="4"
        bind:value={teks}
        placeholder={ui.reflection.placeholder ?? 'Coba ceritakan dengan kata-katamu sendiri... (boleh dikosongkan)'}
      ></textarea>

      <div class="actions">
        <Button variant="ghost" onclick={() => kirim(true)}>Lewati</Button>
        <Button variant="primary" onclick={() => kirim(false)}>Kirim</Button>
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
    max-width: 560px;
    background: var(--c-surface);
    border-radius: var(--radius-lg);
    padding: var(--space-lg);
    box-shadow: var(--shadow-lift);
  }
  h3 {
    margin: 0 0 var(--space-sm);
    font-family: var(--font-display);
    color: var(--c-ink);
  }
  .pertanyaan {
    margin: 0 0 var(--space-md);
    font-family: var(--font-body);
    line-height: var(--leading-body);
    color: var(--c-ink);
  }
  .label-opsional {
    display: block;
    margin-bottom: 4px;
    font-family: var(--font-body);
    font-style: italic;
    font-size: 0.85rem;
    color: var(--c-ink);
    opacity: 0.7;
  }
  textarea {
    width: 100%;
    resize: vertical;
    font-family: var(--font-body);
    font-size: 1rem;
    color: var(--c-ink);
    background: var(--c-white);
    border: 2px dashed var(--c-muted);
    border-radius: var(--radius-md);
    padding: var(--space-sm) var(--space-md);
    margin-bottom: var(--space-md);
  }
  textarea:focus {
    outline: none;
    border-color: var(--c-secondary);
  }
  .actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--space-sm);
  }
</style>
