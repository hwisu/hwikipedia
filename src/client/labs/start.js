import { labs, defaults } from './index.js';

function setupMemory(root, spec, reset) {
  const digits = root.querySelector('.lab-digits');
  const prompt = root.querySelector('label');
  const input = prompt.querySelector('input');
  const hide = root.querySelector('[data-hide]');
  const check = root.querySelector('[data-check]');
  const group = root.querySelector('[data-group]');
  const feedback = root.querySelector('.lab-feedback');
  let value = spec.sample,
    grouped = false;
  const show = () => {
    digits.textContent = grouped ? value.slice(0, 4) + ' ' + value.slice(4) : value;
    group?.setAttribute('aria-pressed', String(grouped));
  };
  function start(next) {
    value = next;
    input.value = '';
    feedback.textContent = '';
    hide.hidden = false;
    if (group) group.hidden = false;
    check.hidden = prompt.hidden = true;
    show();
  }
  group?.addEventListener('click', () => {
    grouped = !grouped;
    show();
  });
  hide.onclick = () => {
    digits.textContent = '•'.repeat(value.length);
    hide.hidden = true;
    if (group) group.hidden = true;
    check.hidden = prompt.hidden = false;
    feedback.textContent = '';
    input.value = '';
    input.focus();
  };
  check.onclick = () => {
    if (!/^\d+$/.test(input.value) || input.value.length !== value.length) {
      feedback.textContent = `숫자 ${value.length}자리를 입력해 보자.`;
      input.focus();
      return;
    }
    const answer = group ? value : [...value].reverse().join('');
    const response = input.value;
    start(value);
    feedback.textContent = `${response === answer ? '맞았다.' : '입력한 숫자는 ' + response + '이다.'} 정답은 ${answer}이다.`;
    hide.focus();
  };
  input.onkeydown = (e) => {
    if (e.key === 'Enter') check.click();
  };
  root.querySelector('[data-new]').onclick = () =>
    start(Array.from(value, () => Math.floor(Math.random() * 10)).join(''));
  reset.onclick = () => {
    grouped = false;
    start(spec.sample);
  };
}

function setupCalculator(root, spec, reset) {
  const fields = root.querySelector('.lab-fields');
  const inputs = [...fields.querySelectorAll('input[type=range],input[type=color]')];
  const view = root.querySelector('[data-view]');
  const action = root.querySelector('[data-action]');
  function render(run = true) {
    const values = inputs.map((input) => (input.type === 'color' ? input.value : input.valueAsNumber));
    const { plot, result, note } = spec.draw(values, run);
    if (action) action.textContent = run ? spec.action : '주사위 던지기';
    // Preserve the live region and focus while the chart is replaced.
    view.querySelector('.lab-plot').innerHTML = plot;
    view.querySelector('strong').textContent = result;
    view.querySelector('.lab-result div').textContent = note;
  }
  function sync(input) {
    if (input.type === 'color') input.nextElementSibling.textContent = input.value;
    else input.parentElement.querySelector('input[type=number]').value = input.value;
  }
  for (const input of inputs) {
    input.oninput = () => {
      sync(input);
      render();
    };
    if (input.type === 'color') continue;
    const number = input.parentElement.querySelector('input[type=number]');
    number.oninput = () => {
      if (!number.value || !number.validity.valid) return;
      input.value = number.value;
      render();
    };
    number.onchange = () => {
      if (!Number.isFinite(number.valueAsNumber) || input.valueAsNumber === number.valueAsNumber) return;
      input.value = number.value;
      sync(input);
      render();
    };
    number.onblur = () => sync(input);
  }
  function set(values, run) {
    inputs.forEach((input, i) => {
      input.value = values[i];
      sync(input);
    });
    render(run);
  }
  root.querySelectorAll('[data-example]').forEach((button) => {
    button.onclick = () => set(Object.values(spec.examples)[button.dataset.example], true);
  });
  if (action) action.onclick = () => render();
  reset.onclick = () => set(defaults(spec), false);
  root.querySelector('.lab-static').hidden = true;
  fields.hidden = false;
  set(defaults(spec), false);
}
for (const root of document.querySelectorAll('[data-lab]')) {
  const spec = labs[root.dataset.lab];
  if (!spec) continue;
  if (spec.activate) {
    spec.activate(root);
    continue;
  }
  const reset = root.querySelector('[data-reset]');
  if (spec.sample) setupMemory(root, spec, reset);
  else setupCalculator(root, spec, reset);
  reset.hidden = false;
  root.querySelector('.lab-tools').hidden = false;
}
