import { bars, field, fmt, lab, view } from './plots.js';

// 서울 전체, 단위는 호. 아파트 / 다세대·연립 / 단독·다가구 / 기타(서울시 자료에만 있음).
// 2006~09 서울시정개발연구원 '서울형 주택통계 기반구축 및 활용방안' 표 3-17.
// 2010년부터 국토부로 출처가 바뀌므로 선과 기간 평균도 이 지점에서 나눈다.
// 국토교통부 연도별 '멸실주택수' 서울 행 (다가구 구분거처 포함)
// https://www.index.go.kr/unity/potal/main/EachDtlPageDetail.do?idx_cd=2839
// 국토교통부 '준공_연도별,유형별' 서울 행. 다가구는 동수 대신 가구수를 합산.
// https://stat.molit.go.kr/portal/cate/statMetaView.do?hRsId=468
const types = ['아파트', '다세대·연립', '단독·다가구', '기타'];
const sum = (values) => values.reduce((a, b) => a + b, 0);
const signed = (n) => (n < 0 ? '−' : n > 0 ? '+' : '') + fmt(Math.abs(n));
export const annual = [
  // 연도, 멸실, 준공
  [2006, [7453, 4109 + 1716, 7190 + 6568, 259], [43987, 489 + 6486, 313 + 6956, 136]],
  [2007, [4969, 3342 + 3533, 11125 + 10312, 202], [36443, 911 + 9688, 316 + 4405, 39]],
  [2008, [2837, 3797 + 4410, 8417 + 15333, 249], [57208, 527 + 18839, 269 + 1505, 43]],
  [2009, [3107, 3610 + 10076, 3583 + 3013, 258], [29252, 313 + 8910, 198 + 1284, 17]],
  [2010, [906, 1659, 10006], [25816, 14131, 4620]],
  [2011, [4140, 3953, 14533], [38482, 24751, 5015]],
  [2012, [2243, 3423, 13861], [26115, 37258, 4929]],
  [2013, [1755, 5171, 13795], [33607, 32950, 3938]],
  [2014, [3837, 3624, 14494], [43996, 33954, 4824]],
  [2015, [1791, 6494, 16986], [22694, 40359, 5105]],
  [2016, [10573, 6954, 25052], [35388, 50908, 6516]],
  [2017, [14738, 8240, 24556], [29201, 37389, 7293]],
  [2018, [7306, 7472, 18681], [38853, 30149, 7041]],
  [2019, [12481, 6088, 13801], [45860, 27366, 5366]],
  [2020, [9329, 5751, 14932], [54355, 23112, 3412]],
  [2021, [7488, 8598, 17403], [43729, 23389, 3125]],
  [2022, [1210, 3387, 12571], [31836, 20219, 2605]],
  [2023, [4544, 2678, 9115], [38028, 12868, 2160]],
  [2024, [2300, 2872, 8150], [32988, 5550, 1017]],
].map(([year, losses, builds]) => ({
  year, losses, builds, lost: sum(losses), built: sum(builds),
  changes: builds.map((v, i) => v - losses[i]),
}));

// 서울시 역대 시장 https://www.seoul.go.kr/seoul/mayor.do
// 한 사람이 1~12월을 모두 재임한 해만 사용한다. 2025년은 멸실 미공표.
const periods = [
  ['first', '오세훈 1기', 2007, 2009],
  ['first', '오세훈 1기', 2010, 2010],
  ['park', '박원순', 2012, 2019],
  ['return', '오세훈 복귀 이후', 2022, 2024],
];
export const averages = periods.map(([era, name, start, end]) => {
  const years = annual.filter(({ year }) => start <= year && year <= end);
  const mean = (fn) => Math.round(sum(years.map(fn)) / years.length);
  return {
    era, name, start, end, built: mean((r) => r.built), lost: mean((r) => r.lost),
    net: mean((r) => r.built - r.lost),
  };
});

