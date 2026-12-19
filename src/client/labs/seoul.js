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

// 서울시가 국회에 제출한 253곳. 착공 목표 연도별 기존 가구와 4년 뒤 준공 목표.
// https://www.arunews.com/news/articleView.html?idxno=67293 (오기형 의원실 첫 표)
// 마지막 열은 최재란 의원의 3월 분석에 실린 연도별 정비사업 준공 추정(천 호 단위).
// https://slownews.kr/156125  두 열은 서로 다른 시점의 계획이다.
export const cohorts = [
  // 착공 목표, 기존, 계획, 그해 다른 현장 등을 포함한 정비사업 준공 추정
  [2026, 28776, 30299, 15000],
  [2027, 24142, 29876, 7000],
  [2028, 18413, 25640, 8000],
  [2029, 27535, 46217, 8000],
  [2030, 53505, 74197, 23000],
  [2031, 69755, 103271, 34000],
].map(([year, existing, planned, completions]) => ({ year, existing, planned, completions }));

// 서울시 도시정비사업 통계 OA-22856 2026년 6월 엑셀의 구역 코드, 구역명, 구, 이주종료월,
// 기존 가구수에 12월 18일 신속통합기획 2.0 실적표 3쪽의 착공 세대수를 연결했다.
// 253곳과 별도의 검산용 명단이다. 미착공 노량진5는 제외.
export const startedSites = [
  [2477, '한남3구역', '용산구', '2025-07', 8373, 5970],
  [1425, '갈현1', '은평구', '2025-03', 3328, 4467],
  [1287, '방배13', '서초구', '2024-12', 2911, 2228],
  [1142, '흑석11', '동작구', '2024-01', 1829, 1515],
  [1328, '마천4', '송파구', '2025-11', 1219, 1254],
  [1146, '노량진4', '동작구', '2024-08', 1168, 835],
  [1076, '신림2', '관악구', '2022-12', 1115, 1430],
  [1272, '신월곡1', '성북구', '2026-03', 733, 2200],
  [1149, '노량진7', '동작구', '2025-12', 599, 576],
  [1908, '신길10', '영등포구', '2024-05', 573, 812],
  [1430, '수색8', '은평구', '2024-09', 547, 620],
  [1288, '방배14', '서초구', '2022-09', 506, 492],
  [1293, '방배신동아', '서초구', '2024-01', 493, 843],
  [1227, '금호16', '성동구', '2025-08', 483, 595],
  [1215, '홍제3', '서대문구', '2025-12', 442, 620],
  [1101, '월계동(재해관리구역)', '노원구', '2022-11', 420, 355],
  [1106, '제기4', '동대문구', '2024-07', 412, 909],
  [1263, '동선2', '성북구', '2023-06', 235, 334],
  [1783, '중계본동(백사마을)', '노원구', '2025-12', 197, 3178],
  [1830, '문래동진주아파트', '영등포구', '2025-01', 160, 324],
  [1441, '신영1', '종로구', '2023-02', 66, 199],
  [1443, '돈의문2', '종로구', '—', 18, 228],
  [2494, '마포로5-10,11', '중구', '—', 0, 299],
  [1877, '마포로1-58-2', '마포구', '—', 0, 178],
].map(([code, name, district, end, existing, started]) => ({ code, name, district, end, existing, started }));

// 2025년 준공만 공표됨. 미공표 멸실은 0과 구분하고 시장별 평균에서도 제외한다.
const builds2025 = [41893, 4461, 751];
const partial = { year: 2025, built: sum(builds2025), builds: builds2025, lost: null };
export const forecast = cohorts.filter((r) => r.year <= 2030).map((r) => ({
  year: r.year, built: r.completions, lost: r.existing, planned: r.planned, projected: true,
}));
const series = [...annual, partial, ...forecast];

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
    <div class="sh-caption">시장 교체나 권한대행이 있었던 해는 <span data-era="mixed">점무늬</span>로 표시하고 평균에서 뺐다.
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
  if (row.projected) {
    return `<div class="sh-subhead">${row.year}년 착공 목표 구역</div>
      <div class="sh-type">기존 가구 <b>${fmt(row.lost)}가구</b></div>
      <div class="sh-type">${row.year + 4}년 준공 목표 <b>${fmt(row.planned)}호</b></div>
      <div class="sh-type">완공 뒤 순증 <b>${signed(row.planned - row.lost)}호</b></div>
      <div class="sh-caption">이 구역들에 새집이 모두 들어섰을 때의 변화다. 착공하는 해에는 아직 입주할 수 없다.</div>`;
  }
  if (row.lost === null) {
    return `<div class="sh-subhead">2025년 서울 전체</div>
      ${compare ? row.builds.map((v, i) => `<div class="sh-type">${types[i]} 준공 <b>${fmt(v)}호</b></div>`).join('') : ''}
      <div class="sh-caption">국토교통부의 2025년 멸실 통계가 아직 나오지 않아 순증을 계산하지 않았다.</div>`;
  }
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

