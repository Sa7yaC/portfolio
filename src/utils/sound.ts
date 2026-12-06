// Tactile audio manager powered by the custom click sound effect (/sounds/click.wav)
const CLICK_SOUND_URL = '/sounds/click.wav';

class SoundFX {
  private ctx: AudioContext | null = null;
  private rawBuffer: ArrayBuffer | null = null;
  private audioBuffer: AudioBuffer | null = null;
  private decodingPromise: Promise<AudioBuffer | null> | null = null;
  private preloadStarted: boolean = false;
  private fallbackAudio: HTMLAudioElement | null = null;
  private enabled: boolean = true;
  private lastPlayedAt: number = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      this.preload();
    }
  }

  private preload() {
    if (this.preloadStarted || typeof window === 'undefined') return;
    this.preloadStarted = true;

    try {
      this.fallbackAudio = new Audio(CLICK_SOUND_URL);
      this.fallbackAudio.preload = 'auto';
      this.fallbackAudio.volume = 0.7;
    } catch {
      // Ignore fallback preload failure
    }

    fetch(CLICK_SOUND_URL)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) {
          this.rawBuffer = buf;
          if (this.ctx) {
            this.decodeBuffer();
          }
        }
      })
      .catch(() => {
        // Ignore fetch errors
      });
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private decodeBuffer(): Promise<AudioBuffer | null> {
    if (this.audioBuffer) return Promise.resolve(this.audioBuffer);
    if (!this.ctx || !this.rawBuffer) return Promise.resolve(null);
    if (this.decodingPromise) return this.decodingPromise;

    // Copy buffer because decodeAudioData detaches the passed ArrayBuffer
    const copy = this.rawBuffer.slice(0);
    this.decodingPromise = this.ctx
      .decodeAudioData(copy)
      .then((decoded) => {
        this.audioBuffer = decoded;
        return decoded;
      })
      .catch(() => null);

    return this.decodingPromise;
  }

  private playBuffer(buffer: AudioBuffer) {
    if (!this.ctx) return;
    const source = this.ctx.createBufferSource();
    const gain = this.ctx.createGain();
    gain.gain.value = 0.7;
    source.buffer = buffer;
    source.connect(gain);
    gain.connect(this.ctx.destination);
    source.start(0);
  }

  private playFallbackElement() {
    if (!this.fallbackAudio) return;
    try {
      const clone = this.fallbackAudio.cloneNode(true) as HTMLAudioElement;
      clone.volume = 0.7;
      clone.play().catch(() => {});
    } catch {
      // Ignore playback failure
    }
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.lastPlayedAt = 0;
      this.playClick();
    }
    return this.enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public playClick() {
    if (!this.enabled) return;

    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (now - this.lastPlayedAt < 40) return;
    this.lastPlayedAt = now;

    this.preload();
    this.initCtx();

    try {
      if (this.ctx && this.audioBuffer) {
        this.playBuffer(this.audioBuffer);
        return;
      }

      // Play immediately via HTMLAudioElement on the very first click while Web Audio decodes
      this.playFallbackElement();
      if (this.ctx && this.rawBuffer) {
        this.decodeBuffer();
      }
    } catch {
      // Ignore audio failure
    }
  }

  public playTap(_freq?: number, _duration?: number) {
    this.playClick();
  }
}

export const sound = new SoundFX();
