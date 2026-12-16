// AFTERIMAGE ATLAS: Twin Restoration
// Procedural WebAudio synthesizer (zero external audio files).

export class AtlasAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  _ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _tone(freq, startOffset, duration, type = 'sine', gainPeak = 0.14, freqEnd = null) {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playFind(combo = 1) {
    const base = 523.25 * Math.pow(1.06, Math.min(combo - 1, 7));
    this._tone(base, 0, 0.20, 'triangle', 0.15);
    this._tone(base * 1.5, 0.06, 0.26, 'sine', 0.13);
  }

  playMiss() {
    this._tone(185, 0, 0.18, 'sawtooth', 0.09, 110);
    this._tone(130, 0.06, 0.16, 'triangle', 0.08, 85);
  }

  playHint() {
    this._tone(659.25, 0, 0.14, 'sine', 0.11);
    this._tone(880, 0.07, 0.16, 'sine', 0.11);
    this._tone(1046.5, 0.14, 0.22, 'triangle', 0.12);
  }

  playComplete(isPerfect) {
    const notes = isPerfect ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [440, 554.37, 659.25, 880];
    notes.forEach((n, i) => this._tone(n, i * 0.075, 0.34, 'triangle', 0.13));
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }
}
