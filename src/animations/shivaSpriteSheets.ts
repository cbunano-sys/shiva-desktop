import type { SpriteSheetDefinition } from './spriteSheet';

/**
 * Verified SpriteLab exports from assets/. Each export is a single horizontal
 * strip. Frame counts were counted from the actual uploaded PNG previews.
 */
export const SHIVA_SPRITE_SHEETS = {
  calm: {
    id: 'calm',
    src: new URL('../../assets/shiva_calm_base.png.png', import.meta.url).href,
    columns: 16,
    rows: 1,
    frameCount: 16,
    frameWidth: 232,
    frameHeight: 252,
    displayHeight: 144,
  },
  curious: {
    id: 'curious',
    src: new URL('../../assets/shiva_curious_base.png.png', import.meta.url).href,
    columns: 16,
    rows: 1,
    frameCount: 16,
    frameWidth: 292,
    frameHeight: 320,
    displayHeight: 144,
  },
  happy: {
    id: 'happy',
    src: new URL('../../assets/shiva_happy_base.png', import.meta.url).href,
    columns: 12,
    rows: 1,
    frameCount: 12,
    frameWidth: 308,
    frameHeight: 384,
    displayHeight: 144,
  },
  sleepy: {
    id: 'sleepy',
    src: new URL('../../assets/shiva_sleepy_base.png', import.meta.url).href,
    columns: 12,
    rows: 1,
    frameCount: 12,
    frameWidth: 244,
    frameHeight: 264,
    displayHeight: 144,
  },
  listening: {
    id: 'listening',
    src: new URL('../../assets/shiva_listening_base.png', import.meta.url).href,
    columns: 16,
    rows: 1,
    frameCount: 16,
    frameWidth: 264,
    frameHeight: 284,
    displayHeight: 144,
  },
  thinking: {
    id: 'thinking',
    src: new URL('../../assets/shiva_thinking_base.png', import.meta.url).href,
    columns: 16,
    rows: 1,
    frameCount: 16,
    frameWidth: 208,
    frameHeight: 300,
    displayHeight: 144,
  },
} as const satisfies Readonly<Record<string, SpriteSheetDefinition>>;

export type ShivaSpriteMood = keyof typeof SHIVA_SPRITE_SHEETS;

export const SHIVA_SPRITE_MOOD_ORDER: readonly ShivaSpriteMood[] = [
  'calm',
  'curious',
  'happy',
  'sleepy',
  'listening',
  'thinking',
];
