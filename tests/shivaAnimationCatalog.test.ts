import { describe, expect, it } from 'vitest';
import {
  createShivaSpriteClipCatalog,
  resolveShivaClipId,
  SHIVA_MOOD_CLIPS,
  type ShivaAnimationSet,
} from '../src/animations/shivaAnimationCatalog';
import type { SpriteClip } from '../src/animations/spriteAnimator';

const clip = (id: string): SpriteClip => ({ id, frameCount: 36, durationMs: 3000, loop: true });
const set: ShivaAnimationSet = {
  clips: { idle: clip('idle'), curious: clip('curious'), listening: clip('listening') },
  fallbackClipId: 'idle',
};

describe('Shiva animation catalog', () => {
  it('maps all supported moods to stable clip identifiers', () => {
    expect(Object.keys(SHIVA_MOOD_CLIPS)).toEqual([
      'calm', 'curious', 'happy', 'sleepy', 'listening', 'thinking',
    ]);
  });

  it('uses the real frame count for each exported emotion', () => {
    const clips = createShivaSpriteClipCatalog();
    expect(clips.calm.frameCount).toBe(16);
    expect(clips.curious.frameCount).toBe(16);
    expect(clips.happy.frameCount).toBe(14);
    expect(clips.sleepy.frameCount).toBe(12);
    expect(clips.listening.frameCount).toBe(16);
    expect(clips.thinking.frameCount).toBe(16);
  });

  it('uses a looping three-second cycle by default', () => {
    for (const mood of Object.values(createShivaSpriteClipCatalog())) {
      expect(mood.durationMs).toBe(3000);
      expect(mood.loop).toBe(true);
    }
  });

  it('rejects cycles shorter than three seconds', () => {
    expect(() => createShivaSpriteClipCatalog(2999)).toThrow(/3000/);
  });

  it('selects the requested clip when it is available', () => {
    expect(resolveShivaClipId('curious', set)).toBe('curious');
    expect(resolveShivaClipId('listening', set)).toBe('listening');
  });

  it('falls back to idle when a mood clip has not been installed yet', () => {
    expect(resolveShivaClipId('sleepy', set)).toBe('idle');
    expect(resolveShivaClipId('happy', set)).toBe('idle');
  });

  it('fails clearly if even the fallback clip is missing', () => {
    expect(() => resolveShivaClipId('happy', { clips: {}, fallbackClipId: 'idle' }))
      .toThrow('Shiva animation set is missing fallback clip: idle');
  });
});
