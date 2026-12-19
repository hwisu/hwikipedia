import test from 'node:test';
import assert from 'node:assert/strict';
import { compileWiki, loadRawWikiFiles } from '../src/lib/wiki-core.mjs';
import { renderDocsArchivePage } from '../src/templates/pages.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import { motions, motionFrame, renderMotion } from '../src/client/motion/index.js';
import { springState } from '../src/client/motion/mechanics.js';
import { feedback } from '../src/client/motion/robotics.js';
import { displacement } from '../src/client/physics.js';
const frame = (name, step) => motionFrame(motions[name], step);
const article = (body) => ({
  slug: 'motion-test',
  raw:
    '---\ntitle: "시험"\nsummary: "움직임 예시다."\ncategory: "AI·로보틱스"\ncreated: "2026-12-20"\n---\n' +
    body,
});

test('only registered motion directives outside code are active', () => {
  const { docs, diagnostics } = compileWiki([article('앞\n:::motion seat\n뒤\n~~~\n:::motion unknown\n~~~')]);
  assert.deepEqual(diagnostics.errors, []);
  assert.equal(docs[0].html.match(/data-motion=/g).length, 1);
  assert.ok(docs[0].plainText.includes(motions.seat.title));
  assert.doesNotMatch(docs[0].plainText, /:::motion seat/);
  for (const invalid of ['constructor', '__proto__', 'seat" autofocus', '<img src=x>', '']) {
    const wiki = compileWiki([article(':::motion ' + invalid)]);
    assert.match(wiki.diagnostics.errors[0], /등록되지 않은 모션/);
    assert.doesNotMatch(wiki.docs[0].html, /<img|data-motion=/);
  }
});

test('each diagram is embedded and discoverable, with an HTML transcript and conditional player', () => {
  const wiki = compileWiki(loadRawWikiFiles('content/wiki'), { publicDir: 'public' });
  assert.deepEqual(wiki.diagnostics.errors, []);
  const seen = new Set();
  for (const doc of wiki.docs) {
    const hasMotion = doc.features.includes('motion');
    assert.equal(hasMotion, doc.html.includes('data-motion='));
    assert.equal(
      renderLayout({ hasMotion, contentHtml: doc.html }).includes('/assets/motion/player.js'),
      hasMotion,
    );
    for (const [, key] of doc.html.matchAll(/data-motion="([^"]+)"/g)) {
      seen.add(key);
      const html = renderMotion(key);
      assert.ok(doc.html.includes(html));
      assert.ok(html.includes(frame(key, 0)));
      assert.match(html, /class="motion-controls" hidden/);
      for (const step of motions[key].steps) assert.ok(html.includes('<li>' + step + '</li>'));
    }
  }
  assert.deepEqual([...seen].sort(), Object.keys(motions).sort());
  assert.match(renderDocsArchivePage(wiki), /data-feature="motion"/);
});

test('motion states render deterministically when seeking in either direction', () => {
  for (const [key, spec] of Object.entries(motions)) {
    const last = spec.steps.length - 1;
    assert.equal(frame(key, -1), frame(key, 0));
    assert.equal(frame(key, last + 1), frame(key, last));
    const frames = [];
    for (let n = 0; n <= last * 20; n++) {
      const svg = frame(key, n / 20);
      assert.doesNotMatch(svg, /undefined|NaN|Infinity|(?:width|height|r)="-|<script|onload=/, key);
      if (n % 20 === 0) frames.push(svg);
    }
    assert.equal(new Set(frames).size, spec.steps.length, key);
    for (let i = last; i >= 0; i--) assert.equal(frame(key, i), frames[i]);
  }
});

test('waiting for a seat and retrying a committed purchase have different outcomes', () => {
  assert.match(frame('seat', 2), /잠금 대기/);
  assert.match(frame('seat', 3), /잠금 없음/);
  assert.match(frame('seat', 4), /준호 잠금/);
  assert.match(frame('seat', 5), /발권 1장/);
  assert.match(frame('seat', 5), /예약 거절/);
  for (const step of [1, 2, 3]) {
    const html = frame('reservation', step);
    assert.equal(html.match(/>R17</g).length, 2);
    assert.doesNotMatch(html, /R18/);
  }
  assert.match(frame('reservation', 2), /유실/);
  assert.equal(frame('reservation', 4).match(/R18/g).length, 1);
  assert.match(frame('reservation', 4), /R17 재확인/);
  assert.match(frame('delivery', 4), /1,000점/);
  assert.match(frame('version', 4), />5개</);
  assert.match(frame('cycle', 3), /교착 상태/);
  assert.doesNotMatch(frame('cycle', 4), /교착 상태/);
});

test('network, sensor and simulation examples agree with article numbers', () => {
  for (const [name, stage, text] of [
    ['buffer', 3.75, '37.5초 경과'],
    ['buffer', 3.75, '750장 대기'],
    ['buffer', 5, '1,000장 대기'],
    ['slowstart', 0, '4조각'],
    ['slowstart', 2, '8조각'],
    ['slowstart', 4, '16조각'],
    ['timestep', 4, '남은 시간 1ms'],
    ['sensor', 4, '20.0 ms  ·  이동 거리 4.00 cm'],
    ['gears', 3, '3.00바퀴'],
    ['torque', 1, '6.00 N·m'],
    ['torque', 3, '12.00 N·m'],
    ['pivot', 3, '31.42m'],
    ['joints', 4, '(-20, 30)'],
    ['elbows', 1, '2개'],
    ['elbows', 2, '1개'],
    ['elbows', 3, '도달 불가'],
    ['clearance', 2, '접촉'],
    ['clearance', 3, '겹침'],
    ['collision', 2, '충돌 발생'],
  ]) {
    assert.ok(frame(name, stage).includes(text), name + ': ' + text);
  }
  assert.equal(frame('tokens', 4).match(/>C</g).length, 1);
  assert.equal(frame('tokens', 4).match(/>B</g).length, 2);
});

test('spring velocity agrees with the displacement curve and delayed feedback overshoots', () => {
  const h = 1e-6;
  for (const t of [0, 0.11, 0.22, 0.33, 0.44]) {
    const v = (displacement(t + h, 0.2, 10) - displacement(t - h, 0.2, 10)) / (2 * h);
    assert.ok(Math.abs(v - springState(t).v) < 1e-8);
  }
  assert.ok(springState(0.11).x > 0 && springState(0.11).v < 0);
  assert.ok(springState(0.22).x < 0 && springState(0.22).v < 0);
  assert.ok(springState(0.44).x < 0 && springState(0.44).v > 0);
  assert.ok(feedback(0).every((v) => v < 1));
  assert.deepEqual(feedback(1).slice(0, 4), [0, 0.6, 1.2, 1.44]);
  assert.ok(feedback(1)[6] < 1);
});
