import { describe, expect, it } from 'vitest';
import { SHIVA_SPRITE_MOOD_ORDER, SHIVA_SPRITE_SHEETS } from '../src/animations/shivaSpriteSheets';
import { validateSpriteImageSize, validateSpriteSheet } from '../src/animations/spriteSheet';

const exportedDimensions: Record<(typeof SHIVA_SPRITE_MOOD_ORDER)[number], [number, number]> = {
  calm: [3712, 252],
  curious: [4672, 320],
  happy: [3696, 384],
  sleepy: [2928, 264],
  listening: [4224, 284],
  thinking: [3328, 300],
};

describe('Shiva exported sprite sheets', () => {
  it('registers all six emotions as valid horizontal strips', () => {
    expect(SHIVA_SPRITE_MOOD_ORDER).toHaveLength(6);
    for (const mood of SHIVA_SPRITE_MOOD_ORDER) {
      const sheet = SHIVA_SPRITE_SHEETS[mood];
      validateSpriteSheet(sheet);
      expect(sheet.rows).toBe(1);
      expect(sheet.columns).toBe(sheet.frameCount);
      expect(sheet.displayHeight).toBe(144);
    }
  });

  it('matches every registered grid to its uploaded PNG dimensions', () => {
    for (const mood of SHIVA_SPRITE_MOOD_ORDER) {
      const sheet = SHIVA_SPRITE_SHEETS[mood];
      const [width, height] = exportedDimensions[mood];
      expect(sheet.columns * sheet.frameWidth).toBe(width);
      expect(sheet.rows * sheet.frameHeight).toBe(height);
      expect(() => validateSpriteImageSize(sheet, width, height)).not.toThrow();
    }
  });

  it('uses the expected per-template frame counts', () => {
    expect(SHIVA_SPRITE_SHEETS.calm.frameCount).toBe(16);
    expect(SHIVA_SPRITE_SHEETS.curious.frameCount).toBe(16);
    expect(SHIVA_SPRITE_SHEETS.happy.frameCount).toBe(12);
    expect(SHIVA_SPRITE_SHEETS.sleepy.frameCount).toBe(12);
    expect(SHIVA_SPRITE_SHEETS.listening.frameCount).toBe(16);
    expect(SHIVA_SPRITE_SHEETS.thinking.frameCount).toBe(16);
  });
});
