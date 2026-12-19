import test from 'node:test';
import assert from 'node:assert/strict';
import { compileWiki, loadRawWikiFiles } from '../src/lib/wiki-core.mjs';
import { renderDocsArchivePage } from '../src/templates/pages.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import { labs, defaults, renderLab } from '../src/client/labs/index.js';
import { allocation, loanSchedule } from '../src/client/labs/money.js';
import { displacement, arm, solveArm } from '../src/client/physics.js';
import { luminance } from '../src/client/labs/geometry.js';
import { atLeastOne, drawDice } from '../src/client/labs/experiments.js';
import { approvals, schedules, throughOctober } from '../src/client/labs/seoul-supply.js';
import { annual, averages, cohorts, forecast, regions, splitByRiver, startedSites } from '../src/client/labs/seoul.js';

const near = (actual, expected, epsilon = 1e-8) =>
  assert.ok(Math.abs(actual - expected) < epsilon, `${actual} != ${expected}`);
const display = (name, values) => labs[name].draw(values ?? defaults(labs[name])).result;
const article = (body) => ({
  slug: 'lab-test',
  raw:
    '---\ntitle: "시험"\nsummary: "실험 예시다."\ncategory: "학습·인지"\ncreated: "2026-12-20"\n---\n' + body,
});

test('only named labs compile and lab examples in code stay inert', () => {
  const code = String.fromCharCode(96).repeat(3);
  const { docs, diagnostics } = compileWiki([
    article(`앞 문장\n:::lab rare\n뒤 문장\n${code}\n:::lab unknown\n${code}`),
  ]);
  assert.deepEqual(diagnostics.errors, []);
  assert.equal(docs[0].html.match(/data-lab=/g).length, 1);
  assert.match(docs[0].html, /63\.4%/);
  assert.match(docs[0].plainText, /백 번이면/);
  assert.doesNotMatch(docs[0].plainText, /:::lab rare/);
  for (const invalid of ['__proto__', 'constructor', 'foo', '<img src=x>', '']) {
    const wiki = compileWiki([article(':::lab ' + invalid)]);
    assert.match(wiki.diagnostics.errors[0], /등록되지 않은 실험/);
    assert.doesNotMatch(wiki.docs[0].html, /<img|data-lab=/);
  }
});

test('every registered lab appears in a real article, with static output and conditional module loading', () => {
  const wiki = compileWiki(loadRawWikiFiles('content/wiki'), { publicDir: 'public' });
  assert.deepEqual(wiki.diagnostics.errors, []);
  const keys = new Set();
  for (const doc of wiki.docs) {
    for (const match of doc.html.matchAll(/data-lab="([^"]+)"/g)) keys.add(match[1]);
    const hasLab = doc.features.includes('lab');
    assert.equal(hasLab, doc.html.includes('data-lab='));
    assert.equal(renderLayout({ hasLab, contentHtml: doc.html }).includes('/assets/labs/start.js'), hasLab);
  }
  assert.deepEqual([...keys].sort(), Object.keys(labs).sort());
  const archive = renderDocsArchivePage(wiki);
  for (const feature of ['photo', 'lab', 'illustration'])
    assert.ok(archive.includes('data-feature="' + feature + '"'));
});

