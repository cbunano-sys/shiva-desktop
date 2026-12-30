/**
 * Sprite-sheet geometry helpers.
 *
 * The source exports may use different canvas sizes and frame counts. Keep the
 * geometry explicit per asset; never guess a grid from the image aspect ratio.
 */
export interface SpriteSheetDefinition {
  readonly id: string;
  readonly src: string;
  readonly columns: number;
  readonly rows: number;
  readonly frameCount: number;
  readonly frameWidth: number;
  readonly frameHeight: number;
  /** Common logical height used by the overlay, in CSS pixels. */
  readonly displayHeight: number;
}

export interface SpriteFrameRect {
  readonly sx: number;
  readonly sy: number;
  readonly sw: number;
  readonly sh: number;
}

export function validateSpriteSheet(sheet: SpriteSheetDefinition): void {
  if (!sheet.id.trim() || !sheet.src.trim()) throw new Error('Sprite sheet id and src are required');
  for (const [name, value] of Object.entries({
    columns: sheet.columns,
    rows: sheet.rows,
    frameCount: sheet.frameCount,
    frameWidth: sheet.frameWidth,
    frameHeight: sheet.frameHeight,
    displayHeight: sheet.displayHeight,
  })) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error(`Sprite sheet ${name} must be a positive integer`);
    }
  }
  if (sheet.frameCount > sheet.columns * sheet.rows) {
    throw new Error('Sprite sheet frameCount exceeds its grid capacity');
  }
}

export function getSpriteFrameRect(sheet: SpriteSheetDefinition, frameIndex: number): SpriteFrameRect {
  validateSpriteSheet(sheet);
  if (!Number.isInteger(frameIndex) || frameIndex < 0 || frameIndex >= sheet.frameCount) {
    throw new RangeError('Sprite frame index is outside the animation');
  }
  const column = frameIndex % sheet.columns;
  const row = Math.floor(frameIndex / sheet.columns);
  return {
    sx: column * sheet.frameWidth,
    sy: row * sheet.frameHeight,
    sw: sheet.frameWidth,
    sh: sheet.frameHeight,
  };
}

/** Keep the fox's rendered height consistent even when source canvases differ. */
export function getSpriteDrawSize(sheet: SpriteSheetDefinition): { width: number; height: number } {
  validateSpriteSheet(sheet);
  return {
    width: sheet.displayHeight * (sheet.frameWidth / sheet.frameHeight),
    height: sheet.displayHeight,
  };
}

/** Check the decoded image dimensions against the declared frame grid. */
export function validateSpriteImageSize(
  sheet: SpriteSheetDefinition,
  imageWidth: number,
  imageHeight: number,
): void {
  validateSpriteSheet(sheet);
  if (imageWidth !== sheet.columns * sheet.frameWidth || imageHeight !== sheet.rows * sheet.frameHeight) {
    throw new Error(
      `Sprite sheet ${sheet.id} dimensions mismatch: expected ${sheet.columns * sheet.frameWidth}x${sheet.rows * sheet.frameHeight}, received ${imageWidth}x${imageHeight}`,
    );
  }
}
