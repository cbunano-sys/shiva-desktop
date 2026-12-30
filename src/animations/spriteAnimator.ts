/**
 * Lightweight sprite-sheet timeline for the Shiva desktop pet.
 *
 * This module deliberately has no rendering or timer dependency. The overlay can ask for
 * the current frame only when it is already drawing, keeping idle CPU usage low.
 */
export interface SpriteClip {
  readonly id: string;
  readonly frameCount: number;
  /** Full cycle duration. Shiva clips must be at least 3 seconds long. */
  readonly durationMs: number;
  readonly loop: boolean;
}

export class SpriteAnimator {
  private clip: SpriteClip;
  private startedAtMs: number;

  constructor(clip: SpriteClip, startedAtMs: number) {
    this.validate(clip);
    this.clip = clip;
    this.startedAtMs = startedAtMs;
  }

  setClip(clip: SpriteClip, nowMs: number, restart = true): void {
    this.validate(clip);
    this.clip = clip;
    if (restart) this.startedAtMs = nowMs;
  }

  /** Zero-based frame index at the supplied monotonic time. */
  frameAt(nowMs: number): number {
    const elapsed = Math.max(0, nowMs - this.startedAtMs);
    const frameDuration = this.clip.durationMs / this.clip.frameCount;
    if (!this.clip.loop && elapsed >= this.clip.durationMs) return this.clip.frameCount - 1;

    const cycleTime = this.clip.loop ? elapsed % this.clip.durationMs : elapsed;
    return Math.min(this.clip.frameCount - 1, Math.floor(cycleTime / frameDuration));
  }

  /** True after a non-looping clip has reached its final frame. */
  isFinished(nowMs: number): boolean {
    return !this.clip.loop && nowMs - this.startedAtMs >= this.clip.durationMs;
  }

  get currentClip(): SpriteClip {
    return this.clip;
  }

  private validate(clip: SpriteClip): void {
    if (!clip.id.trim()) throw new Error('Sprite clip id cannot be empty');
    if (!Number.isInteger(clip.frameCount) || clip.frameCount < 1) {
      throw new Error('Sprite clip frameCount must be a positive integer');
    }
    if (!Number.isFinite(clip.durationMs) || clip.durationMs < 3000) {
      throw new Error('Shiva sprite clips must last at least 3000 ms');
    }
  }
}
