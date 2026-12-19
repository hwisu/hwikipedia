/**
 * Page templates for wiki h4o kim (Editorial Magazine Botanical Style):
 * - Home (/)
 * - Article (/w/<slug>/)
 * - Full Knowledge Graph (/graph/)
 * - All Docs Archive (/docs/)
 * - Custom 404 (/404.html)
 */

import { escapeAttr, escapeHtml } from '../lib/markdown.mjs';

function formatKoreanDate(isoDate) {
  const match = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return String(isoDate || '');
  return `${Number(match[1])}년 ${Number(match[2])}월 ${Number(match[3])}일`;
}

function formatShortDate(isoDate) {
  const match = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return String(isoDate || '');
  return `${match[1]}. ${Number(match[2])}. ${Number(match[3])}.`;
}

function renderCategoryChip(category) {
  return `<a href="/docs/?category=${encodeURIComponent(category)}" class="cat-badge">${escapeHtml(category)}</a>`;
}

function renderTagPill(tag) {
  return `<a href="/docs/?tag=${encodeURIComponent(tag)}" class="tag-pill">${escapeHtml(tag)}</a>`;
}

function renderDocCard(doc) {
  const connCount = doc.neighborCount ?? doc.degree;
  const connLabel =
    connCount > 0
      ? `연결된 문서 ${connCount}편`
      : doc.missingRefs.length > 0
      ? `미작성 링크 ${doc.missingRefs.length}개`
      : '새 문서';

  return `<article class="doc-card">
    <div class="doc-card-meta">
      <span class="cat-badge-static">${escapeHtml(doc.category)}</span>
      <time datetime="${escapeAttr(doc.updated)}">${escapeHtml(formatShortDate(doc.updated))}</time>
    </div>
    <h3 class="doc-card-title">
      <a href="/w/${encodeURIComponent(doc.slug)}/">${escapeHtml(doc.title)}</a>
    </h3>
    <p class="doc-card-summary">${escapeHtml(doc.summary)}</p>
    <div class="doc-card-footer">
      <span class="doc-card-links">${connLabel}</span>
      <a href="/w/${encodeURIComponent(doc.slug)}/" class="doc-card-more" aria-hidden="true" tabindex="-1">읽기 →</a>
    </div>
  </article>`;
}

/**
 * Home Page (/)
 */