function difference(row) {
  if (row.lost === null) return '—';
  const value = row.built - row.lost;
  // 준공 전망 원표가 천 호 단위이므로 차이도 그 단위까지만 표시한다.
  return row.projected ? '약 ' + signed(Math.round(value / 1000) * 1000) : signed(value);
}

function figures(row, compare) {
  const { year, built, lost, projected } = row;
  const loss = lost === null ? '미공표' : fmt(lost);
  const label = projected ? '철거 대상' : '멸실';
  if (!compare) return `<span class="sh-loss">${year}년 ${label} <b>${loss}${lost === null ? '' : '호'}</b></span>`;
  return `<span class="sh-build">${projected ? '준공 추정' : '준공'} <b>${fmt(built)}</b></span>
    <span class="sh-loss">${label} <b>${loss}</b></span>
    <span class="sh-net">${projected ? '단순 차이' : '준공 − 멸실'} <b>${difference(row)}</b></span>`;
}

function timeline(compare) {
  const top = compare ? 100000 : 60000;
  const bottom = compare ? -60000 : 0;
  const pos = (value) => ((top - value) * 100) / (top - bottom);
  const height = (value) => (value * 100) / (top - bottom);
  const ticks = compare ? [100000, 50000, 0, -50000] : [60000, 30000, 0];
  const initial = annual.at(-1);
  function line(rows, dashed = false) {
    const points = rows.map((r) => `${series.indexOf(r) + 0.5},${pos(r.built - r.lost)}`);
    return `<polyline points="${points.join(' ')}" stroke="currentColor" stroke-width="2" fill="none"
      ${dashed ? 'stroke-dasharray="4 4"' : ''} vector-effect="non-scaling-stroke"/>`;
  }
  return `<div class="sh-scope" style="--actual:${100 * (series.length - forecast.length) / series.length}%">
    <span>서울 전체 실적</span><span>정비사업 예상</span>
  </div>
  <div class="sh-timeline" role="group" aria-label="연도별 ${compare ? '준공과 멸실' : '멸실'} 물량">
    ${ticks.map((v) => `<div class="sh-grid${v === 0 ? ' sh-zero' : ''}" style="top:${pos(v)}%" aria-hidden="true"><span>${v ? fmt(v / 10000) + '만' : '0'}</span></div>`).join('')}
    ${series.map((r) => {
      const { year, built, lost, projected } = r;
      const period = averages.find((p) => p.start <= year && year <= p.end);
      const era = projected ? 'forecast' : year === 2025 ? 'return' : period?.era ?? 'mixed';
      const title = projected ? '정비사업 예상' : year === 2025 ? '오세훈 복귀 이후' : period?.name ?? '교체·권한대행';
      const loss = lost === null ? '멸실 미공표' : `${projected ? '철거 대상' : '멸실'} ${fmt(lost)}호`;
      const text = compare ? `${projected ? '준공 추정' : '준공'} ${fmt(built)}호, ${loss}${lost === null ? '' : ', 차이 ' + difference(r) + '호'}` : loss;
      return `<button type="button" disabled data-year="${year}" data-era="${era}"
        aria-pressed="${r === initial}" aria-label="${year}년 ${text}, ${title}">
        ${compare ? `<i style="top:${pos(built)}%;height:${height(built)}%"></i>` : ''}
        ${compare && lost !== null ? `<em style="top:${pos(built - lost)}%"></em>` : ''}
        ${lost === null ? `<small style="top:${compare ? 77 : 45}%">—</small>`
          : `<i class="sh-demolished" style="top:${pos(compare ? 0 : lost)}%;height:${height(lost)}%"></i>`}
        <span>${String(year).slice(2)}</span>
      </button>`;
    }).join('')}
    ${compare ? `<svg viewBox="0 0 ${series.length} 100" preserveAspectRatio="none" aria-hidden="true">
      ${line(annual.filter((r) => r.year < 2010))}${line(annual.filter((r) => r.year >= 2010))}${line(forecast, true)}</svg>` : ''}
  </div>
  <div class="sh-caption sh-key">${compare ? '2025년 서울 전체 준공은 ' + fmt(partial.built) + '호다. ' : '2025년 '}멸실 통계는 아직 나오지 않았다.
  <b>${compare ? '빗금 막대와 점선은' : '빗금 막대는'} 정비사업 예상치다.</b> 철거 대상은 신속통합기획 253곳의 기존 가구를 착공 목표 연도별로 더했다. 착공 전해에 이미 철거를 마친 집도 이 수에 들어갈 수 있다.</div>`;
}

