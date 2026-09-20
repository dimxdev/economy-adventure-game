<script>
  /**
   * UiLayer — perekat overlay Svelte ↔ event dari scene Phaser.
   * Dengarkan event di `eventBridge`, update `ui` state, komponen ikut ter-render.
   * Semua komponen di sini ada di atas canvas Phaser (lihat z-index tokens).
   */
  import { onMount } from 'svelte';
  import { ui, resetOverlay } from '../stores/uiState.svelte.js';
  import { eventBridge, EV } from '../game/eventBridge.js';
  import Hud from './Hud.svelte';
  import DialogBox from './DialogBox.svelte';
  import MateriPanel from './MateriPanel.svelte';
  import FeedbackModal from './FeedbackModal.svelte';
  import QuizPanel from './QuizPanel.svelte';
  import MultiQuizPanel from './MultiQuizPanel.svelte';
  import TtsPanel from './TtsPanel.svelte';
  import ReflectionPanel from './ReflectionPanel.svelte';
  import RingkasanPanel from './RingkasanPanel.svelte';
  import KonfirmasiDialog from './KonfirmasiDialog.svelte';

  onMount(() => {
    /** Scene berganti → atur visibilitas HUD, bersihkan modal sisa. */
    const onScene = (d = {}) => {
      resetOverlay();
      ui.hud.visible = !!d.showHud;
      if (d.judul != null) ui.hud.judul = d.judul;
      if (d.totalSteps != null) ui.hud.totalSteps = d.totalSteps;
      ui.hud.step = d.step ?? 0;
    };
    /** Kemajuan di dalam level. */
    const onProgress = (d = {}) => {
      ui.hud.visible = true;
      if (d.judul != null) ui.hud.judul = d.judul;
      if (d.totalSteps != null) ui.hud.totalSteps = d.totalSteps;
      if (d.step != null) ui.hud.step = d.step;
    };
    const onDialog = (d) => (ui.dialog = d);
    const onMateri = (d) => (ui.materi = d);
    const onFeedback = (d) => (ui.feedback = d);
    const onQuiz = (d) => (ui.quiz = d);
    const onMultiQuiz = (d) => (ui.multiQuiz = d);
    const onTts = (d) => (ui.tts = d);
    const onReflection = (d) => (ui.reflection = d);
    const onRingkasan = (d) => (ui.ringkasan = d);
    const onKonfirmasi = (d) => (ui.konfirmasi = d);
    // Poin bisa tiba SEBELUM atau SESUDAH feedback benar tampil (tergantung level),
    // jadi disimpan sebentar lalu kedaluwarsa sendiri kalau tidak terpakai.
    let poinTimer;
    const onPoin = (d) => {
      ui.poinBaru = d.poin;
      clearTimeout(poinTimer);
      poinTimer = setTimeout(() => (ui.poinBaru = null), 3500);
    };

    eventBridge.on(EV.SCENE_CHANGED, onScene);
    eventBridge.on(EV.LEVEL_PROGRESS, onProgress);
    eventBridge.on(EV.SHOW_DIALOG, onDialog);
    eventBridge.on(EV.SHOW_MATERI, onMateri);
    eventBridge.on(EV.SHOW_FEEDBACK, onFeedback);
    eventBridge.on(EV.SHOW_QUIZ, onQuiz);
    eventBridge.on(EV.SHOW_MULTIQUIZ, onMultiQuiz);
    eventBridge.on(EV.SHOW_TTS, onTts);
    eventBridge.on(EV.SHOW_REFLECTION, onReflection);
    eventBridge.on(EV.SHOW_RINGKASAN, onRingkasan);
    eventBridge.on(EV.SHOW_KONFIRMASI, onKonfirmasi);
    eventBridge.on(EV.POIN_DIDAPAT, onPoin);

    return () => {
      eventBridge.off(EV.SCENE_CHANGED, onScene);
      eventBridge.off(EV.LEVEL_PROGRESS, onProgress);
      eventBridge.off(EV.SHOW_DIALOG, onDialog);
      eventBridge.off(EV.SHOW_MATERI, onMateri);
      eventBridge.off(EV.SHOW_FEEDBACK, onFeedback);
      eventBridge.off(EV.SHOW_QUIZ, onQuiz);
      eventBridge.off(EV.SHOW_MULTIQUIZ, onMultiQuiz);
      eventBridge.off(EV.SHOW_TTS, onTts);
      eventBridge.off(EV.SHOW_REFLECTION, onReflection);
      eventBridge.off(EV.SHOW_RINGKASAN, onRingkasan);
      eventBridge.off(EV.SHOW_KONFIRMASI, onKonfirmasi);
      eventBridge.off(EV.POIN_DIDAPAT, onPoin);
      clearTimeout(poinTimer);
    };
  });
</script>

<div class="ui-layer">
  <Hud />
  <DialogBox />
  <MateriPanel />
  <QuizPanel />
  <MultiQuizPanel />
  <TtsPanel />
  <ReflectionPanel />
  <RingkasanPanel />
  <FeedbackModal />
  <KonfirmasiDialog />
</div>

<style>
  /* container tembus klik; hanya elemen interaktif anak yang menangkap pointer */
  .ui-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .ui-layer :global(button),
  .ui-layer :global(.backdrop),
  .ui-layer :global(.wrap),
  .ui-layer :global(.hud) {
    pointer-events: auto;
  }
</style>