export function renderHomePage(wiki) {
  const recentDocs = wiki.docs.slice(0, 6);
  const categoryCards = wiki.categories
    .map(
      (cat) => `<a href="/docs/?category=${encodeURIComponent(cat.name)}" class="category-card">
        <div class="category-card-top">
          <span class="category-card-name">${escapeHtml(cat.name)}</span>
          <span class="category-card-count">${cat.count}편</span>
        </div>
        <div class="category-card-preview">${cat.docs
          .slice(0, 3)
          .map((d) => escapeHtml(d.title))
          .join(' · ')}</div>
      </a>`
    )
    .join('');

  const seedCards =
    wiki.missingKeywords.length > 0
      ? wiki.missingKeywords
          .slice(0, 8)
          .map(
            (seed) => `<button type="button" class="seed-card wikilink-missing" data-missing-keyword="${escapeAttr(seed.keyword)}">
              <div class="seed-card-top">
                <span class="seed-card-name"><span class="seed-dot" aria-hidden="true"></span>${escapeHtml(seed.keyword)}</span>
                <span class="seed-card-count">${seed.count}곳에서 언급</span>
              </div>
              <div class="seed-card-from">${seed.mentionedIn
                .slice(0, 2)
                .map((m) => escapeHtml(m.title))
                .join(', ')}</div>
            </button>`
          )
          .join('')
      : `<p class="empty-hint">현재 언급된 모든 주제가 문서로 채워져 있습니다.</p>`;

  const categoryFilterButtons = wiki.categories
    .map(
      (cat) =>
        `<button type="button" class="graph-filter-chip" data-graph-category="${escapeAttr(cat.name)}"><span class="chip-dot" data-dot-cat="${escapeAttr(cat.name)}"></span>${escapeHtml(cat.name)}</button>`
    )
    .join('');

  return `<div class="container">
    <section class="hero">
      <div class="hero-banner">
        <div class="hero-copy">
          <p class="hero-eyebrow">hwikipedia</p>
          <h1 class="hero-title">매일 알게 되는 걸<br />기록하는 <span class="title-highlight">노트</span></h1>
          <p class="hero-sub">
            새로 알게 된 내용을 잊지 않게 정리하고, 관련 키워드끼리 연결해 둡니다.
          </p>

          <div class="hero-controls">
            <button type="button" class="hero-search-bar" data-open-search>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <span>키워드 검색…</span>
            </button>
            <div class="hero-quick-actions">
              <button type="button" class="primary-btn" data-random-doc>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                <span>임의 문서 열기</span>
              </button>
              <a href="/graph/" class="secondary-btn">연결 그래프</a>
              <a href="/docs/?feature=motion" class="ghost-btn">모션 그래픽</a>
              <a href="/docs/?feature=lab" class="ghost-btn">실험·계산</a>
              <a href="/docs/" class="ghost-btn">전체 문서</a>
            </div>
          </div>
        </div>

        <div class="hero-art" aria-hidden="true">
          <svg viewBox="0 0 340 240" fill="none" xmlns="http://www.w3.org/2000/svg" class="botanical-svg">
            <path d="M170 52L308 122L170 192L32 122L170 52Z" fill="#E4F3DB" stroke="#163F30" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M170 68L282 124L170 180L58 124L170 68Z" fill="#F7FBF4" stroke="#66B85B" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M114 96L226 152M226 96L114 152" stroke="#163F30" stroke-width="1.3" stroke-dasharray="5 5" opacity="0.58"/>
            <path d="M138 118L170 102L202 118V134L170 150L138 134V118Z" fill="#FFFFFF" stroke="#163F30" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="M170 102V150" stroke="#163F30" stroke-width="1.4"/>
            <path d="M148 119L164 111M148 126L164 118M192 119L176 111M192 126L176 118" stroke="#66B85B" stroke-width="1.5" stroke-linecap="round"/>
            <g>
              <line x1="94" y1="115" x2="94" y2="100" stroke="#163F30" stroke-width="1.9" stroke-linecap="round"/>
              <circle cx="94" cy="90" r="14" fill="#66B85B" stroke="#163F30" stroke-width="1.5"/>
              <circle cx="85" cy="94" r="9" fill="#8CD27E" stroke="#163F30" stroke-width="1.3"/>
            </g>
            <g>
              <line x1="248" y1="112" x2="248" y2="96" stroke="#163F30" stroke-width="1.9" stroke-linecap="round"/>
              <circle cx="248" cy="85" r="15" fill="#52A44D" stroke="#163F30" stroke-width="1.5"/>
              <circle cx="258" cy="91" r="9.5" fill="#7AC86D" stroke="#163F30" stroke-width="1.3"/>
            </g>
            <g>
              <line x1="170" y1="178" x2="170" y2="166" stroke="#163F30" stroke-width="1.7" stroke-linecap="round"/>
              <circle cx="170" cy="158" r="10.5" fill="#7AC86D" stroke="#163F30" stroke-width="1.4"/>
            </g>
            <path d="M214 142L234 132L244 137L224 147L214 142Z" fill="#D5EDC7" stroke="#163F30" stroke-width="1.3" stroke-linejoin="round"/>
            <path d="M100 137L116 129L126 134L110 142L100 137Z" fill="#D5EDC7" stroke="#163F30" stroke-width="1.3" stroke-linejoin="round"/>
            <path d="M62 62C102 34 166 24 226 42C258 51 278 44 294 34" stroke="#266B40" stroke-width="1.4" stroke-dasharray="6 8" stroke-linecap="round"/>
            <path d="M298 31L284 34L290 42L298 31Z" fill="#66B85B" stroke="#163F30" stroke-width="1.3" stroke-linejoin="round"/>
            <circle cx="114" cy="96" r="3.8" fill="#163F30"/>
            <circle cx="226" cy="96" r="3.8" fill="#66B85B" stroke="#163F30" stroke-width="1.3"/>
            <circle cx="226" cy="152" r="3.8" fill="#FFFFFF" stroke="#163F30" stroke-width="1.5"/>
            <circle cx="114" cy="152" r="3.8" fill="#66B85B" stroke="#163F30" stroke-width="1.3"/>
          </svg>
        </div>
      </div>

      <dl class="stats-strip" aria-label="위키 현황">
        <div class="stat-item">
          <dt>문서</dt>
          <dd>${wiki.stats.docCount}<span class="stat-unit">편</span></dd>
        </div>
        <div class="stat-item">
          <dt>연결</dt>
          <dd>${wiki.stats.edgeCount}<span class="stat-unit">개</span></dd>
        </div>
        <div class="stat-item">
          <dt>미작성 키워드</dt>
          <dd>${wiki.stats.missingCount}<span class="stat-unit">개</span></dd>
        </div>
        <div class="stat-item">
          <dt>분류</dt>
          <dd>${wiki.stats.categoryCount}<span class="stat-unit">개</span></dd>
        </div>
      </dl>
    </section>

    <section class="home-section">
      <div class="section-header">
        <div>
          <h2 class="section-title">연결 그래프</h2>
          <p class="section-sub">분야를 누르면 그 안의 문서들이 펼쳐집니다.</p>
        </div>
        <a href="/graph/" class="section-link">전체 화면으로 보기 ↗</a>
      </div>

      <div class="graph-card" data-wiki-graph-root data-graph-mode="global">
        <div class="graph-toolbar">
          <div class="graph-filter-row" role="group" aria-label="분류 필터">
            <button type="button" class="graph-filter-chip is-active" data-graph-overview>분야 지도</button>
            <button type="button" class="graph-filter-chip" data-graph-all>전체 문서</button>
            ${categoryFilterButtons}
          </div>
          <div class="graph-toolbar-right">
            <label class="toggle-check">
              <input type="checkbox" data-graph-toggle-missing />
              <span>미작성 포함</span>
            </label>
            <div class="zoom-group">
              <button type="button" class="zoom-btn" data-graph-zoom="in" aria-label="확대">+</button>
              <button type="button" class="zoom-btn" data-graph-zoom="out" aria-label="축소">−</button>
              <button type="button" class="zoom-btn" data-graph-zoom="reset" aria-label="초기화">↺</button>
            </div>
          </div>
        </div>
        <div class="graph-stage graph-stage-home">
          <canvas data-wiki-graph aria-label="연결 그래프"></canvas>
          <div class="graph-tooltip" data-graph-tooltip hidden></div>
        </div>
      </div>
    </section>

    <section class="home-section">
      <div class="section-header">
        <div>
          <h2 class="section-title">최근 문서</h2>
          <p class="section-sub">최근에 작성하거나 수정한 문서입니다.</p>
        </div>
        <a href="/docs/" class="section-link">전체 보기 →</a>
      </div>
      <div class="doc-grid">
        ${recentDocs.map(renderDocCard).join('')}
      </div>
    </section>

    <section class="home-section home-two-col">
      <div>
        <div class="section-header">
          <div>
            <h2 class="section-title">분류</h2>
            <p class="section-sub">주제별 문서 모음입니다.</p>
          </div>
        </div>
        <div class="category-grid">
          ${categoryCards}
        </div>
      </div>

      <div>
        <div class="section-header">
          <div>
            <h2 class="section-title">미작성 키워드</h2>
            <p class="section-sub">본문에 언급됐지만 아직 작성하지 않은 키워드입니다.</p>
          </div>
        </div>
        <div class="seed-grid">
          ${seedCards}
        </div>
      </div>
    </section>
  </div>`;
}

