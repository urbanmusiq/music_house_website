import { DemoTrack } from '../data/demoTracks';

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class AuditionAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private progressRafId: number | null = null;

  private currentTrack: DemoTrack | null = null;
  private isPlaying = false;
  private volume = 0.72;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private startTime = 0;
  private pausedOffset = 0;

  private onProgressCb?: (seconds: number) => void;
  private onEndedCb?: () => void;

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;

      // Dub tape echo bus
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.34;
      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.42;

      const echoFilter = this.ctx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.value = 1850;

      this.delayNode.connect(echoFilter);
      echoFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      echoFilter.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public setCallbacks(onProgress: (seconds: number) => void, onEnded: () => void) {
    this.onProgressCb = onProgress;
    this.onEndedCb = onEnded;
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public play(track: DemoTrack, fromSeconds = 0) {
    this.stopScheduler();
    this.ensureContext();
    if (!this.ctx || !this.delayNode) return;

    this.currentTrack = track;
    this.pausedOffset = Math.max(0, Math.min(track.durationSec, fromSeconds));

    // Calibrate dotted-eighth dub echo to track BPM
    const eighthSec = 60 / track.bpm / 2;
    this.delayNode.delayTime.setTargetAtTime(Math.min(0.75, eighthSec * 1.5), this.ctx.currentTime, 0.03);

    this.isPlaying = true;
    this.startTime = this.ctx.currentTime - this.pausedOffset;
    const sixteenth = 60 / track.bpm / 4;
    this.stepIndex = Math.floor(this.pausedOffset / sixteenth);
    this.nextNoteTime = this.ctx.currentTime + 0.03;

    this.schedulerId = window.setInterval(() => this.schedule(), 40);
    this.startProgressLoop();
  }

  public pause(): number {
    if (!this.isPlaying || !this.ctx) return this.pausedOffset;
    this.pausedOffset = Math.max(0, this.ctx.currentTime - this.startTime);
    this.isPlaying = false;
    this.stopScheduler();
    return this.pausedOffset;
  }

  public stop() {
    this.isPlaying = false;
    this.pausedOffset = 0;
    this.stopScheduler();
  }

  public destroy() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }

  private stopScheduler() {
    if (this.schedulerId !== null) {
      clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.progressRafId !== null) {
      cancelAnimationFrame(this.progressRafId);
      this.progressRafId = null;
    }
  }

  private startProgressLoop() {
    const tick = () => {
      if (!this.isPlaying || !this.ctx || !this.currentTrack) return;
      const elapsed = this.ctx.currentTime - this.startTime;
      if (elapsed >= this.currentTrack.durationSec) {
        this.stop();
        this.onProgressCb?.(0);
        this.onEndedCb?.();
        return;
      }
      this.onProgressCb?.(elapsed);
      this.progressRafId = requestAnimationFrame(tick);
    };
    this.progressRafId = requestAnimationFrame(tick);
  }

  private schedule() {
    if (!this.isPlaying || !this.ctx || !this.currentTrack) return;
    const lookahead = 0.14;
    const sixteenth = 60 / this.currentTrack.bpm / 4;

    while (this.nextNoteTime < this.ctx.currentTime + lookahead) {
      this.triggerStep(this.currentTrack, this.stepIndex % 16, this.nextNoteTime, sixteenth);
      this.nextNoteTime += sixteenth;
      this.stepIndex += 1;
    }
  }

  private triggerStep(track: DemoTrack, step: number, time: number, sixteenth: number) {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;

    // 1. Sub Bassline (warm sound-system sine + subtle triangle harmonic)
    const bassNote = track.bassPattern[step];
    if (bassNote > 0) {
      const osc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = track.style.includes('Steppers') ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(midiToFreq(bassNote), time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, time);

      const dur = sixteenth * 2.4;
      subGain.gain.setValueAtTime(0.001, time);
      subGain.gain.exponentialRampToValueAtTime(0.42, time + 0.018);
      subGain.gain.exponentialRampToValueAtTime(0.001, time + dur);

      osc.connect(filter);
      filter.connect(subGain);
      subGain.connect(this.masterGain);

      osc.start(time);
      osc.stop(time + dur + 0.02);
    }

    // 2. Kick drum (steppers 4-on-floor or one-drop)
    const kickSteps = track.kickSteps;
    if (kickSteps.includes(step)) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);
      gain.gain.setValueAtTime(0.36, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.16);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.18);
    }

    // 3. Reggae / Dub Off-beat Skank Chord (routed to dub delay)
    if (track.skankSteps.includes(step)) {
      const chordGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1150, time);
      filter.Q.value = 1.4;

      chordGain.gain.setValueAtTime(0.001, time);
      chordGain.gain.exponentialRampToValueAtTime(0.11, time + 0.01);
      chordGain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);

      filter.connect(chordGain);
      chordGain.connect(this.masterGain);
      chordGain.connect(this.delayNode);

      track.chordNotes.forEach((midi) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(midiToFreq(midi), time);
        osc.connect(filter);
        osc.start(time);
        osc.stop(time + 0.13);
      });
    }

    // 4. Crisp analog hi-hat tick
    if (step % 2 === 0) {
      const hatGain = this.ctx.createGain();
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 6500;

      const osc = this.ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(step % 4 === 2 ? 920 : 680, time);

      hatGain.gain.setValueAtTime(step % 4 === 2 ? 0.032 : 0.016, time);
      hatGain.gain.exponentialRampToValueAtTime(0.0005, time + 0.045);

      osc.connect(hp);
      hp.connect(hatGain);
      hatGain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + 0.05);
    }
  }
}
