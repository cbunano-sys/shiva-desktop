import { SpriteAnimator } from './spriteAnimator';
import { getSpriteDrawSize, getSpriteFrameRect, validateSpriteImageSize, type SpriteSheetDefinition } from './spriteSheet';

export class SpriteSheetPlayer {
  private readonly image = new Image();
  private readonly animator: SpriteAnimator;
  private loaded = false;
  private frame = 0;
  private resolveReady!: () => void;
  private rejectReady!: (error: Error) => void;
  readonly ready: Promise<void>;

  constructor(
    readonly sheet: SpriteSheetDefinition,
    cycleDurationMs = 3000,
  ) {
    this.animator = new SpriteAnimator(
      { id: sheet.id, frameCount: sheet.frameCount, durationMs: cycleDurationMs, loop: true },
      performance.now(),
    );
    this.ready = new Promise((resolve, reject) => {
      this.resolveReady = resolve;
      this.rejectReady = reject;
    });
    this.image.onload = () => {
      try {
        validateSpriteImageSize(sheet, this.image.naturalWidth, this.image.naturalHeight);
        this.loaded = true;
        this.resolveReady();
      } catch (error) {
        this.rejectReady(error instanceof Error ? error : new Error(String(error)));
      }
    };
    this.image.onerror = () => {
      this.rejectReady(new Error(`Unable to load Shiva sprite sheet: ${sheet.src}`));
    };
    this.image.src = sheet.src;
  }

  draw(ctx: CanvasRenderingContext2D, centerX: number, centerY: number, nowMs: number): void {
    if (!this.loaded) return;
    this.frame = this.animator.frameAt(nowMs);
    const source = getSpriteFrameRect(this.sheet, this.frame);
    const size = getSpriteDrawSize(this.sheet);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      this.image,
      source.sx, source.sy, source.sw, source.sh,
      centerX - size.width / 2, centerY - size.height / 2, size.width, size.height,
    );
  }

  reset(nowMs = performance.now()): void {
    this.animator.setClip(this.animator.currentClip, nowMs);
    this.frame = 0;
  }

  get currentFrame(): number {
    return this.frame;
  }
}