/**
 * Individual Wiki Article Page (/w/<slug>/)
 */
export function renderDocPage(doc) {
  const aliasesHtml =
    doc.aliases.length > 0
      ? `<p class="article-aliases">${doc.aliases.map((a) => `<span>${escapeHtml(a)}</span>`).join(' · ')}</p>`
      : '';

  const dateText =
    doc.created === doc.updated
      ? formatKoreanDate(doc.created)
      : `수정 ${formatKoreanDate(doc.updated)}`;

  const tagsHtml =
    doc.tags.length > 0
      ? `<div class="article-tags">${doc.tags.map(renderTagPill).join('')}</div>`
      : '';

  const tocListItems = doc.toc
    .map(
      (item) => `<li class="toc-item toc-depth-${item.depth}">
        <a href="#${escapeAttr(item.id)}"><span class="toc-num">${escapeHtml(item.number)}</span>${escapeHtml(item.text)}</a>
      </li>`
    )
    .join('');

  const mobileTocHtml =
    doc.toc.length > 0
      ? `<details class="toc-box toc-mobile">
          <summary class="toc-heading">목차</summary>
          <ol class="toc-list">${tocListItems}</ol>
        </details>`
      : '';

  const desktopTocHtml =
    doc.toc.length > 0
      ? `<nav class="rail-toc" aria-label="문서 목차">
          <div class="rail-heading">목차</div>
          <ol class="toc-list">${tocListItems}</ol>
        </nav>`
      : '';

  const outgoingChips =
    doc.outgoing.length > 0
      ? doc.outgoing
          .map(
            (o) =>
              `<a href="/w/${encodeURIComponent(o.slug)}/" class="conn-chip wikilink" data-wiki-slug="${escapeAttr(o.slug)}">${escapeHtml(o.title)}</a>`
          )
          .join('')
      : '';

  const outgoingGroupHtml = outgoingChips
    ? `<div class="conn-group">
        <div class="conn-label">함께 연결된 문서</div>
        <div class="conn-chips">${outgoingChips}</div>
      </div>`
    : '';

  const missingChips =
    doc.missingRefs.length > 0
      ? `<div class="conn-group">
          <div class="conn-label">미작성 키워드</div>
          <div class="conn-chips">
            ${doc.missingRefs
              .map(
                (kw) =>
                  `<button type="button" class="conn-chip conn-chip-missing wikilink-missing" data-missing-keyword="${escapeAttr(kw)}"><span class="seed-dot" aria-hidden="true"></span>${escapeHtml(kw)}</button>`
              )
              .join('')}
          </div>
        </div>`
      : '';

  const backlinksHtml =
    doc.backlinks.length > 0
      ? `<div class="backlinks-list">
          ${doc.backlinks
            .map(
              (bl) => `<a href="/w/${encodeURIComponent(bl.fromSlug)}/" class="backlink-card">
                <div class="backlink-card-head">
                  <span class="backlink-title">${escapeHtml(bl.fromTitle)}</span>
                  <span class="cat-badge-static">${escapeHtml(bl.fromCategory)}</span>
                </div>
                <p class="backlink-excerpt">“${escapeHtml(bl.excerpt)}”</p>
              </a>`
            )
            .join('')}
        </div>`
      : `<p class="empty-hint">아직 이 문서를 언급한 다른 글이 없습니다.</p>`;

  const connCount = doc.neighborCount ?? doc.degree;
  const railSummary =
    connCount > 0
      ? `연결된 문서 ${connCount}편${doc.missingRefs.length > 0 ? ` · 미작성 ${doc.missingRefs.length}개` : ''}`
      : doc.missingRefs.length > 0
      ? `미작성 키워드 ${doc.missingRefs.length}개`
      : '연결 없음';

  return `<div class="article-shell">
    <article class="article-main">
      <div class="article-kicker-row">
        ${renderCategoryChip(doc.category)}
        <span class="article-date-inline"><time datetime="${escapeAttr(doc.updated)}">${escapeHtml(dateText)}</time> · 약 ${doc.readingMinutes}분</span>
      </div>

      <header class="article-header">
        <h1 class="article-title">${escapeHtml(doc.title)}</h1>
        ${aliasesHtml}
      </header>

      <p class="article-lead">${escapeHtml(doc.summary)}</p>

      ${mobileTocHtml}

      <div class="prose">
        ${doc.html}
      </div>

      ${tagsHtml ? `<div class="article-footer-tags"><span class="footer-tags-label">태그</span>${tagsHtml}</div>` : ''}

      <!-- Mobile Local Graph -->
      <section class="mobile-graph-section">
        <div class="section-header-compact">
          <h2>연결 그래프</h2>
          <a href="/graph/?focus=${encodeURIComponent(doc.slug)}" class="section-link">전체 보기 ↗</a>
        </div>
        <div class="graph-card" data-wiki-graph-root data-graph-mode="local" data-focus-slug="${escapeAttr(doc.slug)}">
          <div class="graph-stage graph-stage-local">
            <canvas data-wiki-graph aria-label="${escapeAttr(doc.title)} 연결 그래프"></canvas>
            <div class="graph-tooltip" data-graph-tooltip hidden></div>
          </div>
        </div>
      </section>

      <section class="connections-section" aria-label="연결된 문서">
        <h2 class="connections-title">연결된 문서</h2>

        <div class="backlinks-block">
          <h3 class="connections-sub">이 문서를 언급한 글</h3>
          ${backlinksHtml}
        </div>

        ${
          outgoingGroupHtml || missingChips
            ? `<div class="outgoing-block">
                ${outgoingGroupHtml}
                ${missingChips}
              </div>`
            : ''
        }
      </section>
    </article>

    <aside class="article-rail" aria-label="문서 목차 및 연결 그래프">
      ${desktopTocHtml}

      <div class="rail-graph-panel">
        <div class="rail-graph-head">
          <span class="rail-heading">연결 그래프</span>
          <a href="/graph/?focus=${encodeURIComponent(doc.slug)}" class="rail-expand-link" title="전체 그래프에서 보기">전체 ↗</a>
        </div>
        <div class="rail-graph-wrap" data-wiki-graph-root data-graph-mode="local" data-focus-slug="${escapeAttr(doc.slug)}">
          <div class="graph-stage graph-stage-rail">
            <canvas data-wiki-graph aria-label="${escapeAttr(doc.title)} 주변 연결 그래프"></canvas>
            <div class="graph-tooltip" data-graph-tooltip hidden></div>
          </div>
        </div>
        <div class="rail-caption">${railSummary}</div>
      </div>
    </aside>
  </div>`;
}

