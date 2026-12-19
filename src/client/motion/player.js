import { motions, motionFrame } from './index.js';

export const STEP_MS = 2800;
export function mountMotion(root, win = window) {
  const key = root.dataset.motion;
  if (!Object.hasOwn(motions, key)) return;
  const spec = motions[key],
    last = spec.steps.length - 1;
  const find = (selector) => root.querySelector(selector);
  const frame = find('.motion-frame'),
    play = find('[data-play]'),
    back = find('[data-prev]'),
    next = find('[data-next]'),
    seek = find('input');
  const reduced = win.matchMedia?.('(prefers-reduced-motion: reduce)');
  let pos = 0,
    shown = -1,
    painted = 0,
    handle = null,
    startedAt = null;
  function draw(value) {
    pos = Math.min(last, Math.max(0, value));
    const step = Math.floor(pos);
    // Hold the caption's exact state briefly before advancing to the next one.
    const t = reduced?.matches ? step : step + Math.max(0, (pos - step - 0.28) / 0.72);
    if (painted !== t) {
      frame.innerHTML = motionFrame(spec, t);
      painted = t;
    }
    seek.value = pos.toFixed(2);
    back.disabled = pos === 0;
    next.disabled = pos === last;
    if (step !== shown) {
      find('.motion-caption b').textContent = `${step + 1} / ${last + 1}`;
      find('.motion-caption span').textContent = spec.steps[step];
      seek.setAttribute('aria-valuetext', `${last + 1}단계 중 ${step + 1}단계`);
      shown = step;
    }
  }
  function pause() {
    if (handle !== null) win.cancelAnimationFrame(handle);
    handle = null;
    play.textContent = pos === last ? '다시 재생' : '재생';
  }
  function tick(now) {
    if (startedAt === null) startedAt = now - pos * STEP_MS;
    draw((now - startedAt) / STEP_MS);
    if (pos === last) pause();
    else handle = win.requestAnimationFrame(tick);
  }
  function jump(to) {
    draw(to);
    pause();
  }
  play.addEventListener('click', () => {
    if (handle !== null) return pause();
    if (pos === last) draw(0);
    play.textContent = '일시 정지';
    startedAt = null;
    handle = win.requestAnimationFrame(tick);
  });
  back.addEventListener('click', () => jump(Math.ceil(pos) - 1));
  next.addEventListener('click', () => jump(Math.floor(pos) + 1));
  seek.addEventListener('input', () => jump(Number(seek.value)));
  seek.addEventListener('keydown', (e) => {
    if (['ArrowRight', 'ArrowUp', 'ArrowDown', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next.click();
      else back.click();
    }
  });
  root.ownerDocument.addEventListener('visibilitychange', () => {
    if (root.ownerDocument.hidden) pause();
  });
  if (win.IntersectionObserver) {
    new win.IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
    }).observe(root);
  }
  draw(0);
  find('.motion-controls').hidden = false;
}
if (typeof document !== 'undefined')
  document.querySelectorAll('[data-motion]').forEach((root) => mountMotion(root));