function planTable(compare) {
  return `<div class="sh-plans">
    <div class="sh-subhead">정비사업 예상 물량 <small>2026~2030년 · 호</small></div>
    <table class="sh-compact" aria-label="정비사업 연도별 예상 물량">
      <thead><tr><th scope="col">연도</th>${compare ? '<th scope="col">준공 추정</th>' : ''}<th scope="col">철거 대상</th>
      <th scope="col">${compare ? '단순 차이' : '준공 목표'}</th></tr></thead>
      <tbody>${forecast.map((r) => `<tr><th scope="row">${r.year}</th>
        ${compare ? `<td>${fmt(r.built)}</td>` : ''}<td>${fmt(r.lost)}</td>
        <td><b>${compare ? difference(r) : r.year + 4 + '년'}</b></td></tr>`).join('')}</tbody>
    </table>
    <div class="sh-caption">${compare
      ? '최재란 시의원의 준공 추정치(3월)에서 오기형 의원실이 공개한 기존 가구 수(9월)를 뺐다. 준공 추정치에 맞춰 천 호 단위로 반올림했다. 서울 전체 순증·순감과는 다르다.'
      : '준공 목표는 그해 착공할 구역에 새집이 들어설 시기다. 이사와 철거를 먼저 마친 곳도 있다.'}</div>
  </div>`;
}

function siteTable() {
  const rows = startedSites.map((s) => [`${s.name}<small>${s.district}</small>`, s.end, s.existing, s.started]);
  const existing = sum(startedSites.map((s) => s.existing));
  const started = sum(startedSites.map((s) => s.started));
  rows.push(['합계', '', existing, started]);
  return table(`2026년 착공 ${startedSites.length}곳 · 기존 ${fmt(existing)}가구`,
    ['구역', '이주 종료', '기존 가구', '착공 세대'], rows);
}

function renderReport(compare) {
  const latest = annual.at(-1);
  const annualTable = compare
    ? table('연도별 준공·멸실과 유형별 증감 (호)', ['연도', '준공', '멸실', '차이', ...types.map((t) => t + ' 증감')],
      annual.map((r) => [r.year, r.built, r.lost, signed(r.built - r.lost), ...types.map((_, i) => i < r.changes.length ? signed(r.changes[i]) : '—')]))
    : table('연도별 멸실 주택 수 (호)', ['연도', '합계', ...types], annual.map((r) => [r.year, r.lost, ...types.map((_, i) => r.losses[i] ?? '—')]));
  return `<div class="sh-report">
    <div class="sh-head"><span>${series[0].year}~${series.at(-1).year}년 · 호</span><label hidden>연도 선택
      <select>${series.map((r) => `<option value="${r.year}"${r === latest ? ' selected' : ''}>${r.year}년</option>`).join('')}</select>
    </label></div>
    <div class="sh-figures" aria-live="polite" aria-atomic="true">${figures(latest, compare)}</div>
    ${timeline(compare)}
    ${planTable(compare)}
    ${siteTable()}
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
    const row = series.find((r) => r.year === Number(btn.dataset.year));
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
