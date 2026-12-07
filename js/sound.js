/**
 * Lightweight Web Audio API sound effects synthesizer.
 * Zero external audio assets required; works offline and on GitHub Pages.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('flagSpotMuted') === 'true';
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('flagSpotMuted', String(this.muted));
    return this.muted;
  }

  playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playFound(combo = 1) {
    const base = 523.25 * Math.pow(1.06, Math.min(combo - 1, 6)); // C5 rising with combo
    this.playTone(base, 0.14, 'triangle', 0.16, 0);
    this.playTone(base * 1.25, 0.22, 'sine', 0.14, 0.07);
  }

  playMiss() {
    this.playTone(195, 0.13, 'sawtooth', 0.09, 0);
    this.playTone(155, 0.18, 'sawtooth', 0.08, 0.09);
  }

  playHint() {
    this.playTone(659.25, 0.12, 'sine', 0.11, 0);
    this.playTone(880, 0.2, 'sine', 0.1, 0.08);
  }

  playClear() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.28, 'triangle', 0.14, i * 0.09);
    });
  }

  playGameOver() {
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((n, i) => {
      this.playTone(n, 0.26, 'sine', 0.12, i * 0.12);
    });
  }

  playAttack() {
    this.playTone(260, 0.08, 'triangle', 0.13, 0);
    this.playTone(140, 0.12, 'sawtooth', 0.09, 0.04);
  }

  playCrit() {
    this.playTone(587.33, 0.09, 'square', 0.1, 0);
    this.playTone(880, 0.16, 'triangle', 0.14, 0.05);
  }

  playSpecial() {
    const notes = [440, 554.37, 659.25, 880, 1108.73];
    notes.forEach((n, i) => {
      this.playTone(n, 0.18, 'triangle', 0.12, i * 0.05);
    });
  }
}

window.soundEngine = new SoundEngine();
