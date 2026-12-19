import { approvals, schedules, throughOctober } from './seoul-supply.js';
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
export const cohorts = [
  // 착공 목표, 기존, 계획
  [2026, 28776, 30299],
  [2027, 24142, 29876],
  [2028, 18413, 25640],
  [2029, 27535, 46217],
  [2030, 53505, 74197],
  [2031, 69755, 103271],
].map(([year, existing, planned]) => ({ year, existing, planned }));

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
const homes = (rows) => sum(rows.map((r) => r.homes));
const provisional = { year: 2026, throughOctober, approved: homes(approvals), lost: null };
export const forecast = [2027, 2028, 2029, 2030].map((year) => {
  const sites = schedules.filter((s) => s.year === year);
  const moveIn = homes(sites.filter((s) => s.kind === '입주'));
  const other = homes(sites.filter((s) => s.kind !== '입주'));
  return { year, sites, moveIn, other, scheduled: moveIn + other, lost: null };
});
// 정비사업 기존 가구는 서울 전체 멸실과 범위가 달라 멸실 전용 그래프에서만 표시한다.
const series = [...annual, partial, provisional, ...forecast];
const cohortFor = (row) => cohorts.find((c) => c.year === row.year);
const supply = (row) => row.built ?? row.scheduled ?? (row.throughOctober + row.approved);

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

