<script>
  /**
   * Layar ringkasan akhir (FASE 11): total skor, bintang, breakdown per 7
   * indikator pemahaman, catatan refleksi untuk guru/orang tua, dan tombol
   * ulang/menu. Skor TIDAK dikirim ke mana pun (local-only, PROJECT.md §5.4).
   *
   * Tone: selalu positif — minimal 1 bintang (DESIGN.md §1 prinsip 4).
   */
  import { ui } from '../stores/uiState.svelte.js';
  import { eventBridge, EV } from '../game/eventBridge.js';
  import Button from './Button.svelte';

  let konfirmasiUlang = $state(false);

  $effect(() => {
    // tiap kali ringkasan baru muncul, mulai dari kondisi bersih
    if (ui.ringkasan) konfirmasiUlang = false;
  });

  function aksi(nama) {
    eventBridge.emit(EV.UI_ENDING_AKSI, { aksi: nama });
  }

  const pct = (skor, maks) => (maks > 0 ? Math.round((skor / maks) * 100) : 0);
</script>

{#if ui.ringkasan}
  {@const r = ui.ringkasan}
  <div class="backdrop">
    <div class="panel" role="dialog" aria-modal="true" tabindex="-1" aria-label="Ringkasan hasil belajar">
      <header>
        <h2>Festival Produk Lokal Berhasil! 🎉</h2>
        <p class="pesan">{r.pesan}</p>
      </header>

      <section class="total">
        <div class="bintang" aria-label="{r.bintang} dari 3 bintang">
          {#each [1, 2, 3] as n}
            <span class:nyala={n <= r.bintang}>★</span>
          {/each}
        </div>
        <div class="angka">
          <strong>{r.totalSkor}</strong> <span>/ {r.maksTotal} poin</span>
        </div>
      </section>

      <section>
        <h3>Skor per kemampuan</h3>
        <ul class="indikator">
          {#each r.perIndikator as i (i.key)}
            <li>
              <div class="baris">
                <span class="nama">{i.label}</span>
                <span class="nilai">{i.skor}/{i.maks}</span>
              </div>
              <div class="bar" role="progressbar" aria-valuenow={i.skor} aria-valuemin="0" aria-valuemax={i.maks}>
                <div class="isi" style="width: {pct(i.skor, i.maks)}%"></div>
              </div>
            </li>
          {/each}
        </ul>
      </section>

      {#if r.refleksi.length}
        <details class="refleksi">
          <summary>Catatan refleksi (untuk guru / orang tua)</summary>
          <ul>
            {#each r.refleksi as c (c.idSoal)}
              <li><strong>{c.judul}</strong><br />{c.refleksi}</li>
            {/each}
          </ul>
        </details>
      {/if}

      <div class="actions">
        {#if konfirmasiUlang}
          <p class="tanya">Yakin ulang dari awal? Semua skor dan progress akan dihapus.</p>
          <Button variant="ghost" onclick={() => (konfirmasiUlang = false)}>Batal</Button>
          <Button variant="accent" onclick={() => aksi('ulang')}>Ya, ulangi</Button>
        {:else}
          <Button variant="secondary" onclick={() => aksi('menu')}>Ke Menu</Button>
          <Button variant="accent" onclick={() => (konfirmasiUlang = true)}>Main dari awal</Button>
        {/if}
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
    background: rgba(74, 59, 42, 0.35);
    padding: var(--space-md);
  }
  .panel {
    width: 100%;
    max-width: 640px;
    max-height: 96%;
    overflow-y: auto;
    background: var(--c-surface);
    border-radius: var(--radius-lg);
    padding: var(--space-lg);
    box-shadow: var(--shadow-lift);
  }
  header {
    text-align: center;
  }
  h2 {
    margin: 0 0 4px;
    font-family: var(--font-display);
    font-size: 1.4rem;
    color: var(--c-ink);
  }
  .pesan {
    margin: 0 0 var(--space-md);
    font-family: var(--font-body);
    line-height: var(--leading-body);
    color: var(--c-ink);
  }
  .total {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-lg);
    margin-bottom: var(--space-md);
  }
  .bintang {
    font-size: 2.2rem;
    letter-spacing: 4px;
    color: var(--c-muted);
  }
  .bintang .nyala {
    color: var(--c-accent);
  }
  .angka strong {
    font-family: var(--font-display);
    font-size: 2rem;
    color: var(--c-primary);
  }
  .angka span {
    font-family: var(--font-body);
    color: var(--c-ink);
  }
  h3 {
    margin: 0 0 var(--space-sm);
    font-family: var(--font-display);
    font-size: 1.05rem;
    color: var(--c-ink);
  }
  .indikator {
    list-style: none;
    margin: 0 0 var(--space-md);
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .baris {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-body);
    font-size: 0.92rem;
    color: var(--c-ink);
    margin-bottom: 3px;
  }
  .nilai {
    font-weight: 800;
  }
  .bar {
    height: 12px;
    border-radius: var(--radius-pill);
    background: var(--c-muted);
    overflow: hidden;
  }
  .isi {
    height: 100%;
    background: var(--c-primary);
    border-radius: var(--radius-pill);
    transition: width 0.5s ease;
  }
  .refleksi {
    margin-bottom: var(--space-md);
    font-family: var(--font-body);
    font-size: 0.9rem;
    color: var(--c-ink);
  }
  .refleksi summary {
    cursor: pointer;
    font-weight: 700;
  }
  .refleksi ul {
    margin: 8px 0 0;
    padding-left: 1.1em;
  }
  .refleksi li {
    margin-bottom: 8px;
    line-height: var(--leading-body);
  }
  .actions {
    /* menempel di dasar panel supaya tombol selalu terlihat di layar HP landscape yang pendek */
    position: sticky;
    bottom: calc(-1 * var(--space-lg));
    margin: 0 calc(-1 * var(--space-lg)) calc(-1 * var(--space-lg));
    padding: var(--space-sm) var(--space-lg) var(--space-md);
    background: var(--c-surface);
    border-top: 2px solid var(--c-muted);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
  }
  .tanya {
    flex-basis: 100%;
    margin: 0;
    text-align: center;
    font-family: var(--font-body);
    font-weight: 700;
    color: var(--c-ink);
  }
</style>
