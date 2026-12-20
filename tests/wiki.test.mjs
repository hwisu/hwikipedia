import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { clientVersion } from '../scripts/build.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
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

test('standalone illustrations escape text and contribute alt and caption to search, without an image link', () => {
  const md = [
    '앞 문장.',
    '![파랑 & "주황" 우산](/images/wiki/accent-color.webp "강조색 (한 개) <눈에 띄는 이유>")',
    '뒤 문장.',
    '![한 장면](/images/wiki/scene-2.jpg)',
  ].join('\n');
  const { html, plainText } = renderMarkdown(md);
  assert.match(html, /<p>앞 문장\.<\/p>\s*<figure><img src="\/images\/wiki\/accent-color\.webp"/);
  assert.match(html, /alt="파랑 &amp; &quot;주황&quot; 우산" loading="lazy"/);
  assert.match(html, /<figcaption>강조색 \(한 개\) &lt;눈에 띄는 이유&gt;<\/figcaption><\/figure>/);
  assert.match(html, /<p>뒤 문장\.<\/p>\s*<figure><img [^>]+><\/figure>/);
  assert.doesNotMatch(html, /<a /);
  assert.equal(plainText, '앞 문장. 파랑 & "주황" 우산 강조색 (한 개) <눈에 띄는 이유> 뒤 문장. 한 장면');
});

test('only embeds local raster illustrations, including inline, and skips code examples', () => {
  for (const src of ['https://example.com/a.png', '/images/wiki/../a.png', '/images/wiki/a.svg', '//site/logo.jpg']) {
    const image = `![설명](${src})`;
    const { html } = renderMarkdown(`${image}\n\n문장 안 ${image}`);
    assert.doesNotMatch(html, /<img|<a /);
  }
  const calls = [];
  const image = '![설명](/images/wiki/example.png)';
  const { html } = renderMarkdown(['문장 안 ' + image, '```markdown', image, '```'].join('\n'), {
    onImage: ({ src }) => calls.push(src),
  });
  assert.deepEqual(calls, ['/images/wiki/example.png']);
  assert.match(html, /<p>문장 안 <img /);
  assert.ok(html.includes(image));
});

test('compileWiki reports missing files, unsupported paths and empty alt text by article', () => {
  const raw = `---
title: "그림"
summary: "그림 예시다."
category: "문화·출판"
created: "2026-12-20"
---
![설명](/images/wiki/not-found.webp)
![](https://example.com/img.png)
`;
  const { diagnostics } = compileWiki([{ slug: 'figure', raw }], { publicDir: 'tests' });
  assert.deepEqual(diagnostics.errors, [
    'figure.md: 그림 파일을 찾을 수 없습니다. public/images/wiki/not-found.webp',
    'figure.md: 그림 대체 텍스트가 비어 있습니다.',
    'figure.md: 지원하지 않는 그림 경로입니다. https://example.com/img.png',
  ]);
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
  assert.match(page, /data-graph-select[^>]*aria-label="분야 선택"/);
  assert.ok(page.includes('<option value="A &amp; B">A &amp; B (11)</option>'));
  assert.match(page, /data-graph-pair[^>]*aria-label="다른 분야와의 연결"/);
  assert.match(page, /data-graph-bridges/);
  assert.match(page, /data-graph-results/);
  assert.doesNotMatch(page, /data-graph-toggle-missing[^>]*checked/);
});

test('a changed nested module invalidates asset URLs throughout the layout', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-client-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, 'motion'));
  const file = path.join(dir, 'motion', 'scene.js');
  fs.writeFileSync(file, 'const n = 1;');
  const before = clientVersion(dir);
  assert.equal(clientVersion(dir), before);
  fs.writeFileSync(file, 'const n = 2;');
  const assetVersion = clientVersion(dir);
  assert.notEqual(assetVersion, before);
  const html = renderLayout({ assetVersion, hasMotion: true, hasLab: true, contentHtml: '', allSlugs: [] });
  const assets = [...html.matchAll(/(?:href|src)="(\/assets\/[^"]+)"/g)].map(m => m[1]);
  for (const name of ['app.js', 'graph.js', 'style.css', 'labs/start.js', 'motion/player.js']) {
    assert.ok(assets.includes(`/assets/${assetVersion}/${name}`));
  }
  assert.ok(assets.every(url => url.startsWith(`/assets/${assetVersion}/`)));
});

test('the header, favicon and home-screen icons work from nested wiki pages', () => {
  const html = renderLayout({ currentSlug: 'example', canonicalPath: '/w/example/', contentHtml: '', allSlugs: [] });
  const header = html.match(/<header class="site-header">([\s\S]+?)<\/header>/)[1];
  const mark = header.match(/class="brand-mark" src="([^"]+)"/)[1];
  assert.match(mark, /^\/favicon\.svg/);
  assert.ok(html.includes(`type="image/svg+xml" sizes="any" href="${mark}"`));
  for (const name of ['hwikipedia 홈', '문서 목록', '연결 그래프', '배경음악 한 장 더', '문서 검색', '임의 문서 열기', '다크/라이트 테마 전환',
    '앨범 닫기', '이전 곡', '재생', '다음 곡', '반복 방식', '재생 위치', '음량']) {
    assert.ok(header.includes(`aria-label="${name}"`));
  }

  const asset = (url) => fs.readFileSync(new URL('../public' + url, import.meta.url));
  const manifest = JSON.parse(asset(html.match(/rel="manifest" href="([^"]+)"/)[1]));
  assert.equal(manifest.short_name, 'hwikipedia');
  assert.equal(manifest.start_url, '/');
  assert.equal(manifest.display, 'standalone');
  const png = (src, size, opaque = false) => {
    const data = asset(src);
    assert.equal(data.toString('ascii', 1, 4), 'PNG');
    assert.equal(data.readUInt32BE(16), size);
    assert.equal(data.readUInt32BE(20), size);
    if (opaque) assert.equal(data[25], 2, 'full-bleed icons must be RGB without an alpha channel');
  };
  for (const [size, purpose] of [[192, 'any'], [512, 'any'], [512, 'maskable']]) {
    const icon = manifest.icons.find((i) => i.sizes === `${size}x${size}` && (i.purpose ?? 'any') === purpose);
    assert.equal(icon.type, 'image/png');
    png(icon.src, size, purpose === 'maskable');
  }
  png(html.match(/rel="apple-touch-icon"[^>]+href="([^"]+)"/)[1], 180, true);
});
