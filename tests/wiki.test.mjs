import assert from 'node:assert/strict';
import test from 'node:test';
import { renderGraphPage } from '../src/templates/pages.mjs';
import { parseFrontmatter } from '../src/lib/frontmatter.mjs';
import { renderMarkdown } from '../src/lib/markdown.mjs';
import { compileWiki, normalizeKey } from '../src/lib/wiki-core.mjs';

test('parseFrontmatter parses quotes, inline arrays, multiline lists, and CRLF/BOM', () => {
  const raw =
    '\uFEFF---\r\ntitle: "콘웨이의 법칙"\r\nsummary: \'조직 구조가 시스템을 닮는다\'\r\naliases: ["Conway\'s Law", "콘웨이 법칙"]\r\ncategory: 소프트웨어·조직\r\ntags:\r\n  - 아키텍처\r\n  - 조직문화\r\ncreated: 2026-12-16\r\nupdated: 2026-12-16\r\n---\r\n\r\n본문입니다.';
  const { data, content } = parseFrontmatter(raw);

  assert.equal(data.title, '콘웨이의 법칙');
  assert.equal(data.summary, '조직 구조가 시스템을 닮는다');
  assert.deepEqual(data.aliases, ["Conway's Law", '콘웨이 법칙']);
  assert.equal(data.category, '소프트웨어·조직');
  assert.deepEqual(data.tags, ['아키텍처', '조직문화']);
  assert.equal(content.trim(), '본문입니다.');
});

test('normalizeKey unifies macOS NFD and standard NFC Hangul strings', () => {
  const nfc = '제텔카스텐'.normalize('NFC');
  const nfd = '제텔카스텐'.normalize('NFD');
  assert.notEqual(nfc, nfd);
  assert.equal(normalizeKey(nfc), normalizeKey(nfd));
});

test('renderMarkdown preserves [[wikilinks]] inside inline code and fenced code blocks', () => {
  const md = [
    '일반 문장의 [[제텔카스텐]]은 링크가 되고 `[[코드안의링크]]`는 그대로 남는다.',
    '',
    '```markdown',
    '이 안의 [[펜스안의링크]]도 절대 변환되면 안 된다.',
    '```',
  ].join('\n');

  const resolvedCalls = [];
  const { html } = renderMarkdown(md, {
    resolveWikiLink: ({ rawTarget, displayText }) => {
      resolvedCalls.push(rawTarget);
      return `<a href="/w/test/">${displayText}</a>`;
    },
  });

  assert.deepEqual(resolvedCalls, ['제텔카스텐']);
  assert.match(html, /<code>\[\[코드안의링크\]\]<\/code>/);
  assert.match(html, /\[\[펜스안의링크\]\]/);
  assert.match(html, /<a href="\/w\/test\/">제텔카스텐<\/a>/);
});

test('renderMarkdown numbers headings hierarchically and renders editorial callouts & tables with wikilink pipes', () => {
  const md = [
    '## 개요',
    '',
    '> [!misconception] 흔한 착각',
    '> 무조건 쪼개기만 하면 [[인지 부하|인지적 부담]]이 줄어든다고 생각하기 쉽다.',
    '',
    '### 세부 사례',
    '',
    '| 개념 | 설명 |',
    '| --- | :--- |',
    '| [[제텔카스텐|메모 상자]] | 연결 중심 메모법 |',
  ].join('\n');

  const { html, toc } = renderMarkdown(md, {
    resolveWikiLink: ({ displayText }) => `<a class="wikilink">${displayText}</a>`,
  });

  assert.equal(toc.length, 2);
  assert.deepEqual(toc[0], { id: 's-1', number: '1.', text: '개요', depth: 2 });
  assert.deepEqual(toc[1], { id: 's-1-1', number: '1.1.', text: '세부 사례', depth: 3 });
  assert.match(html, /class="callout callout-misconception"/);
  assert.match(html, /흔한 착각/);
  assert.match(html, /<td><a class="wikilink">메모 상자<\/a><\/td>/);
  assert.match(html, /<td style="text-align:left">연결 중심 메모법<\/td>/);
});

