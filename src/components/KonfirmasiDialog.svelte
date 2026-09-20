<script>
  /**
   * Dialog konfirmasi ya/batal generic — untuk aksi yang menghapus data lokal
   * (mis. "Mulai dari awal" di Menu). Hasil dikirim balik lewat `ui:konfirmasi`.
   */
  import { ui } from '../stores/uiState.svelte.js';
  import { eventBridge, EV } from '../game/eventBridge.js';
  import Button from './Button.svelte';

  function jawab(ya) {
    ui.konfirmasi = null;
    eventBridge.emit(EV.UI_KONFIRMASI, { ya });
  }
</script>

{#if ui.konfirmasi}
  <div class="backdrop">
    <div class="card" role="alertdialog" aria-modal="true" tabindex="-1">
      <p>{ui.konfirmasi.pesan}</p>
      <div class="actions">
        <Button variant="ghost" onclick={() => jawab(false)}>{ui.konfirmasi.batal ?? 'Batal'}</Button>
        <Button variant="accent" onclick={() => jawab(true)}>{ui.konfirmasi.ya ?? 'Ya'}</Button>
      </div>
    </div>
  </div>
{/if}

<style>
  .backdrop {
    position: absolute;
    inset: 0;
    z-index: 35;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(74, 59, 42, 0.45);
    padding: var(--space-lg);
  }
  .card {
    max-width: 420px;
    width: 100%;
    background: var(--c-surface);
    border: 3px solid var(--c-accent);
    border-radius: var(--radius-lg);
    padding: var(--space-lg);
    text-align: center;
    box-shadow: var(--shadow-lift);
    animation: pop 0.2s ease;
  }
  p {
    margin: 0 0 var(--space-md);
    font-family: var(--font-body);
    font-weight: 700;
    font-size: 1.05rem;
    line-height: var(--leading-body);
    color: var(--c-ink);
  }
  .actions {
    display: flex;
    justify-content: center;
    gap: var(--space-sm);
  }
  @keyframes pop {
    from {
      transform: scale(0.9);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  }
</style>