test('examples, initial values and every corner of each control range have finite results', () => {
  for (const [key, spec] of Object.entries(labs)) {
    const html = renderLab(key);
    assert.doesNotMatch(html, /NaN|Infinity|undefined|<script/, key);
    if (spec.sample || spec.render) continue;
    const ends = spec.fields.reduce(
      (sets, field) =>
        sets.flatMap((set) =>
          (field.type === 'color' ? ['#000000', '#ffffff'] : [field.min, field.max]).map((v) => [...set, v]),
        ),
      [[]],
    );
    for (const values of [defaults(spec), ...Object.values(spec.examples), ...ends]) {
      assert.equal(values.length, spec.fields.length, key);
      values.forEach((v, i) => {
        const field = spec.fields[i];
        if (field.type === 'color') return assert.match(v, /^#[a-f0-9]{6}$/);
        assert.ok(v >= field.min && v <= field.max, key);
        near((v - field.min) / field.step, Math.round((v - field.min) / field.step));
      });
      const { result, plot, note } = spec.draw(values);
      assert.ok(result && plot && note, key);
      assert.doesNotMatch(
        result + plot + note,
        /NaN|Infinity|undefined|(?:width|height)="-|width:\s*-/i,
        key,
      );
    }
  }
});

test('Seoul compares completed and lost homes for matching years and types only', () => {
  assert.deepEqual(annual.map((r) => r.year), Array.from({ length: 19 }, (_, i) => 2006 + i));
  assert.deepEqual(annual.map((r) => r.lost), [
    27295, 33483, 35043, 23647,
    12571, 22626, 19527, 20721, 21955, 25271, 42579, 47534, 33459, 32370, 30012, 33489, 17168, 16337, 13322,
  ]);
  assert.deepEqual(annual.map((r) => r.built), [
    58367, 51802, 78391, 39974,
    44567, 68248, 68302, 70495, 82774, 68158, 92812, 73883, 76043, 78592, 80879, 70243, 54660, 53056, 39555,
  ]);
  for (const row of annual) {
    assert.equal(row.changes.reduce((a, b) => a + b), row.built - row.lost);
  }
  assert.deepEqual(annual.at(-1).changes, [30688, 2678, -7133]);
  for (const key of ['seoul-housing', 'seoul-loss']) {
    const html = renderLab(key);
    assert.deepEqual([...html.matchAll(/data-year="(\d+)"/g)].map((m) => Number(m[1])),
      Array.from({ length: 25 }, (_, i) => 2006 + i));
    assert.match(html, /13,322/);
    assert.doesNotMatch(html, /66,900/);
  }
  const chart = renderLab('seoul-housing');
  assert.match(chart, /−7,133/);
  assert.match(chart, /\+26,233/);
  assert.equal(chart.match(/<polyline /g).length, 2);
});

test('Seoul separates sources and excludes transition years from mayoral averages', () => {
  assert.deepEqual(averages.map((p) => [p.era, p.start, p.end, p.built, p.lost, p.net]), [
    ['first', 2007, 2009, 56722, 30724, 25998],
    ['first', 2010, 2010, 44567, 12571, 31996],
    ['park', 2012, 2019, 76382, 30427, 45955],
    ['return', 2022, 2024, 49090, 15609, 33481],
  ]);
  for (const key of ['seoul-housing', 'seoul-loss']) {
    const html = renderLab(key);
    assert.deepEqual([...html.matchAll(/data-year="(\d+)" data-era="mixed"/g)].map((m) => Number(m[1])),
      [2006, 2011, 2020, 2021]);
    for (const p of averages) {
      for (let year = p.start; year <= p.end; year++) {
        assert.ok(html.includes(`data-year="${year}" data-era="${p.era}"`));
      }
      assert.ok(html.includes(p.name));
    }
  }
});

test('Seoul adds only November and December approvals after the October total', () => {
  assert.equal(throughOctober, 29622);
  assert.equal(approvals.reduce((n, r) => n + r.count, 0), 104);
  assert.deepEqual(['11', '12'].map((month) => approvals.filter((r) => r.date.startsWith(month))
    .reduce((n, r) => n + r.homes, 0)), [7155, 957]);
  const html = renderLab('seoul-housing');
  assert.match(html, /2026년 준공 잠정 37,734호/);
  assert.match(html, /잠실래미안아이파크/);
  assert.equal(html.match(/data-year="2026"[^]*?<\/button>/)[0].match(/<i /g).length, 2);
});

test('Seoul sums started projects once by move-in year, falling back to completion or inspection', () => {
  assert.equal(schedules.length, 90);
  assert.equal(new Set(schedules.map((s) => s.district)).size, 24);
  assert.equal(new Set(schedules.map((s) => s.district + s.name)).size, schedules.length);
  assert.ok(schedules.every((s) => s.start && s.source && s.homes > 0));
  assert.equal(forecast.reduce((n, r) => n + r.sites.length, 0), schedules.length);
  assert.deepEqual(forecast.map((r) => [r.year, r.sites.length, r.moveIn, r.other, r.scheduled]), [
    [2027, 27, 16644, 249, 16893], [2028, 28, 11254, 3221, 14475],
    [2029, 19, 6187, 8856, 15043], [2030, 16, 7918, 17444, 25362],
  ]);
  const site = (name) => schedules.find((s) => s.name === name);
  assert.equal(site('성동자이 리버뷰').year, 2027);
  assert.equal(site('서울원 아이파크').homes, 1856);
  assert.equal(site('서울대방 신혼희망타운').homes, 283);
  assert.equal(site('서울공릉 신혼희망타운').homes, 294);
  assert.ok(!site('넥시온 서초'));
  assert.equal(schedules.reduce((n, r) => n + r.homes, 0), 71773);
});

test('Seoul stops net changes with the last full pair and keeps 253-site plans off the citywide axis', () => {
  assert.equal(cohorts.reduce((n, r) => n + r.existing, 0), 222126);
  assert.equal(cohorts.reduce((n, r) => n + r.planned, 0), 309500);
  assert.ok(forecast.every((r) => r.lost === null && r.built === undefined));
  const chart = renderLab('seoul-housing');
  assert.match(chart, /2025년 준공 47,105호/);
  assert.doesNotMatch(chart, /약 −31,000|단순 차이|준공 추정|NaN|undefined/);
  for (const [, year, button] of chart.matchAll(/data-year="(202[5-9]|2030)"([^]*?)<\/button>/g)) {
    assert.match(button, /멸실 미공표/);
    assert.doesNotMatch(button, /철거 대상|sh-demolished|<em|차이/);
    if (year > 2025) assert.match(button, /sh-hatch/);
    if (year > 2026) assert.match(button, /sh-other/);
  }
  const lines = [...chart.matchAll(/<polyline points="([^"]+)"/g)];
  assert.deepEqual(lines.map((m) => m[1].split(' ').length), [4, 15]);
  assert.match(chart, /2030년 입주·준공 예정 25,362호/);
  assert.match(chart, /신속통합기획 253곳 · 착공 목표별 철거 대상/);
  const loss = renderLab('seoul-loss');
  assert.match(loss, /2030년 철거 대상 53,505가구/);
  assert.doesNotMatch(loss, /입주·준공 예정|성동자이 리버뷰|NaN|undefined/);
});

test('December starts match 24 unique June district records without adding them to planned losses', () => {
  assert.equal(startedSites.length, 24);
  assert.equal(new Set(startedSites.map((s) => s.code)).size, 24);
  assert.equal(startedSites.reduce((n, s) => n + s.existing, 0), 25827);
  assert.equal(startedSites.reduce((n, s) => n + s.started, 0), 30461);
  assert.equal(startedSites.find((s) => s.code === 2477).end, '2025-07');
  assert.match(renderLab('seoul-housing'), /기존 25,827가구/);
});

test('Seoul uses separate denominators for project counts, plans and starts', () => {
  assert.equal(regions.length, 5);
  for (const [key, north, south] of [
    ['sites', 262, 239], ['before', 185, 222], ['plan', 248, 309], ['gain', 63, 87], ['starts', 20152, 10309],
  ]) {
    const split = splitByRiver(key);
    assert.equal(split.north, north);
    assert.equal(split.south, south);
    near(split.share, 100 * north / (north + south));
  }
  assert.match(display('seoul-starts'), /2034~2035년.*178,000호/);
  assert.match(display('seoul-starts', [6]), /2036~2037년.*178,000호/);
});

test('identical rates can imply different estimated contributions', () => {
  near(allocation(100, 0, 0).rights, 6);
  near(allocation(120, 0, 0).rate, 1);
  near(allocation(100, 0, 20).rate, 1);
  near(allocation(120, 0, 0).rights, 6);
  near(allocation(100, 0, 20).rights, 5);
  near(allocation(100, 1, 0).rights, 720 / 101);
  assert.match(display('rights', [7, 100, 7]), /차액 0원/);
  assert.match(display('rights', [9, 100, 7]), /초과분/);
});

test('repayment schedules conserve principal, including zero interest', () => {
  for (const fixed of [false, true])
    for (const rate of [0, 0.1, 6, 12]) {
      const rows = loanSchedule(1200, rate, 12, fixed);
      near(
        rows.reduce((s, r) => s + r.principal, 0),
        1200,
      );
      near(rows.at(-1).balance, 0);
      if (!fixed) near(rows[0].payment, rows.at(-1).payment);
      if (!rate) near(rows[0].payment, 100);
      if (fixed && rate === 6) {
        near(rows[0].payment, 106);
        near(rows.at(-1).payment, 100.5);
        near(
          rows.reduce((s, r) => s + r.interest, 0),
          39,
        );
      }
    }
});

test('inverse solutions return to the requested point, with one solution on each boundary', () => {
  for (const [x, y, n] of [
    [0, 0, 0],
    [10, 0, 1],
    [30, 40, 1],
    [50, 1, 0],
    [-20, 30, 2],
    [12, -20, 2],
  ]) {
    const poses = solveArm(x, y);
    assert.equal(poses.length, n);
    for (const pose of poses) {
      const [, , a, b] = arm(...pose);
      near(a, x);
      near(b, y);
    }
  }
  for (const z of [0, 0.5, 1, 2]) near(displacement(0, z, 10), 1);
  near(displacement(0.1, 1, 10), 2 / Math.E);
  assert.ok(displacement(0.4, 0.5, 10) < 0);
  assert.ok(displacement(0.4, 2, 10) > displacement(0.4, 1, 10));
});

test('contrast uses raw luminance and probability handles endpoints', () => {
  near(luminance('#00ff00'), 0.7152);
  near(luminance('#ffffff'), 1);
  assert.match(display('contrast'), /미달/);
  assert.match(display('contrast', ['#767676', '#ffffff']), /충족/);
  near(atLeastOne(0.01, 100), 1 - 0.99 ** 100);
  near(atLeastOne(1, 0), 0);
  near(atLeastOne(1, 1), 1);
  assert.deepEqual(
    drawDice(3, () => 0.99),
    [0, 0, 0, 0, 0, 3],
  );
});

test('examples match the numbers printed in the articles', () => {
  const scenarios = [
    ['massing', [400, 5], '2,000㎡'],
    ['compound', [100, 10, 2], '차이 1만 원'],
    ['buying', [5, 5], '변화 0%'],
    ['exposure', [-10], '20만큼 줄인다'],
    ['ownership', [300, 500, 2000, 3000], '구매 450만 원 · 대여 600만 원'],
    ['dedupe', [7, 3], '중복 키 13개 생략 · 저자 쿼리 3회'],
    ['scanout', [100, 50], '5ms'],
    ['binary', [-7, 1], '저장값 -6'],
    ['backoff', [100, 5, 400], '1.5초 대기'],
    ['retries', [3, 3], '27회'],
    ['batch', [50, 20], '51회 → 4회'],
    ['funnel', [40, 50], '20%'],
    ['mix', [10], '1%p 상승'],
    ['weights', [120, 4], '60 GB · 약 55.88 GiB'],
    ['context', [3000, 3000], '최대 800토큰'],
    ['frame', [100, 20], '8ms'],
    ['moment', [30, 40, 30], '15cm · 토크 6 N·m'],
    ['angle', [36, 50], '39.6° · 폭 2.16m'],
    ['pyramid', [15], '45~49세'],
    ['dependency', [60, 20], '33.3명 · 고령 인구 비중 20%'],
    ['work', [5, 7, 2, 0.4], '8일 부족'],
    ['wait', [1], '4분 6초'],
    ['wait', [5], '2분 30초'],
    ['overflow', [7, 1], '저장값 -8'],
    ['cache', [8192, 1], '1 GiB'],
    ['cache', [32768, 16], '64 GiB'],
    ['bucket', [10, 2, 3], '16건'],
    ['rental', [3, 1.5, 0], 'B가 1,500원'],
    ['rental', [3, 1.5, 2], 'A가 500원'],
    ['shop', undefined, '334잔'],
    ['dough', undefined, '70%'],
    ['forward', undefined, '(-20, 30)'],
    ['gear', undefined, '28.8km'],
    ['bleed', undefined, '206 × 256mm'],
    ['pixels', undefined, '4,724픽셀'],
    ['leverage', [10, 10], '144'],
    ['recall', [5], '50% · 정밀도 80%'],
    ['criticalpath', [3, 2, 2], '총 5일'],
    ['cliff', [11, 12], '0개 확정'],
    ['cliff', [12, 12], '120개 확정'],
    ['espresso', [18, 36, 10], '20%'],
  ];
  for (const [name, values, expected] of scenarios) assert.ok(display(name, values).includes(expected), name);
});

test('a retry can issue another general-admission ticket without overselling', () => {
  assert.match(labs.booking.draw([1, 2]).result, /남은 표가 없어서/);
  assert.match(labs.booking.draw([2, 2]).result, /1장 더/);
  assert.match(labs.booking.draw([3, 5]).note, /0장, 요청 번호까지 확인하면 2장/);
  assert.match(labs.booking.draw([3, 1]).result, /두 방식 모두 한 장/);
});
