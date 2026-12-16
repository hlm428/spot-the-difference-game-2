// AFTERIMAGE ATLAS: Twin Restoration
// Pointer hit-testing on twin canvases, button handlers, and keyboard shortcuts (H, N, R, A, M).

export function bindAtlasInput(engine, audio, dom, onRenderRequest) {
  function handlePointer(canvas, side, event) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    if (nx < 0 || nx > 1 || ny < 0 || ny > 1) return;
    engine.handleCanvasClick(nx, ny, side, performance.now());
    onRenderRequest();
  }

  dom.canvasOrig.addEventListener('pointerdown', (e) => handlePointer(dom.canvasOrig, 'orig', e));
  dom.canvasAfter.addEventListener('pointerdown', (e) => handlePointer(dom.canvasAfter, 'after', e));

  const onHint = () => {
    engine.useHint();
    onRenderRequest();
  };
  dom.btnHint?.addEventListener('click', onHint);
  dom.btnHintMobile?.addEventListener('click', onHint);

  dom.btnArchive?.addEventListener('click', () => engine.toggleArchive());
  dom.btnBackToPlay?.addEventListener('click', () => engine.setView('play'));
  dom.btnRestart?.addEventListener('click', () => {
    engine.restartScene();
    onRenderRequest();
  });
  dom.btnNextScene?.addEventListener('click', () => {
    engine.nextScene();
    onRenderRequest();
  });
  dom.btnRetry?.addEventListener('click', () => {
    engine.restartScene();
    onRenderRequest();
  });
  dom.btnOverlayArchive?.addEventListener('click', () => engine.setView('archive'));

  dom.btnMute?.addEventListener('click', () => {
    audio.toggleMute();
    engine.emit();
  });

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key.toLowerCase();
    if (key === 'h') {
      e.preventDefault();
      engine.useHint();
      onRenderRequest();
    } else if (key === 'n') {
      e.preventDefault();
      engine.nextScene();
      onRenderRequest();
    } else if (key === 'r') {
      e.preventDefault();
      engine.restartScene();
      onRenderRequest();
    } else if (key === 'a' || key === 'escape') {
      e.preventDefault();
      engine.toggleArchive();
    } else if (key === 'm') {
      e.preventDefault();
      audio.toggleMute();
      engine.emit();
    }
  });
}
