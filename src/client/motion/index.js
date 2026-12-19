import { transactions } from './transactions.js';
import { processes } from './processes.js';
import { mechanics } from './mechanics.js';
import { robotics } from './robotics.js';
import { svg } from './draw.js';

export const motions = Object.freeze({ ...transactions, ...processes, ...mechanics, ...robotics });
export const motionFrame = (spec, t) => svg(spec.draw(Math.max(0, Math.min(spec.steps.length - 1, t))));

// Only registered diagrams and their authored strings are rendered as markup.
export function renderMotion(key) {
  if (!Object.hasOwn(motions, key)) return null;
  const spec = motions[key],
    count = spec.steps.length;
  return `<figure class="wiki-motion" data-motion="${key}" aria-label="${spec.title}">
 <figcaption><span>모션 그래픽</span><strong>${spec.title}</strong>${spec.guide}</figcaption>
 <div class="motion-frame">${motionFrame(spec, 0)}</div>
 <div class="motion-controls" hidden>
 <button type="button" data-play>재생</button>
 <input type="range" min="0" max="${count - 1}" value="0" step="0.01" aria-label="재생 위치" />
 <button type="button" data-prev aria-label="이전 단계" disabled>‹</button>
 <button type="button" data-next aria-label="다음 단계">›</button>
 </div>
 <div class="motion-caption" role="status" aria-atomic="true"><b>1 / ${count}</b><span>${spec.steps[0]}</span></div>
 <details><summary>단계별 설명</summary><ol>${spec.steps.map((s) => `<li>${s}</li>`).join('')}</ol></details>
 </figure>`;
}
