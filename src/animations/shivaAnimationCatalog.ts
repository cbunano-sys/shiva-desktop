import type { SpriteClip } from './spriteAnimator';

/** Semantic states reported by Shiva's personality/backend layer. */
export type ShivaMood = 'calm' | 'curious' | 'happy' | 'sleepy' | 'listening' | 'thinking';

/**
 * Animation identifiers are stable contracts. Asset paths are intentionally not embedded
 * until the approved transparent sprite exports are added to the repository.
 */
export const SHIVA_MOOD_CLIPS: Readonly<Record<ShivaMood, string>> = {
  calm: 'idle',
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