function table(summary, headings, rows, open = false) {
  return `<details class="sh-details"${open ? ' open' : ''}><summary>${summary}</summary>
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
  const plan = !compare && cohortFor(row);
  if (plan) {
    const { year, existing, planned } = plan;
    return `<div class="sh-subhead">${year}년 착공 목표 구역</div>
      <div class="sh-type">기존 가구 <b>${fmt(existing)}가구</b></div>
      <div class="sh-type">${year + 4}년 준공 목표 <b>${fmt(planned)}호</b></div>
      <div class="sh-type">완공 뒤 순증 <b>${signed(planned - existing)}호</b></div>
      <div class="sh-caption">이 구역들에 새집이 모두 들어섰을 때의 변화다. 착공하는 해에는 아직 입주할 수 없다.</div>`;
  }
  if (row === provisional) {
    return `<div class="sh-subhead">2026년 서울 준공 잠정치</div>
      <div class="sh-type">국토부 1~10월 <b>${fmt(row.throughOctober)}호</b></div>
      <div class="sh-type">서울시 11월~12월 17일 <b>${fmt(row.approved)}호</b></div>
      <div class="sh-caption">11월부터는 서울시 대장의 사용검사·사용승인일로 집계했다.</div>`;
  }
  if (row.sites) {
    return `<div class="sh-subhead">${row.year}년 서울 착공 현장 ${row.sites.length}곳</div>
      <div class="sh-type">입주 예정 <b>${fmt(row.moveIn)}호</b></div>
      <div class="sh-type">준공·검사 등 예정 <b>${fmt(row.other)}호</b></div>
      <div class="sh-caption">가장 큰 현장 · ${largestSite(row.sites)}</div>`;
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

function largestSite(sites) {
  const { name, homes } = sites.reduce((a, b) => a.homes >= b.homes ? a : b);
  return `${name} ${fmt(homes)}호`;
}

function supplyLabel(row) {
  return row.sites ? '입주·준공 예정' : row === provisional ? '준공 잠정' : '준공';
}

function lossText(row) {
  const plan = cohortFor(row);
  if (plan) return `철거 대상 ${fmt(plan.existing)}가구`;
  return row.lost === null ? '멸실 미공표' : `멸실 ${fmt(row.lost)}호`;
}

function figures(row, compare) {
  if (!compare) return `<span class="sh-loss">${row.year}년 <b>${lossText(row)}</b></span>`;
  return `<span class="sh-build">${supplyLabel(row)} <b>${fmt(supply(row))}</b></span>
    <span class="sh-loss">멸실 <b>${row.lost === null ? '—' : fmt(row.lost)}</b></span>
    <span class="sh-net">준공 − 멸실 <b>${row.lost === null ? '—' : signed(row.built - row.lost)}</b></span>`;
}

function timeline(compare) {
  const top = compare ? 100000 : 60000;
  const bottom = compare ? -60000 : 0;
  const pos = (value) => ((top - value) * 100) / (top - bottom);
  const height = (value) => (value * 100) / (top - bottom);
  const ticks = compare ? [100000, 50000, 0, -50000] : [60000, 30000, 0];
  const initial = annual.at(-1);
  function line(rows) {
    const points = rows.map((r) => `${series.indexOf(r) + 0.5},${pos(r.built - r.lost)}`);
    return `<polyline points="${points.join(' ')}" stroke="currentColor" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/>`;
  }
  function bar(value, base = 0, style = '') {
    return `<i class="${style}" style="top:${pos(base + value)}%;height:${height(value)}%"></i>`;
  }
  function supplyBars(row) {
    if (row === provisional) return bar(row.throughOctober, 0, 'sh-base') + bar(row.approved, row.throughOctober, 'sh-hatch');
    if (row.sites) return bar(row.moveIn, 0, 'sh-hatch sh-base') + bar(row.other, row.moveIn, 'sh-hatch sh-other');
    return bar(row.built);
  }
  function lossBar(row) {
    if (row.lost !== null) return bar(row.lost, compare ? -row.lost : 0, 'sh-demolished');
    if (compare) return '';
    const plan = cohortFor(row);
    return plan ? bar(plan.existing, 0, 'sh-demolished sh-hatch') : '<small style="top:45%">—</small>';
  }
  return `<div class="sh-scope" style="--actual:${100 * series.indexOf(provisional) / series.length}%">
    <span>서울 전체 실적</span><span>${compare ? '잠정·예정' : '정비사업'}</span>
  </div>
  <div class="sh-timeline" role="group" aria-label="연도별 ${compare ? '준공과 멸실' : '멸실'} 물량">
    ${ticks.map((v) => `<div class="sh-grid${v === 0 ? ' sh-zero' : ''}" style="top:${pos(v)}%" aria-hidden="true"><span>${v ? fmt(v / 10000) + '만' : '0'}</span></div>`).join('')}
    ${series.map((r) => {
      const { year, built, lost } = r;
      const period = averages.find((p) => p.start <= year && year <= p.end);
      const era = year >= 2026 ? 'forecast' : year === 2025 ? 'return' : period?.era ?? 'mixed';
      const title = year >= 2026 ? (compare ? '서울 착공 현장 집계' : '신속통합기획 253곳') :
        year === 2025 ? '오세훈 복귀 이후' : period?.name ?? '교체·권한대행';
      const text = compare ? `${supplyLabel(r)} ${fmt(supply(r))}호, ${lost === null ? '멸실 미공표' :
        lossText(r) + ', 차이 ' + signed(built - lost) + '호'}` : lossText(r);
      return `<button type="button" disabled data-year="${year}" data-era="${era}"
        aria-pressed="${r === initial}" aria-label="${year}년 ${text}, ${title}">
        ${compare ? supplyBars(r) : ''}
        ${compare && lost !== null ? `<em style="top:${pos(built - lost)}%"></em>` : ''}
        ${lossBar(r)}
        <span>${String(year).slice(2)}</span>
      </button>`;
    }).join('')}
    ${compare ? `<svg viewBox="0 0 ${series.length} 100" preserveAspectRatio="none" aria-hidden="true">
      ${line(annual.filter((r) => r.year < 2010))}${line(annual.filter((r) => r.year >= 2010))}</svg>` : ''}
  </div>
  <div class="sh-caption sh-key">${compare
    ? `<div class="sh-forecast-key"><b>2027~2030년</b><span>입주 예정</span><span>준공·검사 등 예정</span></div>
      2025년 서울 준공은 ${fmt(partial.built)}호다. 2026년은 10월까지의 준공에 11월~12월 17일 사용검사·승인분(빗금)을 더했다.
      서울 전체 멸실 통계가 나온 2024년까지만 순증을 그렸다.`
    : '2025년 멸실 통계는 아직 나오지 않았다. <b>빗금은 신속통합기획 253곳의 착공 목표 연도별 기존 가구 수다.</b> 착공 전해에 이미 철거를 마친 집도 들어갈 수 있다.'}</div>`;
}

function supplyTable() {
  return `<div class="sh-plans">
    <div class="sh-subhead">서울 전역 착공 현장 ${schedules.length}곳 <small>예정 연도별 · 호</small></div>
    <table class="sh-compact" aria-label="서울 착공 현장별 입주 및 준공 예정 합계">
      <thead><tr><th scope="col">연도</th><th scope="col">현장</th><th scope="col">입주</th>
      <th scope="col">준공·검사 등</th><th scope="col">합계</th></tr></thead>
      <tbody>${forecast.map((r) => `<tr><th scope="row">${r.year}</th><td>${r.sites.length}곳</td>
        <td>${fmt(r.moveIn)}</td><td>${fmt(r.other)}</td><td><b>${fmt(r.scheduled)}</b></td></tr>`).join('')}</tbody>
    </table>
    <div class="sh-caption">정비사업과 일반 분양·임대, 공공주택을 함께 셌다. 입주 일정이 없는 곳은 준공·사용검사·공사 종료 예정일을 썼다. 착공 전이거나 일정을 알 수 없는 곳은 빠져 있어 서울 전체 준공 실적과 차이가 난다.</div>
  </div>
  ${table(`2026년 준공 잠정 ${fmt(supply(provisional))}호 · 12월 17일까지`,
    ['집계 대상', '기간·날짜', '건수', '호수'],
    [['국토부 서울 누계', '1~10월', '—', throughOctober], ...approvals.map((a) => [a.name, a.date, a.count, a.homes])])}
  ${forecast.map((r) => table(`${r.year}년 예정 ${fmt(r.scheduled)}호 · ${r.sites.length}곳`,
    ['현장', '호수', '일정 출처', '착공 근거'],
    r.sites.map((s) => [`${s.name}<small>${s.district}</small>`, s.homes, `${s.kind}<small>${s.source}</small>`, s.start]))).join('')}`;
}

function planTable(compare) {
  const rows = cohorts.slice(0, 5).map((r) => [r.year, r.existing, r.year + 4, r.planned]);
  const plans = table('신속통합기획 253곳 · 착공 목표별 철거 대상',
    ['착공 목표', '기존 가구', '준공 목표', '계획 주택'], rows, !compare);
  return compare ? supplyTable() + plans : plans;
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