function mayorTable() {
  return `<div class="sh-mayors">
    <div class="sh-subhead">시장별 연평균 <small>서울 전체 · 호</small></div>
    <table class="sh-compact" aria-label="시장별 연평균 준공과 멸실">
      <thead><tr><th scope="col">재임 기간</th><th scope="col">준공</th><th scope="col">멸실</th><th scope="col">순증</th></tr></thead>
      <tbody>${averages.map(({ era, name, start, end, built, lost, net }) =>
        `<tr><th scope="row"><span data-era="${era}">${name}</span>
          <small>${start === end ? start + '년 한 해' : start + '~' + end + '년'}</small></th>
          <td>${fmt(built)}</td><td>${fmt(lost)}</td><td><b>${signed(net)}</b></td></tr>`).join('')}</tbody>
    </table>
    <div class="sh-caption"><span data-era="mixed">빗금</span>은 시장 교체나 권한대행이 있었던 해로, 평균에서 뺐다.
    오세훈 1기는 서울시가 사용승인과 건축물대장 폐쇄를 집계한 2007~2009년과 국토부 통계를 쓰기 시작한 2010년을 나눠 실었다.</div>
  </div>`;
}

// 서울시 2026.12.18 자료 1쪽(501곳, 천 호로 반올림한 권역별 표시값), 3쪽(착공 실적, 호).
// https://cleanup.seoul.go.kr/cleanup/261218.pdf
export const regions = [
  // 권역, 강북 여부, 사업장 수, 기존, 계획, 신속통합기획 2.0 착공
  ['도심권', true, 81, 38, 42, 6696],
  ['동북권', true, 121, 106, 148, 7571],
  ['서북권', true, 60, 41, 58, 5885],
  ['동남권', false, 102, 101, 136, 4817],
  ['서남권', false, 137, 121, 173, 5492],
].map(([name, north, sites, before, plan, starts]) => ({
  name, north, sites, before, plan, gain: plan - before, starts,
}));

export function splitByRiver(key) {
  const total = sum(regions.map((r) => r[key]));
  const north = sum(regions.filter((r) => r.north).map((r) => r[key]));
  return { north, south: total - north, share: (north / total) * 100 };
}

function ratio(label, key) {
  const { share } = splitByRiver(key);
  return `<div class="sh-ratio"><span>${label}</span>
    <div style="--share:${share}%"><b>${share.toFixed(1)}%</b><b>${(100 - share).toFixed(1)}%</b></div></div>`;
}