test('compileWiki resolves aliases, NFD Hangul targets, contextual backlinks, and unresolved seeds', () => {
  const docA = {
    slug: 'conways-law',
    filename: 'conways-law.md',
    raw: `---
title: "콘웨이의 법칙"
summary: "조직의 소통 구조가 시스템 구조를 결정한다."
aliases: ["Conway's Law"]
category: "소프트웨어·조직"
tags: ["아키텍처"]
created: "2026-12-16"
updated: "2026-12-16"
---

## 개요

팀 구조가 복잡해지면 [[${'인지 부하'.normalize('NFD')}]]가 커지고 [[역 콘웨이 전략]]이 필요해진다.
`,
  };

  const docB = {
    slug: 'cognitive-load',
    filename: 'cognitive-load.md',
    raw: `---
title: "인지 부하"
summary: "작업 기억이 한 번에 감당할 수 있는 정보량에는 뚜렷한 한계가 있다."
aliases: ["Cognitive Load"]
category: "사고와 기억"
tags: ["기억"]
created: "2026-12-16"
updated: "2026-12-16"
---

## 개요

조직이 너무 얽혀 있으면 [[Conway's Law|콘웨이의 법칙]] 때문에 시스템 이해 난이도도 올라간다.
`,
  };

  const wiki = compileWiki([docA, docB]);

  assert.equal(wiki.diagnostics.errors.length, 0);
  assert.equal(wiki.diagnostics.orphanSlugs.length, 0);
  assert.equal(wiki.stats.docCount, 2);
  assert.equal(wiki.stats.edgeCount, 1);
  assert.equal(wiki.stats.missingCount, 1);
  assert.equal(wiki.missingKeywords[0].keyword, '역 콘웨이 전략');

  // Category pairs must ignore seeds and count reciprocal links just once.
  const { nodes, edges } = wiki.graphData;
  assert.deepEqual(nodes.find(n => n.id === 'conways-law').aliases, ["Conway's Law"]);
  assert.equal(edges.filter(e => !e.isMissingTarget).length, 1);
  assert.equal(edges.filter(e => e.isMissingTarget).length, 1);
  assert.equal(nodes.filter(n => !n.isMissing).length, 2);

  const cog = wiki.docBySlug.get('cognitive-load');
  assert.equal(cog.backlinks.length, 1);
  assert.equal(cog.backlinks[0].fromSlug, 'conways-law');
  assert.match(cog.backlinks[0].excerpt, /팀 구조가 복잡해지면/);

  const conway = wiki.docBySlug.get('conways-law');
  assert.equal(conway.backlinks.length, 1);
  assert.equal(conway.backlinks[0].fromSlug, 'cognitive-load');
  assert.match(conway.html, /data-missing-keyword="역 콘웨이 전략"/);
});

test('compileWiki does not warn about orphan status when wiki contains only the first document', () => {
  const firstDoc = {
    slug: 'bologna-book-fair',
    filename: 'bologna-book-fair.md',
    raw: `---
title: "볼로냐 도서전"
summary: "세계 최대 규모의 어린이·그림책 전문 B2B 박람회다."
aliases: ["BCBF"]
category: "문화·출판"
tags: ["도서전"]
created: "2026-12-16"
updated: "2026-12-16"
---

## 개요

매년 [[볼로냐 라가치상]]이 수여된다.
`,
  };

  const wiki = compileWiki([firstDoc]);
  assert.equal(wiki.diagnostics.errors.length, 0);
  assert.equal(wiki.diagnostics.warnings.length, 0);
  assert.equal(wiki.diagnostics.orphanSlugs.length, 0);
  assert.equal(wiki.stats.docCount, 1);
  assert.equal(wiki.stats.missingCount, 1);
});

test('graph explorer exposes category overview, document view and optional seeds', () => {
  const page = renderGraphPage({
    stats: { docCount: 11, edgeCount: 10, missingCount: 3 },
    categories: [{ name: 'A & B', count: 11 }],
  });
  assert.match(page, /data-graph-overview/);
  assert.match(page, /data-graph-all/);
  assert.match(page, /data-graph-category="A &amp; B"/);
  assert.match(page, /data-graph-bridges/);
  assert.match(page, /data-graph-results/);
  assert.doesNotMatch(page, /data-graph-toggle-missing[^>]*checked/);
});
