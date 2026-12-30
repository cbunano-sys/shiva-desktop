import { SHIVA_SPRITE_MOOD_ORDER, SHIVA_SPRITE_SHEETS, type ShivaSpriteMood } from './shivaSpriteSheets';
import { SpriteSheetPlayer } from './spriteSheetPlayer';

const canvas = document.querySelector<HTMLCanvasElement>('#preview');
const nav = document.querySelector<HTMLElement>('#moods');
const status = document.querySelector<HTMLElement>('#status');
if (!canvas || !nav || !status) throw new Error('Sprite preview page is missing required elements');

const ctx = canvas.getContext('2d');
if (!ctx) throw new Error('Canvas 2D is unavailable');

document.body.style.cssText = 'margin:0;background:#101827;color:#e8f3ff;font:15px system-ui,sans-serif';
const main = document.querySelector<HTMLElement>('.sprite-preview');
if (main) main.style.cssText = 'max-width:760px;margin:40px auto;padding:24px;text-align:center';
nav.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:20px 0';
canvas.style.cssText = 'display:block;width:min(100%,480px);height:auto;margin:0 auto;background:radial-gradient(ellipse,#203653,#111a2a);border:1px solid #38506d;border-radius:16px;image-rendering:pixelated';
status.style.cssText = 'color:#a9c6e6;min-height:24px';

const players = new Map<ShivaSpriteMood, SpriteSheetPlayer>();
for (const mood of SHIVA_SPRITE_MOOD_ORDER) {
  const player = new SpriteSheetPlayer(SHIVA_SPRITE_SHEETS[mood]);
  players.set(mood, player);
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = mood;
  button.dataset.mood = mood;
  button.style.cssText = 'border:1px solid #466384;border-radius:999px;padding:9px 16px;background:#1b2c43;color:#e8f3ff;cursor:pointer';
  button.addEventListener('click', () => selectMood(mood));
  nav.append(button);
}

let activeMood: ShivaSpriteMood = 'calm';
let frameHandle = 0;
let running = false;
function selectMood(mood: ShivaSpriteMood): void {
  activeMood = mood;
  players.get(mood)?.reset(performance.now());
  for (const button of nav.querySelectorAll('button')) {
    const active = button.dataset.mood === mood;
    button.style.background = active ? '#176b91' : '#1b2c43';
    button.setAttribute('aria-pressed', String(active));
  }
  status.textContent = `Showing ${mood} · ${SHIVA_SPRITE_SHEETS[mood].frameCount} frames · horizontal strip`;
}
function draw(now: number): void {
  ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
  ctx!.fillStyle = 'rgba(90,180,230,.08)';
  ctx!.beginPath();
  ctx!.ellipse(canvas!.width / 2, canvas!.height * .78, 92, 12, 0, 0, Math.PI * 2);
  ctx!.fill();
  players.get(activeMood)?.draw(ctx!, canvas!.width / 2, canvas!.height / 2, now);
  if (running) frameHandle = window.setTimeout(() => requestAnimationFrame(draw), 33);
}

function startPreview(): void {
  if (running || document.hidden) return;
  running = true;
  requestAnimationFrame(draw);
}

function stopPreview(): void {
  running = false;
  window.clearTimeout(frameHandle);
}
selectMood('calm');
void Promise.all([...players.values()].map((player) => player.ready)).then(() => {
  status.textContent = 'All six sprite sheets loaded and validated.';
  startPreview();
}).catch((error: unknown) => {
  status.textContent = `Sprite validation failed: ${String(error)}`;
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopPreview();
  else startPreview();
});
window.addEventListener('pagehide', stopPreview, { once: true });
