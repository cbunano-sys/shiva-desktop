import { describe, expect, it } from 'vitest';
import { SpriteAnimator, type SpriteClip } from '../src/animations/spriteAnimator';

const tailLoop: SpriteClip = {
  id: 'tail-loop',
  frameCount: 36,
  durationMs: 3000,
  loop: true,
};

describe('Shiva sprite animator', () => {
  it('starts at the first frame and advances on the clip timeline', () => {
    const animator = new SpriteAnimator(tailLoop, 1000);
    expect(animator.frameAt(1000)).toBe(0);
    expect(animator.frameAt(1083)).toBe(0);
    expect(animator.frameAt(1084)).toBe(1);
    expect(animator.frameAt(2000)).toBe(12);
  });

  it('loops without a discontinuous frame index at the cycle boundary', () => {
    const animator = new SpriteAnimator(tailLoop, 0);
    expect(animator.frameAt(2999)).toBe(35);
    expect(animator.frameAt(3000)).toBe(0);
    expect(animator.frameAt(6000)).toBe(0);
  });

  it('clamps time before the clip start to the first frame', () => {
    const animator = new SpriteAnimator(tailLoop, 500);
    expect(animator.frameAt(0)).toBe(0);
  });

  it('holds the final frame for a non-looping clip', () => {
    const animator = new SpriteAnimator({ ...tailLoop, loop: false }, 0);
    expect(animator.frameAt(2999)).toBe(35);
    expect(animator.frameAt(3000)).toBe(35);
    expect(animator.isFinished(2999)).toBe(false);
    expect(animator.isFinished(3000)).toBe(true);
  });

  it('can switch clips and restart their timeline', () => {
    const animator = new SpriteAnimator(tailLoop, 0);
    animator.setClip({ id: 'curious', frameCount: 18, durationMs: 3600, loop: true }, 5000);
    expect(animator.frameAt(5000)).toBe(0);
    expect(animator.frameAt(5200)).toBe(1);
  });

  it('rejects invalid clips and cycles shorter than three seconds', () => {
    expect(() => new SpriteAnimator({ ...tailLoop, durationMs: 2999 }, 0)).toThrow(/3000/);
    expect(() => new SpriteAnimator({ ...tailLoop, frameCount: 0 }, 0)).toThrow(/positive integer/);
    expect(() => new SpriteAnimator({ ...tailLoop, id: ' ' }, 0)).toThrow(/id/);
  });
});
