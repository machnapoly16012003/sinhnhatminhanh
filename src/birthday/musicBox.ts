// Gentle Web Audio API music-box synthesizer & retro SFX (zero external audio files)

class SoundBox {
  private ctx: AudioContext | null = null;
  private loopTimer: number | null = null;
  public playing = false;

  private ensureCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, startAt: number, gainPeak = 0.08, type: OscillatorType = 'triangle') {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);

    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(gainPeak, startAt + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + duration + 0.03);
  }

  public click() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(660, 0.07, now, 0.045, 'square');
    this.playTone(880, 0.08, now + 0.04, 0.035, 'triangle');
  }

  public error() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(260, 0.14, now, 0.055, 'sawtooth');
    this.playTone(200, 0.18, now + 0.1, 0.05, 'sawtooth');
  }

  public bloom() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const arp = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    arp.forEach((f, i) => {
      this.playTone(f, 0.45, now + i * 0.075, 0.055, 'triangle');
    });
  }

  public celebrate() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    const times = [0, 0.09, 0.18, 0.27, 0.4, 0.49, 0.59];
    notes.forEach((f, i) => {
      this.playTone(f, 0.38, now + times[i], 0.05, 'triangle');
    });
  }

  public christmasChime() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Sparkling celesta chime evoking snowy Christmas bells
    const arp: Array<[number, number, number]> = [
      [659.25, 0, 0.5],
      [783.99, 0.07, 0.55],
      [1046.5, 0.14, 0.65],
      [1318.5, 0.22, 0.72],
      [1567.98, 0.31, 0.85],
      [2093.0, 0.42, 0.95],
    ];
    arp.forEach(([f, offset, dur]) => {
      this.playTone(f, dur, now + offset, 0.045, 'sine');
      this.playTone(f * 2, dur * 0.45, now + offset, 0.015, 'triangle');
    });
  }

  public voiceChime() {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Warm dreamy studio swell for opening "Voice của Đạt"
    const arp: Array<[number, number, number]> = [
      [440.0, 0, 0.55],
      [554.37, 0.08, 0.6],
      [659.25, 0.16, 0.68],
      [880.0, 0.25, 0.78],
      [1108.73, 0.35, 0.88],
      [1318.5, 0.46, 0.98],
    ];
    arp.forEach(([f, offset, dur]) => {
      this.playTone(f, dur, now + offset, 0.048, 'sine');
      this.playTone(f * 1.5, dur * 0.35, now + offset, 0.012, 'triangle');
    });
  }

  public toggleMusic(): boolean {
    if (this.playing) {
      this.stopMusic();
      return false;
    }
    this.startMusic();
    return true;
  }

  public startMusic() {
    if (this.playing) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    this.playing = true;

    // Gentle Happy Birthday music box in C major
    const melody: Array<[number, number]> = [
      [392.0, 0.32], [392.0, 0.18], [440.0, 0.48], [392.0, 0.48], [523.25, 0.48], [493.88, 0.92],
      [392.0, 0.32], [392.0, 0.18], [440.0, 0.48], [392.0, 0.48], [587.33, 0.48], [523.25, 0.92],
      [392.0, 0.32], [392.0, 0.18], [783.99, 0.48], [659.25, 0.48], [523.25, 0.48], [493.88, 0.48], [440.0, 0.8],
      [698.46, 0.32], [698.46, 0.18], [659.25, 0.48], [523.25, 0.48], [587.33, 0.48], [523.25, 1.05],
    ];

    const schedulePass = () => {
      if (!this.playing || !this.ctx) return;
      let t = this.ctx.currentTime + 0.08;
      let total = 0;
      melody.forEach(([freq, dur]) => {
        this.playTone(freq, dur * 1.15, t, 0.045, 'triangle');
        this.playTone(freq * 2, dur * 0.5, t, 0.014, 'sine');
        t += dur;
        total += dur;
      });
      this.loopTimer = window.setTimeout(schedulePass, (total + 0.7) * 1000);
    };

    schedulePass();
  }

  public stopMusic() {
    this.playing = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }
}

export const soundBox = new SoundBox();
