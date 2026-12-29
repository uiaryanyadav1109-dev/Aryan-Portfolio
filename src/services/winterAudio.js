/**
 * Original Procedural Winter Ambient Music Engine (Single Shared AudioContext).
 * Zero external audio files, zero autoplay, smooth volume fades, and
 * automatic tab-visibility suspend/resume.
 */

export const WINTER_TRACKS = [
  {
    id: "snowfall-piano",
    title: "Snowfall Piano",
    subtitle: "Gentle felt piano & winter bells",
    notes: [261.63, 329.63, 392.0, 493.88, 523.25, 587.33, 659.25], // Cmaj9
    chords: [
      [130.81, 196.0, 246.94, 329.63],
      [110.0, 164.81, 220.0, 261.63],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 392.0],
    ],
    tempoMs: 2400,
    windLevel: 0.03,
  },
  {
    id: "arctic-dreams",
    title: "Arctic Dreams",
    subtitle: "Spacious atmospheric winter pads",
    notes: [220.0, 261.63, 329.63, 392.0, 440.0, 523.25], // Am7
    chords: [
      [110.0, 164.81, 220.0, 261.63],
      [87.31, 130.81, 174.61, 261.63],
      [130.81, 196.0, 246.94, 329.63],
      [98.0, 146.83, 196.0, 246.94],
    ],
    tempoMs: 3200,
    windLevel: 0.05,
  },
  {
    id: "winter-forest",
    title: "Winter Forest",
    subtitle: "Soft breeze & delicate wind chimes",
    notes: [293.66, 349.23, 440.0, 523.25, 587.33, 659.25], // Dm9
    chords: [
      [146.83, 220.0, 261.63, 349.23],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 261.63, 329.63],
      [110.0, 164.81, 220.0, 329.63],
    ],
    tempoMs: 2800,
    windLevel: 0.08,
  },
  {
    id: "northern-lights",
    title: "Northern Lights",
    subtitle: "Dreamy aurora synths & strings",
    notes: [349.23, 440.0, 523.25, 659.25, 783.99], // Fmaj9
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [130.81, 196.0, 246.94, 329.63],
      [110.0, 164.81, 220.0, 293.66],
      [146.83, 220.0, 261.63, 349.23],
    ],
    tempoMs: 3400,
    windLevel: 0.04,
  },
];

class WinterAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.windGain = null;
    this.windSource = null;
    this.stepTimer = null;
    this.chordTimer = null;
    this.isPlaying = false;
    this.pausedByVisibility = false;
    this.volume = 0.45;
    this.muted = false;
    this.trackIndex = 0;
    this.stepCount = 0;
    this.chordCount = 0;
    this.listeners = new Set();

    if (typeof window !== "undefined") {
      try {
        const savedVol = parseFloat(localStorage.getItem("winter_music_volume") || "0.45");
        if (!Number.isNaN(savedVol)) this.volume = Math.max(0, Math.min(1, savedVol));
        this.muted = localStorage.getItem("winter_music_muted") === "true";
        const savedTrack = parseInt(localStorage.getItem("winter_music_track") || "0", 10);
        if (!Number.isNaN(savedTrack) && savedTrack >= 0 && savedTrack < WINTER_TRACKS.length) {
          this.trackIndex = savedTrack;
        }
      } catch {
        /* noop */
      }

      document.addEventListener("visibilitychange", () => {
        if (document.hidden && this.isPlaying) {
          this.pausedByVisibility = true;
          this.pause(true);
        } else if (!document.hidden && this.pausedByVisibility) {
          this.pausedByVisibility = false;
          void this.play();
        }
      });
    }
  }

  subscribe(cb) {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  }

  notify() {
    this.listeners.forEach((cb) => cb(this.getState()));
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      volume: this.volume,
      muted: this.muted,
      trackIndex: this.trackIndex,
      track: WINTER_TRACKS[this.trackIndex],
    };
  }

  ensureContext() {
    if (this.ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Warm winter echo delay
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.42;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.32;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.value = 1800;

      this.delayNode.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(this.delayNode);
      delayFilter.connect(this.masterGain);

      // Soft ambient winter breeze buffer
      const bufferSize = this.ctx.sampleRate * 3;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 1.8;
      }

      this.windSource = this.ctx.createBufferSource();
      this.windSource.buffer = noiseBuffer;
      this.windSource.loop = true;

      const windFilter = this.ctx.createBiquadFilter();
      windFilter.type = "bandpass";
      windFilter.frequency.value = 420;
      windFilter.Q.value = 0.7;

      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0;

      this.windSource.connect(windFilter);
      windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      this.windSource.start();

      return true;
    } catch {
      return false;
    }
  }

  applyMasterVolume(fadeSec = 0.45) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = this.isPlaying && !this.muted ? Math.max(0.0001, this.volume * 0.65) : 0.0001;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + fadeSec);

    if (this.windGain) {
      const track = WINTER_TRACKS[this.trackIndex];
      const windTarget = this.isPlaying ? track.windLevel : 0;
      this.windGain.gain.cancelScheduledValues(now);
      this.windGain.gain.setValueAtTime(this.windGain.gain.value, now);
      this.windGain.gain.linearRampToValueAtTime(windTarget, now + fadeSec);
    }
  }

  triggerNote(freq, duration = 2.6, gainLevel = 0.09, type = "sine") {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainLevel, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.masterGain);
    if (this.delayNode) env.connect(this.delayNode);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  triggerChord(freqs, duration = 5.4) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    freqs.forEach((freq) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(750, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.028, now + 1.4);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.1);
    });
  }

  startLoops() {
    this.stopLoops();
    const track = WINTER_TRACKS[this.trackIndex];

    // Immediate gentle opening chord & note
    this.triggerChord(track.chords[0], 5.6);
    this.triggerNote(track.notes[0], 2.8, 0.08, "sine");

    this.stepTimer = setInterval(() => {
      if (!this.isPlaying) return;
      const t = WINTER_TRACKS[this.trackIndex];
      const idx = (this.stepCount * 2 + (this.stepCount % 3)) % t.notes.length;
      const freq = t.notes[idx];
      this.triggerNote(freq, 2.8, 0.075, "sine");
      // Occasional delicate bell overtone
      if (this.stepCount % 3 === 1) {
        setTimeout(() => {
          if (this.isPlaying) this.triggerNote(freq * 2, 1.9, 0.025, "sine");
        }, 420);
      }
      this.stepCount++;
    }, track.tempoMs);

    this.chordTimer = setInterval(() => {
      if (!this.isPlaying) return;
      const t = WINTER_TRACKS[this.trackIndex];
      this.chordCount = (this.chordCount + 1) % t.chords.length;
      this.triggerChord(t.chords[this.chordCount], 5.8);
    }, track.tempoMs * 2);
  }

  stopLoops() {
    if (this.stepTimer) clearInterval(this.stepTimer);
    if (this.chordTimer) clearInterval(this.chordTimer);
    this.stepTimer = null;
    this.chordTimer = null;
  }

  async play() {
    const ok = this.ensureContext();
    if (!ok) {
      return { ok: false, error: "Web Audio API is unavailable in this browser." };
    }
    try {
      if (this.ctx.state === "suspended") {
        await this.ctx.resume();
      }
      this.isPlaying = true;
      this.applyMasterVolume(0.6);
      this.startLoops();
      this.notify();
      return { ok: true };
    } catch {
      this.isPlaying = false;
      this.notify();
      return { ok: false, error: "Audio playback was blocked by browser policy." };
    }
  }

  pause(fromVisibility = false) {
    if (!fromVisibility) this.pausedByVisibility = false;
    this.isPlaying = false;
    this.stopLoops();
    this.applyMasterVolume(0.35);
    this.notify();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
      return Promise.resolve({ ok: true });
    }
    return this.play();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.volume > 0 && this.muted) this.muted = false;
    try {
      localStorage.setItem("winter_music_volume", String(this.volume));
      localStorage.setItem("winter_music_muted", String(this.muted));
    } catch {
      /* noop */
    }
    this.applyMasterVolume(0.15);
    this.notify();
  }

  toggleMute() {
    this.muted = !this.muted;
    try {
      localStorage.setItem("winter_music_muted", String(this.muted));
    } catch {
      /* noop */
    }
    this.applyMasterVolume(0.2);
    this.notify();
  }

  selectTrack(index) {
    if (index < 0 || index >= WINTER_TRACKS.length) return;
    this.trackIndex = index;
    try {
      localStorage.setItem("winter_music_track", String(index));
    } catch {
      /* noop */
    }
    if (this.isPlaying) {
      this.startLoops();
      this.applyMasterVolume(0.4);
    }
    this.notify();
  }
}

export const winterAudio = new WinterAudioEngine();