/**
 * Full-Screen Knowledge Graph Explorer (/graph/)
 */
export function renderGraphPage(wiki) {
  const categoryButtons = wiki.categories
    .map(
      (cat) =>
        `<button type="button" class="graph-filter-chip" data-graph-category="${escapeAttr(cat.name)}"><span class="chip-dot" data-dot-cat="${escapeAttr(cat.name)}"></span>${escapeHtml(cat.name)} <small>${cat.count}</small></button>`
    )
    .join('');

  return `<div class="graph-page-shell" data-wiki-graph-root data-graph-mode="global" data-graph-fullscreen="true">
    <div class="graph-explorer-bar">
      <div class="graph-explorer-title">
        <h1>연결 그래프</h1>
        <span class="graph-explorer-counts">문서 ${wiki.stats.docCount}편 · 연결 ${wiki.stats.edgeCount}개 · 미작성 ${wiki.stats.missingCount}개</span>
      </div>

      <div class="graph-explorer-controls">
        <div class="graph-search-wrap">
          <input type="search" class="graph-node-search" data-graph-search placeholder="문서 찾기" aria-label="그래프에서 문서 검색" autocomplete="off" />
          <div data-graph-results class="graph-results" hidden></div>
        </div>
        <label class="toggle-check">
          <input type="checkbox" data-graph-toggle-missing />
          <span>미작성 포함</span>
        </label>
        <div class="zoom-group">
          <button type="button" class="zoom-btn" data-graph-zoom="in" aria-label="확대">+</button>
          <button type="button" class="zoom-btn" data-graph-zoom="out" aria-label="축소">−</button>
          <button type="button" class="zoom-btn" data-graph-zoom="reset" aria-label="초기화">↺</button>
        </div>
      </div>
    </div>

    <div class="graph-filter-bar" role="group" aria-label="분류 필터">
      <button type="button" class="graph-filter-chip is-active" data-graph-overview>분야 지도</button>
      <button type="button" class="graph-filter-chip" data-graph-all>전체 문서</button>
      ${categoryButtons}
    </div>

    <div class="graph-bridges" data-graph-bridges role="group" aria-label="다른 분야와의 연결" hidden></div>
    <div class="graph-stage graph-stage-full">
      <canvas data-wiki-graph aria-label="전체 연결 그래프"></canvas>
      <div class="graph-tooltip" data-graph-tooltip hidden></div>
      <div class="graph-inspector" data-graph-inspector hidden></div>
      <div class="graph-help-hint">원이 클수록 문서가 많고, 선이 굵을수록 분야 간 연결이 많습니다.</div>
    </div>
  </div>`;
}

