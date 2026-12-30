import { describe, expect, it } from 'vitest';
import {
  getSpriteDrawSize,
  getSpriteFrameRect,
  validateSpriteImageSize,
  validateSpriteSheet,
  type SpriteSheetDefinition,
} from '../src/animations/spriteSheet';

const sheet: SpriteSheetDefinition = {
  id: 'shiva-calm',
  src: '/assets/shiva/shiva_calm_base.png.png',
  columns: 4,
  rows: 2,
  frameCount: 7,
  frameWidth: 128,
  frameHeight: 144,
  displayHeight: 96,
};

describe('sprite sheet geometry', () => {
  it('maps frames across rows in row-major order', () => {
    expect(getSpriteFrameRect(sheet, 0)).toEqual({ sx: 0, sy: 0, sw: 128, sh: 144 });
    expect(getSpriteFrameRect(sheet, 4)).toEqual({ sx: 0, sy: 144, sw: 128, sh: 144 });
    expect(getSpriteFrameRect(sheet, 6)).toEqual({ sx: 256, sy: 144, sw: 128, sh: 144 });
  });

  it('keeps display height constant for different source proportions', () => {
    expect(getSpriteDrawSize(sheet)).toEqual({ width: 85.33333333333333, height: 96 });
  });

  it('rejects a frame index outside the clip', () => {
    expect(() => getSpriteFrameRect(sheet, 7)).toThrow(RangeError);
  });

  it('rejects invalid grids and image dimensions', () => {
    expect(() => validateSpriteSheet({ ...sheet, frameCount: 9 })).toThrow(/capacity/);
    expect(() => validateSpriteImageSize(sheet, 512, 288)).not.toThrow();
    expect(() => validateSpriteImageSize(sheet, 500, 288)).toThrow(/dimensions mismatch/);
  });
});
