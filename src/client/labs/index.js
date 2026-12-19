import { money } from './money.js';
import { systems } from './systems.js';
import { geometry } from './geometry.js';
import { experiments } from './experiments.js';
import { seoul } from './seoul.js';

const memory = {
  chunks: {
    title: '숫자 여덟 개를 한 번에 읽어 보자',
    hint: '먼저 외운 뒤 가리고 입력한다. 같은 숫자를 묶어 본 다음 새 숫자로도 비교해 보자. 반복해서 본 효과가 섞이므로 점수를 기억력 검사로 해석할 수는 없다.',
    sample: '19452002',
  },
  reverse: {
    title: '읽은 순서를 뒤집어 보자',
    hint: '숫자를 가리고 끝에서부터 거꾸로 입력한다. 그대로 쓰는 경우와 달리 저장한 숫자의 순서도 바꿔야 한다. 새 문제로 여러 번 비교해 보자.',
    sample: '73842',
  },
};
export const labs = Object.freeze({ ...money, ...systems, ...geometry, ...experiments, ...memory, ...seoul });
export const defaults = (spec) => spec.fields.map((field) => field.value);
export const resultHtml = ({ plot, result, note }) => `<div class="lab-plot">${plot}</div>
  <div class="lab-result" role="status" aria-atomic="true"><strong>${result}</strong><div>${note}</div></div>`;

function controls(spec) {
  return spec.fields
    .map(({ label, unit, min, max, step, type, value }) => {
      if (type === 'color')
        return `<label class="lab-color">${label}<input type="color" value="${value}"><span>${value}</span></label>`;
      const attrs = `min="${min}" max="${max}" step="${step}" value="${value}"`;
      const name = unit ? label + ' (' + unit + ')' : label;
      return `<div class="lab-field"><div><span>${label}</span>
      <input type="number" inputmode="decimal" aria-label="${name} 직접 입력" ${attrs}><span>${unit}</span></div>
      <input type="range" aria-label="${name}" ${attrs}></div>`;
    })
    .join('');
}
function memoryHTML(key, spec) {
  return `<div class="lab-digits" aria-live="polite">${spec.sample}</div>
    <div class="lab-tools" hidden>
      ${key === 'chunks' ? '<button type="button" data-group aria-pressed="false">네 자리씩 묶기</button>' : ''}
      <button type="button" data-hide>가리고 풀기</button>
      <label hidden>${key === 'chunks' ? '본 순서' : '거꾸로'} <input type="text" maxlength="${spec.sample.length}" inputmode="numeric" autocomplete="off" pattern="[0-9]*"></label>
      <button type="button" data-check hidden>확인</button>
      <button type="button" data-new>새 숫자</button>
    </div><div class="lab-feedback" role="status"></div>`;
}
// key is looked up in the fixed catalog. No HTML or executable content is read from Markdown.
export function renderLab(key) {
  if (!Object.hasOwn(labs, key)) return null;
  const spec = labs[key];
  if (spec.render) {
    return `<section class="wiki-lab" data-lab="${key}" aria-label="${spec.title}">
      <div class="lab-title">${spec.title}</div>${spec.render()}</section>`;
  }
  const body = spec.sample
    ? memoryHTML(key, spec)
    : `
    <div class="lab-fields" hidden>${controls(spec)}</div>
    <div class="lab-tools" hidden>
      ${spec.action ? `<button type="button" data-action>${spec.action}</button>` : ''}
      ${Object.keys(spec.examples)
        .map((text, i) => `<button type="button" data-example="${i}">${text}</button>`)
        .join('')}
    </div>
    <div class="lab-static">${spec.fields.map(({ label, value, unit }) => label + ' ' + value + (unit || '')).join(' · ')}</div>
    <div data-view>${resultHtml(spec.draw(defaults(spec), false))}</div>`;
  return `<section class="wiki-lab" data-lab="${key}" aria-label="${spec.title}">
    <div class="lab-head"><span>직접 해 보기</span><button type="button" data-reset hidden>처음으로</button></div>
    <div class="lab-title">${spec.title}</div>
    <div class="lab-hint">${spec.hint}</div>${body}
  </section>`;
}
