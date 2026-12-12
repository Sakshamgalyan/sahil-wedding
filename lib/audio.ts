import { weddingConfig } from "@/config/wedding";

/**
 * Rich Cultural Indian Wedding Audio Engine (Raag Bhupali — D Pentatonic).
 *
 * Layers three traditional acoustic elements through a warm courtyard delay/reverb bus
 * and gentle mastering compressor so full volume (1.0) stays lush, warm, and soothing:
 *   1. Cyclic 4-string Tanpura plucking (Pa3 - Sa4 - Sa4 - Sa3) with jawari resonance
 *   2. Expressive Bansuri (bamboo flute) alaap phrases with natural breath vibrato
 *   3. Delicate Santoor / Sitar plucked ornaments with subtle meend
 *
 * If `weddingConfig.music.customAudioPath` is provided, plays that track instead.
 */
class WeddingAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbSend: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private delayNodes: DelayNode[] = [];
  private activeTimers: number[] = [];
  private activeNodes: AudioNode[] = [];
  private htmlAudio: HTMLAudioElement | null = null;
  private isRunning = false;
  private startPromise: Promise<boolean> | null = null;
  private volume = 1.0;

  private ensureAudioGraph(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Soft mastering compressor for warm, balanced full-volume output
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.02;
      compressor.release.value = 0.25;
      compressor.connect(ctx.destination);
      this.compressor = compressor;

      // Master gain
      const masterGain = ctx.createGain();
      masterGain.gain.value = 0;
      masterGain.connect(compressor);
      this.masterGain = masterGain;

      // Warm courtyard reverb / echo bus (dual damped delays)
      const reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.42;

      const delayA = ctx.createDelay(1.5);
      delayA.delayTime.value = 0.37;
      const delayB = ctx.createDelay(1.5);
      delayB.delayTime.value = 0.59;

      const dampA = ctx.createBiquadFilter();
      dampA.type = "lowpass";
      dampA.frequency.value = 1050;

      const dampB = ctx.createBiquadFilter();
      dampB.type = "lowpass";
      dampB.frequency.value = 880;

      const fbA = ctx.createGain();
      fbA.gain.value = 0.34;
      const fbB = ctx.createGain();
      fbB.gain.value = 0.32;

      const wetOut = ctx.createGain();
      wetOut.gain.value = 0.55;

      reverbSend.connect(delayA);
      reverbSend.connect(delayB);

      delayA.connect(dampA);
      dampA.connect(wetOut);
      dampA.connect(fbA);
      fbA.connect(delayB);

      delayB.connect(dampB);
      dampB.connect(wetOut);
      dampB.connect(fbB);
      fbB.connect(delayA);

      wetOut.connect(masterGain);

      this.reverbSend = reverbSend;
      this.delayNodes = [delayA, delayB];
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
        this.volume * 0.72,
        this.ctx.currentTime,
        0.2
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
   * Warm auspicious temple-bell & santoor sweep when breaking the wax seal.
   */
  public playSealChime() {
    const ctx = this.ensureAudioGraph();
    if (!ctx || !this.masterGain || !this.reverbSend) return;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    // Raag Bhupali ascending blessing (Sa - Ga - Pa - Dha - Sa')
    const notes = [293.66, 369.99, 440.0, 493.88, 587.33];
    notes.forEach((freq, idx) => {
      this.triggerSantoorPluck(ctx, freq, idx * 0.11, 0.22, 2.4);
    });
  }

  /**
   * Simulates one gentle pluck of a Tanpura string with jawari harmonic bloom.
   */
  private triggerTanpuraString(ctx: AudioContext, freq: number, delaySec = 0) {
    if (!this.masterGain || !this.reverbSend) return;
    const t = ctx.currentTime + delaySec;

    const fund = ctx.createOscillator();
    const harm2 = ctx.createOscillator();
    const harm3 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    fund.type = "triangle";
    fund.frequency.setValueAtTime(freq, t);

    harm2.type = "sine";
    harm2.frequency.setValueAtTime(freq * 2, t);

    // Subtle fifth/jawari overtone shimmer
    harm3.type = "sine";
    harm3.frequency.setValueAtTime(freq * 3.003, t);

    const g1 = ctx.createGain();
    g1.gain.value = 0.65;
    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    const g3 = ctx.createGain();
    g3.gain.value = 0.1;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, t);
    filter.frequency.linearRampToValueAtTime(980, t + 0.55);
    filter.frequency.exponentialRampToValueAtTime(280, t + 3.4);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.14, t + 0.32);
    env.gain.exponentialRampToValueAtTime(0.0008, t + 3.8);

    fund.connect(g1);
    harm2.connect(g2);
    harm3.connect(g3);
    g1.connect(filter);
    g2.connect(filter);
    g3.connect(filter);
    filter.connect(env);

    env.connect(this.masterGain);
    env.connect(this.reverbSend);

    fund.start(t);
    harm2.start(t);
    harm3.start(t);
    fund.stop(t + 3.9);
    harm2.stop(t + 3.9);
    harm3.stop(t + 3.9);
  }

  /**
   * Soft Indian Bansuri (bamboo flute) voice with gentle breath swell & vibrato.
   */
  private triggerBansuriNote(
    ctx: AudioContext,
    freq: number,
    slideFromFreq?: number,
    durationSec = 2.6,
    gainLevel = 0.14
  ) {
    if (!this.masterGain || !this.reverbSend) return;
    const t = ctx.currentTime;

    const mainOsc = ctx.createOscillator();
    const breathOsc = ctx.createOscillator();
    const vibratoLfo = ctx.createOscillator();
    const vibratoDepth = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    mainOsc.type = "sine";
    if (slideFromFreq) {
      // Gentle Indian classical meend (glide) into the target swara
      mainOsc.frequency.setValueAtTime(slideFromFreq, t);
      mainOsc.frequency.exponentialRampToValueAtTime(freq, t + 0.26);
    } else {
      mainOsc.frequency.setValueAtTime(freq, t);
    }

    breathOsc.type = "triangle";
    breathOsc.frequency.setValueAtTime(freq * 2, t);
    const breathGain = ctx.createGain();
    breathGain.gain.value = 0.08;

    // Gentle flute vibrato entering smoothly after attack
    vibratoLfo.type = "sine";
    vibratoLfo.frequency.value = 4.6;
    vibratoDepth.gain.setValueAtTime(0, t);
    vibratoDepth.gain.linearRampToValueAtTime(freq * 0.009, t + 0.55);
    vibratoLfo.connect(vibratoDepth);
    vibratoDepth.connect(mainOsc.frequency);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1450, t);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainLevel, t + 0.34);
    env.gain.setValueAtTime(gainLevel * 0.88, t + durationSec * 0.55);
    env.gain.exponentialRampToValueAtTime(0.0005, t + durationSec);

    mainOsc.connect(filter);
    breathOsc.connect(breathGain);
    breathGain.connect(filter);
    filter.connect(env);

    env.connect(this.masterGain);
    env.connect(this.reverbSend);

    mainOsc.start(t);
    breathOsc.start(t);
    vibratoLfo.start(t);

    mainOsc.stop(t + durationSec + 0.1);
    breathOsc.stop(t + durationSec + 0.1);
    vibratoLfo.stop(t + durationSec + 0.1);
  }

  /**
   * Warm paired-string Santoor / Sitar pluck.
   */
  private triggerSantoorPluck(
    ctx: AudioContext,
    freq: number,
    delaySec = 0,
    gainLevel = 0.14,
    decaySec = 2.1
  ) {
    if (!this.masterGain || !this.reverbSend) return;
    const t = ctx.currentTime + delaySec;

    const strA = ctx.createOscillator();
    const strB = ctx.createOscillator();
    const strOct = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    strA.type = "triangle";
    strA.frequency.setValueAtTime(freq, t);

    // Slight sympathetic string detune for natural Santoor chorus
    strB.type = "triangle";
    strB.frequency.setValueAtTime(freq * 1.0022, t);

    strOct.type = "sine";
    strOct.frequency.setValueAtTime(freq * 2, t);
    const octGain = ctx.createGain();
    octGain.gain.value = 0.22;

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2100, t);
    filter.frequency.exponentialRampToValueAtTime(520, t + decaySec * 0.85);

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainLevel, t + 0.022);
    env.gain.exponentialRampToValueAtTime(0.0005, t + decaySec);

    strA.connect(filter);
    strB.connect(filter);
    strOct.connect(octGain);
    octGain.connect(filter);
    filter.connect(env);

    env.connect(this.masterGain);
    env.connect(this.reverbSend);

    strA.start(t);
    strB.start(t);
    strOct.start(t);
    strA.stop(t + decaySec + 0.08);
    strB.stop(t + decaySec + 0.08);
    strOct.stop(t + decaySec + 0.08);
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

    const ctx = this.ensureAudioGraph();
    if (!ctx || !this.masterGain) return false;

    if (ctx.state === "suspended") {
      try {
        if (fromUserGesture) {
          await ctx.resume();
        } else {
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
    this.isRunning = true;

    // Gentle underlying tanpura silk foundation (D2 & A2)
    const padFreqs = [73.42, 110.0, 146.83];
    padFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const padGain = ctx.createGain();
      const padFilter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.value = freq;
      padFilter.type = "lowpass";
      padFilter.frequency.value = 320;
      padGain.gain.value = idx === 0 ? 0.13 : 0.08;

      osc.connect(padFilter);
      padFilter.connect(padGain);
      padGain.connect(this.masterGain!);
      osc.start();
      this.activeNodes.push(osc);
    });

    this.masterGain.gain.setTargetAtTime(
      this.volume * 0.72,
      ctx.currentTime,
      0.8
    );

    // 1. Cyclic 4-string Tanpura pattern: Pa3 (220) -> Sa4 (293.66) -> Sa4 -> Sa3 (146.83)
    const runTanpuraCycle = () => {
      if (!this.ctx || !this.isRunning || this.ctx.state !== "running") return;
      this.triggerTanpuraString(this.ctx, 220.0, 0.0);
      this.triggerTanpuraString(this.ctx, 293.66, 1.05);
      this.triggerTanpuraString(this.ctx, 293.66, 2.05);
      this.triggerTanpuraString(this.ctx, 146.83, 3.15);
    };
    runTanpuraCycle();
    const tanpuraTimer = window.setInterval(runTanpuraCycle, 4600);
    this.activeTimers.push(tanpuraTimer);

    // 2. Melodic Raag Bhupali Bansuri Alaap phrases (D major pentatonic)
    // Swaras: Sa=293.66, Re=329.63, Ga=369.99, Pa=440.00, Dha=493.88, Sa'=587.33
    const bansuriPhrase: Array<{ f: number; from?: number; dur: number }> = [
      { f: 369.99, from: 329.63, dur: 2.7 }, // Ga (with meend from Re)
      { f: 440.0, from: 369.99, dur: 2.9 },  // Pa
      { f: 493.88, from: 440.0, dur: 2.5 },  // Dha
      { f: 587.33, from: 493.88, dur: 3.1 }, // Sa'
      { f: 493.88, from: 587.33, dur: 2.4 }, // Dha
      { f: 440.0, dur: 2.6 },                // Pa
      { f: 369.99, from: 440.0, dur: 2.5 },  // Ga
      { f: 293.66, from: 329.63, dur: 3.2 }, // Sa (peaceful resting tonic)
    ];
    let bansuriIdx = 0;

    const firstFluteTimer = window.setTimeout(() => {
      if (!this.ctx || !this.isRunning || this.ctx.state !== "running") return;
      const note = bansuriPhrase[0];
      this.triggerBansuriNote(this.ctx, note.f, note.from, note.dur, 0.15);
      bansuriIdx = 1;
    }, 600);
    this.activeTimers.push(firstFluteTimer);

    const bansuriTimer = window.setInterval(() => {
      if (!this.ctx || !this.isRunning || this.ctx.state !== "running") return;
      const note = bansuriPhrase[bansuriIdx % bansuriPhrase.length];
      this.triggerBansuriNote(this.ctx, note.f, note.from, note.dur, 0.15);
      bansuriIdx += 1;
    }, 3100);
    this.activeTimers.push(bansuriTimer);

    // 3. Delicate Santoor ornamental arpeggio answering the flute
    const santoorMotifs: number[][] = [
      [293.66, 369.99, 440.0],          // Sa Ga Pa
      [369.99, 440.0, 587.33],          // Ga Pa Sa'
      [493.88, 440.0, 369.99],          // Dha Pa Ga
      [329.63, 293.66, 220.0, 293.66],  // Re Sa Pa_low Sa
    ];
    let motifIdx = 0;

    const santoorTimer = window.setInterval(() => {
      if (!this.ctx || !this.isRunning || this.ctx.state !== "running") return;
      const motif = santoorMotifs[motifIdx % santoorMotifs.length];
      motif.forEach((freq, i) => {
        this.triggerSantoorPluck(this.ctx!, freq, i * 0.28, 0.12, 2.2);
      });
      motifIdx += 1;
    }, 4800);
    this.activeTimers.push(santoorTimer);

    return true;
  }

  private stopSynthesizedNodes() {
    this.activeTimers.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
    this.activeTimers = [];

    this.activeNodes.forEach((node) => {
      try {
        if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped nodes
      }
    });
    this.activeNodes = [];
  }

  public stop() {
    this.isRunning = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
    }
    window.setTimeout(() => {
      if (!this.isRunning) {
        this.stopSynthesizedNodes();
      }
    }, 320);
  }
}

export const weddingAudio = new WeddingAudioEngine();
