// AFTERIMAGE ATLAS: Twin Restoration
// Application bootstrap: wires engine, procedural renderer, DOM HUD, Archive chapter grid, and RAF loop.

import { DIFFS_PER_SCENE } from './worlds.js';
import { AtlasAudio } from './audio.js';
import { AtlasEngine } from './engine.js';
import { bindAtlasInput } from './input.js';
import { renderSceneCanvas, renderWorldEmblem } from './render.js';
import { getRequestedShot, applyShotState } from './shots.js';

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function renderSealSlots(container, foundCount) {
  if (!container) return;
  container.innerHTML = '';
  for (let i = 0; i < DIFFS_PER_SCENE; i++) {
    const slot = document.createElement('span');
    slot.className = i < foundCount ? 'seal-slot lit' : 'seal-slot';
    slot.setAttribute('aria-label', i < foundCount ? `Seal ${i + 1} restored` : `Seal ${i + 1} unfound`);
    container.appendChild(slot);
  }
}

function sizeCanvasToDisplay(canvas) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return false;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(rect.width * dpr);
  const targetH = Math.round(rect.height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
    return true;
  }
  return false;
}

function init() {
  const dom = {
    playView: document.getElementById('play-view'),
    archiveView: document.getElementById('archive-view'),
    canvasOrig: document.getElementById('canvas-orig'),
    canvasAfter: document.getElementById('canvas-after'),

    worldBadge: document.getElementById('world-badge'),
    sceneTitle: document.getElementById('scene-title'),
    giantCounter: document.getElementById('giant-counter'),
    giantCounterMobile: document.getElementById('giant-counter-mobile'),
    sealSlots: document.getElementById('seal-slots'),
    sealSlotsMobile: document.getElementById('seal-slots-mobile'),

    statTimer: document.getElementById('stat-timer'),
    statScore: document.getElementById('stat-score'),
    statCombo: document.getElementById('stat-combo'),
    btnHint: document.getElementById('btn-hint'),
    btnHintMobile: document.getElementById('btn-hint-mobile'),
    btnArchive: document.getElementById('btn-archive'),
    btnRestart: document.getElementById('btn-restart'),
    btnMute: document.getElementById('btn-mute'),
    statusToast: document.getElementById('status-toast'),

    completeOverlay: document.getElementById('complete-overlay'),
    stampTitle: document.getElementById('stamp-title'),
    stampSubtitle: document.getElementById('stamp-subtitle'),
    overlayStars: document.getElementById('overlay-stars'),
    ovTime: document.getElementById('ov-time'),
    ovScore: document.getElementById('ov-score'),
    ovAccuracy: document.getElementById('ov-accuracy'),
    ovCombo: document.getElementById('ov-combo'),
    ovAtlas: document.getElementById('ov-atlas'),
    btnNextScene: document.getElementById('btn-next-scene'),
    btnRetry: document.getElementById('btn-retry'),
    btnOverlayArchive: document.getElementById('btn-overlay-archive'),

    archiveTotal: document.getElementById('archive-total'),
    archiveScenes: document.getElementById('archive-scenes'),
    archiveStars: document.getElementById('archive-stars'),
    archiveFill: document.getElementById('archive-fill'),
    archiveBadges: document.getElementById('archive-badges'),
    worldGrid: document.getElementById('world-grid'),
    btnBackToPlay: document.getElementById('btn-back-to-play'),
  };

  const audio = new AtlasAudio();
  const engine = new AtlasEngine(audio);

  let needsCanvasDraw = true;
  const requestDraw = () => {
    needsCanvasDraw = true;
  };

  function renderArchive() {
    const stats = engine.getAtlasStats();
    dom.archiveTotal.textContent = `${stats.totalFound} / ${stats.totalDiffs}`;
    dom.archiveScenes.textContent = `${stats.scenesCleared} / ${stats.totalScenes} SCENES`;
    dom.archiveStars.textContent = `${stats.totalStars} ★`;
    dom.archiveFill.style.width = `${Math.round((stats.totalFound / stats.totalDiffs) * 100)}%`;

    dom.archiveBadges.innerHTML = '';
    for (const b of stats.badges) {
      const pill = document.createElement('span');
      pill.className = b.unlocked ? 'atlas-badge unlocked' : 'atlas-badge';
      pill.textContent = b.unlocked ? `★ ${b.label}` : b.label;
      dom.archiveBadges.appendChild(pill);
    }

    dom.worldGrid.innerHTML = '';
    for (const ws of stats.worldSummaries) {
      const { world } = ws;
      const card = document.createElement('article');
      card.className = ws.completed ? 'world-card completed' : 'world-card';
      card.style.background = world.palette.cardBg;
      card.style.borderColor = world.palette.cardBorder;

      const topRow = document.createElement('div');
      topRow.className = 'world-card-top';

      const emblemCanvas = document.createElement('canvas');
      emblemCanvas.className = 'world-emblem';
      emblemCanvas.width = 160;
      emblemCanvas.height = 110;
      renderWorldEmblem(emblemCanvas, world);

      const meta = document.createElement('div');
      meta.className = 'world-meta';
      meta.innerHTML = `
        <div class="world-chapter">WORLD ${world.roman} · ${ws.cleared}/4 PLATES</div>
        <h3 class="world-name">${world.name}</h3>
        <div class="world-tagline">${world.tagline}</div>
      `;

      topRow.appendChild(emblemCanvas);
      topRow.appendChild(meta);

      const dotsRow = document.createElement('div');
      dotsRow.className = 'scene-dots';
      ws.sceneStates.forEach((sc, sIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = sc.perfected
          ? 'scene-dot perfected'
          : sc.cleared
          ? 'scene-dot cleared'
          : sc.found > 0
          ? 'scene-dot started'
          : 'scene-dot';
        btn.title = `${sc.name} (${sc.found}/7)`;
        btn.innerHTML = `<span class="dot-pip"></span><span class="dot-name">${sc.name}</span><span class="dot-count">${sc.found}/7</span>`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          engine.progressOverride = null;
          engine.loadScene(world.index, sIdx);
          requestDraw();
        });
        dotsRow.appendChild(btn);
      });

      const foot = document.createElement('div');
      foot.className = 'world-card-foot';
      foot.innerHTML = `
        <span class="world-badge-pill">${ws.completed ? '★ ' : ''}${world.badge}</span>
        <span class="world-diff-tally">${ws.found} / ${ws.total}</span>
      `;

      card.appendChild(topRow);
      card.appendChild(dotsRow);
      card.appendChild(foot);

      card.addEventListener('click', () => {
        const firstUnfinished = ws.sceneStates.findIndex((s) => !s.cleared);
        engine.progressOverride = null;
        engine.loadScene(world.index, firstUnfinished === -1 ? 0 : firstUnfinished);
        requestDraw();
      });

      dom.worldGrid.appendChild(card);
    }
  }

  function syncUI() {
    const { world, scene } = engine.blueprint;
    const remaining = engine.getRemainingCount();
    const foundCount = engine.foundIds.size;

    const isArchive = engine.view === 'archive';
    dom.playView.classList.toggle('hidden', isArchive);
    dom.archiveView.classList.toggle('hidden', !isArchive);

    if (isArchive) {
      renderArchive();
      return;
    }

    dom.worldBadge.textContent = `W${world.index + 1} · ${world.name.toUpperCase()}`;
    dom.sceneTitle.textContent = scene.name;

    const counterLabel = remaining === 0 ? 'ALL SEALED' : `${remaining} LEFT`;
    dom.giantCounter.textContent = counterLabel;
    dom.giantCounter.classList.toggle('done', remaining === 0);
    if (dom.giantCounterMobile) {
      dom.giantCounterMobile.textContent = counterLabel;
      dom.giantCounterMobile.classList.toggle('done', remaining === 0);
    }

    renderSealSlots(dom.sealSlots, foundCount);
    renderSealSlots(dom.sealSlotsMobile, foundCount);

    dom.statTimer.textContent = formatTime(engine.timeLeft);
    dom.statTimer.classList.toggle('low', engine.timeLeft <= 20 && engine.status === 'playing');
    dom.statScore.textContent = engine.score.toLocaleString('en-US');
    dom.statCombo.textContent = `x${Math.max(1, engine.combo)}`;

    const hintText = `HINT (${engine.hintsLeft})`;
    if (dom.btnHint) {
      dom.btnHint.textContent = hintText;
      dom.btnHint.disabled = engine.hintsLeft <= 0 || engine.status !== 'playing';
    }
    if (dom.btnHintMobile) {
      dom.btnHintMobile.textContent = hintText;
      dom.btnHintMobile.disabled = engine.hintsLeft <= 0 || engine.status !== 'playing';
    }
    if (dom.btnMute) {
      dom.btnMute.textContent = audio.isMuted() ? 'SFX OFF' : 'SFX ON';
    }
    if (dom.statusToast) {
      dom.statusToast.textContent = engine.lastEvent;
    }

    // Complete / Timeout Overlay
    const showOverlay = engine.status === 'complete' || engine.status === 'timeout';
    dom.completeOverlay.classList.toggle('hidden', !showOverlay);
    if (showOverlay) {
      const isPerfect = engine.status === 'complete' && engine.mistakes === 0 && engine.hintsUsed === 0;
      const stats = engine.getAtlasStats();
      if (engine.status === 'timeout') {
        dom.stampTitle.textContent = 'TIME EXPIRED';
        dom.stampSubtitle.textContent = `${foundCount}/7 Twin Seals Locked · Try Again`;
        dom.overlayStars.textContent = '☆☆☆';
        dom.completeOverlay.classList.remove('perfect-mode');
        dom.completeOverlay.classList.add('timeout-mode');
      } else {
        dom.stampTitle.textContent = isPerfect ? 'PERFECTLY RESTORED' : 'PLATE RESTORED';
        dom.stampSubtitle.textContent = `World ${world.roman}: ${world.name} · ${scene.name}`;
        dom.overlayStars.textContent = '★'.repeat(engine.starsEarned) + '☆'.repeat(3 - engine.starsEarned);
        dom.completeOverlay.classList.add('perfect-mode');
        dom.completeOverlay.classList.remove('timeout-mode');
      }
      dom.ovTime.textContent = formatTime(engine.timeLeft);
      dom.ovScore.textContent = engine.score.toLocaleString('en-US');
      dom.ovAccuracy.textContent = `${engine.getAccuracyPercent()}%`;
      dom.ovCombo.textContent = `x${Math.max(1, engine.bestCombo)}`;
      dom.ovAtlas.textContent = `${stats.totalFound}/${stats.totalDiffs}`;
    }

    requestDraw();
  }

  engine.subscribe(syncUI);
  bindAtlasInput(engine, audio, dom, requestDraw);

  const shot = getRequestedShot();
  if (shot) {
    applyShotState(engine, shot);
  } else {
    syncUI();
  }

  // Responsive resize observer for crisp high-DPI twin canvases
  window.addEventListener('resize', () => {
    sizeCanvasToDisplay(dom.canvasOrig);
    sizeCanvasToDisplay(dom.canvasAfter);
    requestDraw();
  });

  let lastFrame = performance.now();
  function frame(now) {
    const dt = Math.min(0.1, (now - lastFrame) / 1000);
    lastFrame = now;

    if (engine.view === 'play') {
      engine.tick(dt);
      const resizedA = sizeCanvasToDisplay(dom.canvasOrig);
      const resizedB = sizeCanvasToDisplay(dom.canvasAfter);
      const hasAnim = Boolean(
        engine.hintDiffId ||
        engine.wrongMarks.length > 0 ||
        [...engine.foundTimestamps.values()].some((ts) => now - ts < 450)
      );
      if (needsCanvasDraw || resizedA || resizedB || hasAnim) {
        renderSceneCanvas(dom.canvasOrig, engine.blueprint, 'orig', engine, now);
        renderSceneCanvas(dom.canvasAfter, engine.blueprint, 'after', engine, now);
        needsCanvasDraw = false;
      }
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