function table(summary, headings, rows) {
  return `<details class="sh-details"><summary>${summary}</summary>
    <div class="sh-scroll" tabindex="0" role="region" aria-label="${summary}"><table>
    <thead><tr>${headings.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, ...values]) => `<tr><th scope="row">${label}</th>${values.map((v) =>
      `<td>${typeof v === 'number' ? fmt(v) : v}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div></details>`;
}

function byRegion() {
  return `<div class="sh-regions">
    <div class="sh-subhead">강북·강남 비중 <small>2026. 12. 18.</small></div>
    <div class="sh-legend"><span>강북 14개 구</span><span>강남 11개 구</span></div>
    ${ratio('사업장 수', 'sites')}${ratio('기존 주택', 'before')}${ratio('계획 주택', 'plan')}${ratio('계획 순증', 'gain')}
    <div class="sh-starts">${ratio('실제 착공', 'starts')}</div>
    <div class="sh-caption">위 네 줄은 재개발·재건축 501곳의 비중이다. 착공은 2026년 신속통합기획 2.0으로 공사를 시작한 24곳만 센다.</div>
  </div>`;
}

// Keep the same zero and scale when switching years. The negative range covers the largest loss.
function breakdown(row, compare) {
  const values = compare ? row.changes : row.losses;
  const min = compare ? -25000 : 0;
  const span = (compare ? 55000 : 30000) - min;
  return `<div class="sh-subhead">${row.year}년 유형별 ${compare ? '순증·순감' : '멸실'} <small>호</small></div>
    ${values.map((value, i) => `<div class="sh-type">
      <span>${types[i]}</span>
      ${compare ? `<small>${fmt(row.builds[i])} − ${fmt(row.losses[i])}</small>` : ''}
      <b>${compare ? signed(value) : fmt(value)}</b>
      <div style="--zero:${(-min * 100) / span}%"><i style="left:${((Math.min(value, 0) - min) * 100) / span}%;width:${(Math.abs(value) * 100) / span}%;background:var(--sh-${compare && value >= 0 ? 'build' : 'loss'})"></i></div>
    </div>`).join('')}
    <div class="sh-caption">${row.year < 2010
      ? '서울시 건축주택정보시스템 집계다. 사용승인일을 준공일로, 건축물대장 폐쇄일을 멸실일로 잡았다.'
      : compare
      ? '준공에서 멸실을 뺐다. 세로선 왼쪽은 순감, 오른쪽은 순증이다. 다가구는 가구 수로 센다.'
      : '다가구주택은 한 건물 안에서 독립해 사는 공간마다 한 호로 센다.'}</div>`;
}

function figures({ year, built, lost }, compare) {
  if (!compare) return `<span>${year}년 멸실 <b>${fmt(lost)}호</b></span>`;
  return `<span class="sh-build">준공 <b>${fmt(built)}</b></span>
    <span class="sh-loss">멸실 <b>${fmt(lost)}</b></span>
    <span class="sh-net">준공 − 멸실 <b>${signed(built - lost)}</b></span>`;
}

function timeline(rows, compare) {
  const top = compare ? 100000 : 50000;
  const bottom = compare ? -50000 : 0;
  const pos = (value) => ((top - value) * 100) / (top - bottom);
  const height = (value) => (value * 100) / (top - bottom);
  const ticks = compare ? [100000, 50000, 0, -50000] : [50000, 25000, 0];
  const points = rows.map(({ built, lost }, i) => `${i + 0.5},${pos(built - lost)}`);
  const split = rows.findIndex((r) => r.year === 2010);
  return `<div class="sh-timeline" role="group" aria-label="연도별 ${compare ? '준공과 멸실' : '멸실'} 물량">
    ${ticks.map((v) => `<div class="sh-grid${v === 0 ? ' sh-zero' : ''}" style="top:${pos(v)}%" aria-hidden="true"><span>${v ? fmt(v / 10000) + '만' : '0'}</span></div>`).join('')}
    ${rows.map(({ year, built, lost }, i) => {
      const text = compare ? `준공 ${fmt(built)}호, 멸실 ${fmt(lost)}호, 차이 ${signed(built - lost)}호` : `멸실 ${fmt(lost)}호`;
      const period = averages.find((p) => p.start <= year && year <= p.end);
      return `<button type="button" disabled data-year="${year}" data-era="${period?.era ?? 'mixed'}"
        aria-pressed="${i === rows.length - 1}" aria-label="${year}년 ${text}, ${period?.name ?? '교체·권한대행'}">
        ${compare ? `<i style="top:${pos(built)}%;height:${height(built)}%"></i><em style="top:${pos(built - lost)}%"></em>` : ''}
        <i class="sh-demolished" style="top:${pos(compare ? 0 : lost)}%;height:${height(lost)}%"></i>
        <span>${String(year).slice(2)}</span>
      </button>`;
    }).join('')}
    ${compare ? `<svg viewBox="0 0 ${rows.length} 100" preserveAspectRatio="none" aria-hidden="true">
      ${[points.slice(0, split), points.slice(split)].map((part) =>
        `<polyline points="${part.join(' ')}" stroke="currentColor" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/>`).join('')}</svg>` : ''}
  </div>`;
}

function renderReport(compare) {
  const latest = annual.at(-1);
  const annualTable = compare
    ? table('연도별 준공·멸실과 유형별 증감 (호)', ['연도', '준공', '멸실', '차이', ...types.map((t) => t + ' 증감')],
      annual.map((r) => [r.year, r.built, r.lost, signed(r.built - r.lost), ...types.map((_, i) => i < r.changes.length ? signed(r.changes[i]) : '—')]))
    : table('연도별 멸실 주택 수 (호)', ['연도', '합계', ...types], annual.map((r) => [r.year, r.lost, ...types.map((_, i) => r.losses[i] ?? '—')]));
  return `<div class="sh-report">
    <div class="sh-head"><span>서울 전체 · ${annual[0].year}~${latest.year}년 · 호</span><label hidden>연도 선택
      <select>${annual.map((r) => `<option value="${r.year}"${r === latest ? ' selected' : ''}>${r.year}년</option>`).join('')}</select>
    </label></div>
    <div class="sh-figures" aria-live="polite" aria-atomic="true">${figures(latest, compare)}</div>
    ${timeline(annual, compare)}
    ${mayorTable()}
    <div class="${compare ? 'sh-columns' : ''}">
      <div class="sh-breakdown" aria-live="polite" aria-atomic="true">${breakdown(latest, compare)}</div>
      ${compare ? byRegion() : ''}
    </div>
    ${annualTable}
    ${compare ? table('5개 권역별 사업장과 물량', ['권역', '사업장', '기존(천 호)', '계획(천 호)', '순증(천 호)', '착공(호)'],
      regions.map((r) => [r.name, r.sites, r.before, r.plan, signed(r.gain), r.starts])) : ''}
  </div>`;
}

function activate(root, compare) {
  const buttons = [...root.querySelectorAll('[data-year]')];
  const picker = root.querySelector('select');
  function select(btn) {
    const row = annual.find((r) => r.year === Number(btn.dataset.year));
    picker.value = String(row.year);
    for (const b of buttons) {
      b.setAttribute('aria-pressed', String(b === btn));
      b.tabIndex = b === btn ? 0 : -1;
    }
    root.querySelector('.sh-figures').innerHTML = figures(row, compare);
    root.querySelector('.sh-breakdown').innerHTML = breakdown(row, compare);
  }
  for (const [index, button] of buttons.entries()) {
    button.disabled = false;
    button.tabIndex = button.getAttribute('aria-pressed') === 'true' ? 0 : -1;
    button.onclick = () => select(button);
    button.onkeydown = (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const next = buttons[index + (event.key === 'ArrowLeft' ? -1 : 1)];
      if (next) {
        next.focus();
        select(next);
      }
    };
  }
  picker.onchange = () => select(buttons[picker.selectedIndex]);
  picker.parentElement.hidden = false;
}

// 국토부 준공 연도별·유형별(2025), 2026년 10월 준공실적 '주택유형별 다가구구분' 서울 누계.
const completed2025 = 41893 + 4461 + 751;
const throughOctober = 24765 + 4347 + 510;
const pace = Math.round((throughOctober * 12) / 10);
// 국토계획 61권 4호 표 12. 서울 전체 모형 추정치로, 정비사업 이주 예정 가구와 다르다.
// https://kpaj.or.kr/_PR/view/?aidx=50744&bidx=4543#JKPA_2026_v61n4_228_T12
const estimatedLosses = [38241, 40623, 43233, 46098, 49247];

function outlook([remaining, perYear]) {
  const rows = estimatedLosses.map((lost, i) => {
    const built = i === 0 ? throughOctober + remaining : perYear;
    return { year: 2026 + i, built, lost, net: built - lost };
  });
  const total = sum(rows.map((r) => r.net));
  const negative = rows.filter((r) => r.net < 0).length;
  const limit = Math.max(15000, ...rows.map(({ net }) => Math.abs(net)));
  const plot = `<div class="sh-report">
    <div class="sh-subhead">서울 전체 <small>단위는 호 · 왼쪽은 순감, 오른쪽은 순증</small></div>
    <table class="sh-compact sh-outlook" aria-label="2025년 준공 실적과 2026~2030년 가정별 순증·순감">
      <thead><tr><th scope="col">연도</th><th scope="col">준공</th><th scope="col">멸실 추정</th><th scope="col">준공 − 멸실</th></tr></thead>
      <tbody>
        <tr><th scope="row">2025 <small>실적</small></th><td>${fmt(completed2025)}</td><td>미공표</td><td>—</td></tr>
        ${rows.map(({ year, built, lost, net }) => `<tr>
          <th scope="row">${year} <small>가정</small></th><td>${fmt(built)}</td><td>${fmt(lost)}</td>
          <td><b>${signed(net)}</b><div class="sh-balance" aria-hidden="true">
            <i style="left:${50 + Math.min(0, net) * 50 / limit}%;width:${Math.abs(net) * 50 / limit}%;background:var(--sh-${net < 0 ? 'loss' : 'build'})"></i>
          </div></td></tr>`).join('')}
      </tbody>
    </table>
    <div class="sh-caption">2026년 준공은 1~10월 실적 ${fmt(throughOctober)}호에 11~12월 가정치를 더했다. 멸실은 《국토계획》에 실린 연도별 추정치다.</div>
  </div>`;
  const summary = negative === 0 ? '5년 동안 순감하는 해가 없다.'
    : negative === rows.length ? '5년 내내 멸실이 준공보다 많다.' : `5년 중 ${negative}년은 멸실이 준공보다 많다.`;
  return view(plot, `2026~2030년 누계 ${signed(total)}호`,
    `이 조건에서는 ${summary} 2026년 11~12월에 ${fmt(estimatedLosses[0] - throughOctober)}호가 준공되면 그해 준공과 멸실 추정치가 같아진다.`);
}

const repeatAnnual = (count) => [count - throughOctober, count];
const completed2024 = annual.find((r) => r.year === 2024).built;

// 서울시 자료 2쪽. 연도별 표시값의 합은 30.9만 호다.
const targets = [30000, 30000, 25000, 46000, 74000, 104000];
export const seoul = {
  'seoul-housing': {
    title: '서울 주택 준공·멸실과 강북·강남 비중',
    render: () => renderReport(true),
    activate: (root) => activate(root, true),
  },
  'seoul-loss': {
    title: '서울에서 한 해 동안 사라진 주택',
    render: () => renderReport(false),
    activate: (root) => activate(root, false),
  },
  'seoul-outlook': lab(
    '2025~2030년, 서울에서 집이 줄어드는 해는?',
    `2026년 1~10월과 같은 속도로 지으면 연간 약 ${fmt(pace)}호다. 연말 두 달과 그 뒤 4년의 준공 물량을 바꿔 보면 순감하는 해가 달라진다.`,
    [field('2026년 11~12월 준공', '호', 0, 30000, 1, pace - throughOctober),
      field('2027~2030년 매년 준공', '호', 0, 90000, 1, pace)],
    outlook,
    {
      '매년 2024년만큼 준공': repeatAnnual(completed2024),
      '매년 2025년만큼 준공': repeatAnnual(completed2025),
    },
  ),
  'seoul-starts': lab(
    '착공 목표대로 공사를 시작하면 언제 입주할까?',
    '서울시가 발표한 2026~2031년 착공 목표에 같은 공사 기간을 더한 예시다. 막대가 길수록 착공 목표 물량이 많다. 화살표는 착공한 해에서 입주할 해를 가리킨다.',
    [field('착공부터 입주까지', '년', 2, 8, 1, 4)],
    ([delay]) => view(
      bars(targets.map((count, i) => [`${2026 + i}년 → ${2026 + i + delay}년`, count, fmt(count) + '호'])),
      `${2030 + delay}~${2031 + delay}년 두 해에 ${fmt(targets[4] + targets[5])}호`,
      '착공이 늦어지거나 현장마다 공사 기간이 다르면 입주 시기도 달라진다. 기존 주택을 헐고 다시 짓는 물량이 포함돼 있다.',
    ),
  ),
};
