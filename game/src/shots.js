// AFTERIMAGE ATLAS: Twin Restoration
// Deterministic screenshot state presets via ?shot=cover | perfect | archive | mobile.

import { WORLDS } from './worlds.js';
import { SCENE_TABLES } from './differences.js';

function buildSampleArchiveProgress() {
  // Deterministic 89 / 196 restored across 7 worlds (28+24+19+7+7+4+0 = 89)
  const countsByWorld = [
    [7, 7, 7, 7], // W1 Sunken Kingdom: 28/28 (4/4 perfected)
    [7, 7, 7, 3], // W2 Glass Gardens: 24/28
    [7, 7, 5, 0], // W3 Last Platform: 19/28
    [7, 0, 0, 0], // W4 Dust of Stars: 7/28
    [7, 0, 0, 0], // W5 Skyborne: 7/28
    [4, 0, 0, 0], // W6 Crystal Veins: 4/28
    [0, 0, 0, 0], // W7 Clockwork Eclipse: 0/28
  ];
  const scenes = {};
  WORLDS.forEach((world, wIdx) => {
    world.scenes.forEach((sc, sIdx) => {
      const count = countsByWorld[wIdx][sIdx];
      const diffs = SCENE_TABLES[sc.id].diffs;
      const found = diffs.slice(0, count).map((d) => d.id);
      const cleared = count === 7;
      const perfected = cleared && (wIdx === 0 || sIdx === 0);
      scenes[sc.id] = {
        found,
        stars: cleared ? (perfected ? 3 : 2) : 0,
        bestScore: cleared ? 3600 + sIdx * 250 : count * 350,
        perfected,
      };
    });
  });
  return { scenes };
}

export function getRequestedShot() {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('shot');
  return raw ? raw.trim().toLowerCase() : null;
}

export function applyShotState(engine, shotName) {
  if (!shotName) return null;

  document.body.classList.remove('shot-cover', 'shot-perfect', 'shot-archive', 'shot-mobile');

  if (shotName === 'cover') {
    document.body.classList.add('shot-cover');
    engine.loadScene(0, 0); // World 1 · Sunken Kingdom · Coral Archway Market
    engine.foundIds = new Set(['w1s1-d1', 'w1s1-d2', 'w1s1-d3']); // 3 found, 4 left (big color/missing unfound!)
    engine.foundTimestamps = new Map();
    engine.timeLeft = 64;
    engine.score = 1350;
    engine.combo = 3;
    engine.bestCombo = 3;
    engine.mistakes = 0;
    engine.hintsLeft = 3;
    engine.hintsUsed = 0;
    engine.ringScale = 1.18;
    engine.status = 'playing';
    engine.view = 'play';
    engine.timerPaused = true;
    engine.lastEvent = '3 Twin Seals Locked · 4 Hidden Changes Remain';
    engine.emit();
    return 'cover';
  }

  if (shotName === 'perfect') {
    document.body.classList.add('shot-perfect');
    engine.progressOverride = buildSampleArchiveProgress();
    engine.loadScene(2, 0); // World 3 · Last Platform · Sunset Express Bay (warm sunset palette!)
    const allDiffs = engine.blueprint.diffs;
    engine.foundIds = new Set(allDiffs.map((d) => d.id));
    engine.foundTimestamps = new Map();
    engine.timeLeft = 47;
    engine.score = 4250;
    engine.combo = 7;
    engine.bestCombo = 7;
    engine.mistakes = 0;
    engine.hintsLeft = 3;
    engine.hintsUsed = 0;
    engine.starsEarned = 3;
    engine.ringScale = 0.76;
    engine.status = 'complete';
    engine.view = 'play';
    engine.timerPaused = true;
    engine.lastEvent = 'PERFECTLY RESTORED · Flawless 7/7 Twin Seal';
    engine.emit();
    return 'perfect';
  }

  if (shotName === 'archive') {
    document.body.classList.add('shot-archive');
    engine.progressOverride = buildSampleArchiveProgress();
    engine.loadScene(0, 0);
    engine.timerPaused = true;
    engine.view = 'archive';
    engine.emit();
    return 'archive';
  }

  if (shotName === 'mobile') {
    document.body.classList.add('shot-mobile');
    engine.loadScene(4, 0); // World 5 · Skyborne · Balloon Harbor Spire (bright cerulean sky + balloons!)
    engine.foundIds = new Set(['w5s1-d2', 'w5s1-d4', 'w5s1-d6', 'w5s1-d7']); // 4 found, 3 left!
    engine.foundTimestamps = new Map();
    engine.hintDiffId = 'w5s1-d3'; // Active hint beacon on missing Brass Skyship
    engine.timeLeft = 58;
    engine.score = 2100;
    engine.combo = 4;
    engine.bestCombo = 4;
    engine.mistakes = 0;
    engine.hintsLeft = 2;
    engine.hintsUsed = 1;
    engine.ringScale = 1.05;
    engine.status = 'playing';
    engine.view = 'play';
    engine.timerPaused = true;
    engine.lastEvent = 'Hint active: inspect Brass Skyship';
    engine.emit();
    return 'mobile';
  }

  return null;
}
