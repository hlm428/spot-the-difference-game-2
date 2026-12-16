// AFTERIMAGE ATLAS: Twin Restoration
// Core game state machine, hit-testing, scoring, timer, hints, stars, and localStorage persistence.

import { WORLDS, TOTAL_WORLDS, SCENES_PER_WORLD, DIFFS_PER_SCENE, TOTAL_DIFFS, TOTAL_SCENES } from './worlds.js';
import { getSceneBlueprint } from './differences.js';

const STORAGE_KEY = 'afterimage_atlas_progress_v1';
export const SCENE_DURATION_SEC = 90;
export const WRONG_PENALTY_SEC = 8;
export const MAX_HINTS = 3;

export class AtlasEngine {
  constructor(audio) {
    this.audio = audio;
    this.progress = this._loadProgress();
    this.progressOverride = null;

    this.worldIdx = 0;
    this.sceneIdx = 0;
    this.blueprint = null;

    this.foundIds = new Set();
    this.foundTimestamps = new Map();
    this.wrongMarks = [];
    this.hintDiffId = null;

    this.timeLeft = SCENE_DURATION_SEC;
    this.timerPaused = false;
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.mistakes = 0;
    this.hintsLeft = MAX_HINTS;
    this.hintsUsed = 0;
    this.starsEarned = 0;
    this.status = 'playing'; // 'playing' | 'complete' | 'timeout'
    this.view = 'play'; // 'play' | 'archive'
    this.ringScale = 1.0;
    this.lastEvent = 'Find all 7 twin differences — click either picture';
    this.listeners = new Set();

    this.loadScene(0, 0);
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) fn(this);
  }

  _loadProgress() {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.scenes) return parsed;
      }
    } catch {
      // Ignore unavailable storage
    }
    return { scenes: {} };
  }

  _saveProgress() {
    if (this.progressOverride) return;
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
      }
    } catch {
      // Ignore storage quota/privacy blocks
    }
  }

  getActiveProgress() {
    return this.progressOverride || this.progress;
  }

  loadScene(worldIdx, sceneIdx) {
    this.worldIdx = ((worldIdx % TOTAL_WORLDS) + TOTAL_WORLDS) % TOTAL_WORLDS;
    this.sceneIdx = ((sceneIdx % SCENES_PER_WORLD) + SCENES_PER_WORLD) % SCENES_PER_WORLD;
    this.blueprint = getSceneBlueprint(this.worldIdx, this.sceneIdx);

    this.foundIds = new Set();
    this.foundTimestamps = new Map();
    this.wrongMarks = [];
    this.hintDiffId = null;
    this.timeLeft = SCENE_DURATION_SEC;
    this.timerPaused = false;
    this.score = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.mistakes = 0;
    this.hintsLeft = MAX_HINTS;
    this.hintsUsed = 0;
    this.starsEarned = 0;
    this.status = 'playing';
    this.view = 'play';
    this.ringScale = 1.0;
    this.lastEvent = `${this.blueprint.world.name} · ${this.blueprint.scene.name}`;
    this.emit();
  }

  restartScene() {
    this.progressOverride = null;
    this.loadScene(this.worldIdx, this.sceneIdx);
  }

  nextScene() {
    this.progressOverride = null;
    let nextS = this.sceneIdx + 1;
    let nextW = this.worldIdx;
    if (nextS >= SCENES_PER_WORLD) {
      nextS = 0;
      nextW = (nextW + 1) % TOTAL_WORLDS;
    }
    this.loadScene(nextW, nextS);
  }

  setView(view) {
    this.view = view;
    this.emit();
  }

  toggleArchive() {
    this.view = this.view === 'archive' ? 'play' : 'archive';
    this.emit();
  }

  getRemainingCount() {
    return Math.max(0, DIFFS_PER_SCENE - this.foundIds.size);
  }

  tick(dtSec) {
    if (this.view !== 'play' || this.status !== 'playing' || this.timerPaused) return false;
    const prevSec = Math.ceil(this.timeLeft);
    this.timeLeft = Math.max(0, this.timeLeft - dtSec);
    if (this.timeLeft <= 0) {
      this.status = 'timeout';
      this.lastEvent = 'Time expired — retry to restore the twin plate';
      this.audio?.playMiss();
      this.emit();
      return true;
    }
    if (Math.ceil(this.timeLeft) !== prevSec) {
      this.emit();
      return true;
    }
    return false;
  }

  _diffHitDistance(diff, nx, ny) {
    let best = Math.hypot(nx - diff.x, ny - diff.y);
    if (diff.type === 'position') {
      const ox = diff.x + (diff.orig?.dx || 0);
      const oy = diff.y + (diff.orig?.dy || 0);
      const ax = diff.x + (diff.after?.dx || 0);
      const ay = diff.y + (diff.after?.dy || 0);
      best = Math.min(best, Math.hypot(nx - ox, ny - oy), Math.hypot(nx - ax, ny - ay));
    }
    return best;
  }

  handleCanvasClick(nx, ny, side, nowMs = performance.now()) {
    if (this.view !== 'play' || this.status !== 'playing') return { hit: false };
    this.timerPaused = false;

    // 1. Check unfound differences first
    let matched = null;
    let bestDist = Infinity;
    for (const diff of this.blueprint.diffs) {
      if (this.foundIds.has(diff.id)) continue;
      const dist = this._diffHitDistance(diff, nx, ny);
      const hitRadius = Math.max(diff.r * 1.15, 0.082);
      if (dist <= hitRadius && dist < bestDist) {
        bestDist = dist;
        matched = diff;
      }
    }

    if (matched) {
      this.foundIds.add(matched.id);
      this.foundTimestamps.set(matched.id, nowMs);
      if (this.hintDiffId === matched.id) this.hintDiffId = null;

      this.combo += 1;
      if (this.combo > this.bestCombo) this.bestCombo = this.combo;
      const pts = 300 + (this.combo - 1) * 150;
      this.score += pts;
      this.lastEvent = `Sealed: ${matched.label} (+${pts})`;
      this._recordDiffFound(this.blueprint.scene.id, matched.id);

      if (this.foundIds.size >= DIFFS_PER_SCENE) {
        this._completeScene();
      } else {
        this.audio?.playFind(this.combo);
      }
      this.emit();
      return { hit: true, diff: matched, points: pts };
    }

    // 2. Ignore accidental clicks directly inside an already-sealed ring
    for (const diff of this.blueprint.diffs) {
      if (!this.foundIds.has(diff.id)) continue;
      if (this._diffHitDistance(diff, nx, ny) <= Math.max(diff.r * 1.05, 0.075)) {
        return { hit: false, alreadyFound: true };
      }
    }

    // 3. Wrong click penalty: red X, -8s, mistake +1, combo reset
    this.wrongMarks.push({ x: nx, y: ny, side, ts: nowMs });
    this.wrongMarks = this.wrongMarks.filter((m) => nowMs - m.ts < 1100);
    this.mistakes += 1;
    this.combo = 0;
    this.timeLeft = Math.max(0, this.timeLeft - WRONG_PENALTY_SEC);
    this.lastEvent = `Wrong spot! -${WRONG_PENALTY_SEC}s · Combo reset`;
    this.audio?.playMiss();

    if (this.timeLeft <= 0) {
      this.status = 'timeout';
      this.lastEvent = 'Time expired — retry to restore the twin plate';
    }
    this.emit();
    return { hit: false, miss: true };
  }

  useHint() {
    if (this.view !== 'play' || this.status !== 'playing') return null;
    if (this.hintsLeft <= 0) {
      this.lastEvent = 'No hints left for this plate';
      this.emit();
      return null;
    }
    const remaining = this.blueprint.diffs.filter((d) => !this.foundIds.has(d.id));
    if (!remaining.length) return null;

    const target = remaining.find((d) => d.id !== this.hintDiffId) || remaining[0];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;
    this.hintDiffId = target.id;
    this.lastEvent = `Hint active: inspect ${target.label}`;
    this.audio?.playHint();
    this.emit();
    return target;
  }

  _recordDiffFound(sceneId, diffId) {
    const prog = this.getActiveProgress();
    if (!prog.scenes[sceneId]) {
      prog.scenes[sceneId] = { found: [], stars: 0, bestScore: 0, perfected: false };
    }
    const rec = prog.scenes[sceneId];
    if (!rec.found.includes(diffId)) rec.found.push(diffId);
    this._saveProgress();
  }

  _completeScene() {
    this.status = 'complete';
    this.hintDiffId = null;
    const timeBonus = Math.round(this.timeLeft * 15);
    this.score += timeBonus;

    let stars = 1;
    if (this.mistakes === 0 && this.hintsUsed <= 1) stars = 3;
    else if (this.mistakes <= 2) stars = 2;
    this.starsEarned = stars;
    this.ringScale = 0.78;

    const isPerfect = this.mistakes === 0 && this.hintsUsed === 0;
    this.lastEvent = isPerfect
      ? `PERFECTLY RESTORED! +${timeBonus} time bonus`
      : `Plate Restored! +${timeBonus} time bonus`;

    const sceneId = this.blueprint.scene.id;
    const prog = this.getActiveProgress();
    if (!prog.scenes[sceneId]) {
      prog.scenes[sceneId] = { found: [], stars: 0, bestScore: 0, perfected: false };
    }
    const rec = prog.scenes[sceneId];
    for (const d of this.blueprint.diffs) {
      if (!rec.found.includes(d.id)) rec.found.push(d.id);
    }
    rec.stars = Math.max(rec.stars || 0, stars);
    rec.bestScore = Math.max(rec.bestScore || 0, this.score);
    rec.perfected = rec.perfected || isPerfect;
    this._saveProgress();
    this.audio?.playComplete(isPerfect);
  }

  getAccuracyPercent() {
    const attempts = this.foundIds.size + this.mistakes;
    if (attempts === 0) return 100;
    return Math.round((this.foundIds.size / attempts) * 100);
  }

  getAtlasStats() {
    const prog = this.getActiveProgress();
    let totalFound = 0;
    let scenesCleared = 0;
    let scenesPerfected = 0;
    let totalStars = 0;
    let worldsCleared = 0;
    const worldSummaries = [];

    for (const world of WORLDS) {
      let wFound = 0;
      let wCleared = 0;
      let wStars = 0;
      const sceneStates = world.scenes.map((sc) => {
        const rec = prog.scenes?.[sc.id];
        const count = rec ? Math.min(DIFFS_PER_SCENE, rec.found.length) : 0;
        const cleared = count >= DIFFS_PER_SCENE;
        const perfected = Boolean(rec?.perfected);
        const stars = rec?.stars || 0;
        wFound += count;
        if (cleared) wCleared += 1;
        if (perfected) scenesPerfected += 1;
        wStars += stars;
        return {
          id: sc.id,
          name: sc.name,
          found: count,
          cleared,
          perfected,
          stars,
        };
      });

      totalFound += wFound;
      scenesCleared += wCleared;
      totalStars += wStars;
      if (wCleared === SCENES_PER_WORLD) worldsCleared += 1;

      worldSummaries.push({
        world,
        found: wFound,
        total: SCENES_PER_WORLD * DIFFS_PER_SCENE,
        cleared: wCleared,
        stars: wStars,
        completed: wCleared === SCENES_PER_WORLD,
        sceneStates,
      });
    }

    const badges = [
      { id: 'first', label: 'First Seal', unlocked: totalFound >= 1 },
      { id: 'perfect', label: 'Flawless Eye', unlocked: scenesPerfected >= 1 },
      { id: 'realm', label: 'Realm Restorer', unlocked: worldsCleared >= 1 },
      { id: 'atlas', label: 'Halfway Atlas', unlocked: totalFound >= 98 },
      { id: 'seven', label: 'Seven Worlds', unlocked: worldSummaries.filter((w) => w.found > 0).length >= 6 },
      { id: 'master', label: '196/196 Master', unlocked: totalFound >= TOTAL_DIFFS },
    ];

    return {
      totalFound,
      totalDiffs: TOTAL_DIFFS,
      scenesCleared,
      totalScenes: TOTAL_SCENES,
      scenesPerfected,
      totalStars,
      maxStars: TOTAL_SCENES * 3,
      worldsCleared,
      worldSummaries,
      badges,
    };
  }
}
