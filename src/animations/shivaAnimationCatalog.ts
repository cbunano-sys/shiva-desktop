import type { SpriteClip } from './spriteAnimator';
import { SHIVA_SPRITE_SHEETS, type ShivaSpriteMood } from './shivaSpriteSheets';

/** Semantic states reported by Shiva's personality/backend layer. */
export type ShivaMood = 'calm' | 'curious' | 'happy' | 'sleepy' | 'listening' | 'thinking';

/**
 * Animation identifiers are stable contracts. Asset paths are intentionally not embedded
 * until the approved transparent sprite exports are added to the repository.
 */
export const SHIVA_MOOD_CLIPS: Readonly<Record<ShivaMood, string>> = {
  calm: 'calm',
  curious: 'curious',
  happy: 'happy',
  sleepy: 'sleepy',
  listening: 'listening',
  thinking: 'thinking',
};

export interface ShivaAnimationSet {
  readonly clips: Readonly<Record<string, SpriteClip>>;
  readonly fallbackClipId: string;
}

/** Resolve a mood to a loaded clip, safely falling back to the idle clip. */
export function resolveShivaClipId(mood: ShivaMood, set: ShivaAnimationSet): string {
  const requested = SHIVA_MOOD_CLIPS[mood];
  if (set.clips[requested]) return requested;
  if (set.clips[set.fallbackClipId]) return set.fallbackClipId;
  throw new Error(`Shiva animation set is missing fallback clip: ${set.fallbackClipId}`);
}

/** Build timeline metadata directly from the six checked-in SpriteLab exports. */
export function createShivaSpriteClipCatalog(durationMs = 3000): Readonly<Record<ShivaSpriteMood, SpriteClip>> {
  if (!Number.isFinite(durationMs) || durationMs < 3000) {
    throw new Error('Shiva sprite animations must last at least 3000 ms');
  }
  return Object.fromEntries(
    Object.entries(SHIVA_SPRITE_SHEETS).map(([mood, sheet]) => [
      mood,
      { id: mood, frameCount: sheet.frameCount, durationMs, loop: true },
    ]),
  ) as Readonly<Record<ShivaSpriteMood, SpriteClip>>;
}
