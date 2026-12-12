import { weddingConfig } from "@/config/wedding";

/**
 * Browser-safe Wedding Audio Controller.
 * - Starts automatically at page load when permitted by browser autoplay policy,
 *   and unlocks immediately on the very first gesture/tap/click unless muted.
 * - Supports owner-provided MP3 (`weddingConfig.music.customAudioPath`) with
 *   a lush synthesized Raag Yaman tanpura & santoor chime soundscape fallback.
 */
class WeddingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private isRunning = false;
  private startPromise: Promise<boolean> | null = null;
  private volume = 0.35;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public setVolume(nextVolume: number) {
    this.volume = Math.max(0, Math.min(1, nextVolume));
    if (this.htmlAudio) {
      this.htmlAudio.volume = this.volume;
    }
    if (this.masterGain && this.ctx && this.isRunning) {
      this.masterGain.gain.setTargetAtTime(
        this.volume * 0.16,
        this.ctx.currentTime,
        0.15
      );
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public getIsPlaying(): boolean {
    return this.isRunning;
  }

  /**
   * Subtle crystalline chime played when the guest breaks the wax seal.
   */
  public playSealChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const notes = [554.37, 698.46, 830.61, 1108.73]; // C#5 - F5 - G#5 - C#6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.085);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
      gain.gain.exponentialRampToValueAtTime(
        0.055 * Math.max(0.25, this.volume),
        now + idx * 0.085 + 0.04
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 1.5);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.085);
      osc.stop(now + idx * 0.085 + 1.6);
    });
  }

  private playSantoorPhrase(ctx: AudioContext, baseFreq: number) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(baseFreq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(480, now + 2.2);

    const peak = Math.max(0.005, 0.038 * this.volume);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc.connect(filter);
    overtone.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 2.7);
    overtone.stop(now + 2.7);
  }

  public start(fromUserGesture = false): Promise<boolean> {
    if (this.isRunning) return Promise.resolve(true);
    if (this.startPromise) return this.startPromise;

    this.startPromise = this.performStart(fromUserGesture).finally(() => {
      this.startPromise = null;
    });
    return this.startPromise;
  }

  private async performStart(fromUserGesture: boolean): Promise<boolean> {
    const customSrc = weddingConfig.music.customAudioPath;
    if (customSrc && typeof Audio !== "undefined") {
      try {
        if (!this.htmlAudio) {
          this.htmlAudio = new Audio(customSrc);
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = this.volume;
        }
        await this.htmlAudio.play();
        this.isRunning = true;
        return true;
      } catch {
        if (!fromUserGesture) {
          return false;
        }
      }
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === "suspended") {
      try {
        if (fromUserGesture) {
          await ctx.resume();
        } else {
          // Do not hang on resume() when autoplay is blocked; fail fast cleanly
          await Promise.race([
            ctx.resume(),
            new Promise<void>((resolve) => window.setTimeout(resolve, 100)),
          ]);
        }
      } catch {
        return false;
      }
    }

    if (ctx.state !== "running") {
      return false;
    }

    this.stopSynthesizedNodes();

    // Warm C#-scale tanpura harmonic frequencies (Pa - Sa - Sa - Ga)
    const droneFreqs = [103.83, 138.59, 207.65, 277.18];
    droneFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.value = freq;

      filter.type = "lowpass";
      filter.frequency.value = 540;

      voiceGain.gain.value = idx === 1 ? 0.34 : 0.14;

      osc.connect(filter);
      filter.connect(voiceGain);
      voiceGain.connect(this.masterGain!);
      osc.start();
      this.oscillators.push(osc);
    });

    this.masterGain.gain.setTargetAtTime(
      this.volume * 0.16,
      ctx.currentTime,
      0.7
    );

    // Serene Raag Yaman-inspired santoor motif (Ni Re Ga Ma# Pa Dha Ni Sa)
    const phrase = [
      493.88, 622.25, 698.46, 783.99, 830.61, 698.46, 622.25, 554.37,
    ];
    let step = 0;

    // Immediate opening welcoming note
    this.playSantoorPhrase(ctx, phrase[0]);
    step = 1;

    this.chimeTimer = window.setInterval(() => {
      if (!this.ctx || !this.isRunning || this.ctx.state !== "running") return;
      this.playSantoorPhrase(this.ctx, phrase[step % phrase.length]);
      step += 1;
    }, 2400);

    this.isRunning = true;
    return true;
  }

  private stopSynthesizedNodes() {
    if (this.chimeTimer !== null) {
      clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    this.oscillators.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.oscillators = [];
  }

  public stop() {
    this.isRunning = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    }
    window.setTimeout(() => {
      if (!this.isRunning) {
        this.stopSynthesizedNodes();
      }
    }, 300);
  }
}

export const weddingAudio = new WeddingAudioEngine();