/**
 * All Documents Archive & Tags (/docs/)
 */
export function renderDocsArchivePage(wiki) {
  const kinds = { motion: '모션 그래픽', lab: '실험·계산', photo: '사진·도판', illustration: '삽화' };
  const extras = Object.entries(kinds).map(([key, name]) => {
    const count = wiki.docs.filter(doc => doc.features.includes(key)).length;
    return count ? `<button type="button" class="filter-tab" data-feature="${key}" data-label="${name}" aria-pressed="false">${name} (${count})</button>` : '';
  }).join('');
  const categoryTabs = [
    `<button type="button" class="filter-tab is-active" data-archive-category="">전체 (${wiki.docs.length})</button>`,
    ...wiki.categories.map(
      (cat) =>
        `<button type="button" class="filter-tab" data-archive-category="${escapeAttr(cat.name)}">${escapeHtml(cat.name)} (${cat.count})</button>`
    ),
  ].join('');

  const tagPills = wiki.tags
    .map(
      (t) =>
        `<button type="button" class="archive-tag-btn" data-archive-tag="${escapeAttr(t.name)}">${escapeHtml(t.name)} <span>${t.count}</span></button>`
    )
    .join('');

  const rowsHtml = wiki.docs
    .map(
      (doc) => `<article class="archive-item"
        data-features="${doc.features.join(' ')}"
        data-category="${escapeAttr(doc.category)}"
        data-tags="${escapeAttr(doc.tags.join('|'))}"
        data-title="${escapeAttr(doc.title)}"
        data-updated="${escapeAttr(doc.updated)}"
        data-degree="${doc.degree}"
        data-search="${escapeAttr(`${doc.title} ${doc.aliases.join(' ')} ${doc.summary} ${doc.tags.join(' ')} ${doc.category}`.toLowerCase())}">
        <div class="archive-item-main">
          <div class="archive-item-top">
            <span class="cat-badge-static">${escapeHtml(doc.category)}</span>
            <time datetime="${escapeAttr(doc.updated)}">${escapeHtml(formatShortDate(doc.updated))}</time>
            <span class="archive-degree">연결 ${doc.neighborCount ?? doc.degree}편</span>
          </div>
          <h2 class="archive-item-title"><a href="/w/${encodeURIComponent(doc.slug)}/">${escapeHtml(doc.title)}</a></h2>
          <p class="archive-item-summary">${escapeHtml(doc.summary)}</p>
          <div class="archive-item-tags">
            ${doc.features.map(key => `<span class="card-tag feature-label">${kinds[key]}</span>`).join('')}
            ${doc.tags.map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join('')}
          </div>
        </div>
      </article>`
    )
    .join('');

  const seedSection =
    wiki.missingKeywords.length > 0
      ? `<section class="archive-seeds">
          <h2 class="section-title">미작성 키워드 (${wiki.missingKeywords.length})</h2>
          <p class="section-sub">본문에 링크만 걸어둔 미작성 항목입니다. 클릭하면 추가 요청 문구를 복사할 수 있습니다.</p>
          <div class="seed-grid seed-grid-wide">
            ${wiki.missingKeywords
              .map(
                (seed) => `<button type="button" class="seed-card wikilink-missing" data-missing-keyword="${escapeAttr(seed.keyword)}">
                  <div class="seed-card-top">
                    <span class="seed-card-name"><span class="seed-dot" aria-hidden="true"></span>${escapeHtml(seed.keyword)}</span>
                    <span class="seed-card-count">${seed.count}곳 언급</span>
                  </div>
                  <div class="seed-card-from">${seed.mentionedIn.map((m) => escapeHtml(m.title)).join(', ')}</div>
                </button>`
              )
              .join('')}
          </div>
        </section>`
      : '';

  return `<div class="container archive-page" data-archive-root>
    <header class="archive-header">
      <h1>문서 목록</h1>
      <p>총 ${wiki.docs.length}편의 문서가 기록되어 있습니다.</p>
    </header>

    <div class="archive-controls">
      <div class="filter-tabs archive-features" role="group" aria-label="본문 자료">
        ${extras}
        <button type="button" class="clear-filter-btn" data-archive-clear hidden>필터 초기화</button>
      </div>
      <div class="filter-tabs" role="tablist" aria-label="분류 필터">
        ${categoryTabs}
      </div>

      <div class="archive-subbar">
        <input type="search" class="archive-filter-input" data-archive-query placeholder="목록 내 검색…" aria-label="문서 목록 필터" />
        <div class="sort-group" role="group" aria-label="정렬">
          <button type="button" class="sort-btn is-active" data-archive-sort="updated">최신순</button>
          <button type="button" class="sort-btn" data-archive-sort="title">가나다순</button>
          <button type="button" class="sort-btn" data-archive-sort="degree">연결 많은 순</button>
        </div>
      </div>

      <details class="archive-tag-list">
        <summary>태그로 좁히기 <span data-chosen-tag></span></summary>
        <input type="search" class="archive-filter-input" data-tag-search placeholder="태그 검색…" aria-label="태그 검색" />
        <div class="archive-tags-row" aria-label="태그 필터">${tagPills}</div>
      </details>
    </div>

    <div class="archive-status" data-archive-status role="status">총 ${wiki.docs.length}편</div>

    <div class="archive-list" data-archive-list>
      ${rowsHtml}
    </div>

    ${seedSection}
  </div>`;
}

/**
 * Custom 404 Page
 */
export function render404Page() {
  return `<div class="container not-found-page">
    <p class="hero-eyebrow" style="justify-content:center;">404</p>
    <h1>문서를 찾을 수 없습니다</h1>
    <p>주소가 잘못되었거나 아직 작성되지 않은 문서입니다.</p>
    <div class="hero-quick-actions" style="justify-content:center; margin-top: 1.5rem;">
      <button type="button" class="primary-btn" data-open-search>검색</button>
      <button type="button" class="secondary-btn" data-random-doc>임의 문서 열기</button>
      <a href="/" class="ghost-btn">홈으로</a>
    </div>
  </div>`;
}
