/**
 * Shared HTML5 shell for wiki h4o kim (Editorial Botanical Design)
 */

import { escapeAttr, escapeHtml } from '../lib/markdown.mjs';

const SITE_URL = 'https://wiki.h4o.kim';
const SITE_NAME = 'hwikipedia';
const DEFAULT_DESCRIPTION = '매일 알게 되는 걸 기록하는 노트';

/**
 * @param {{
 *   title?: string,
 *   description?: string,
 *   canonicalPath?: string,
 *   activeNav?: 'home' | 'docs' | 'graph' | '',
 *   currentSlug?: string,
 *   assetVersion?: string,
 *   hasMotion?: boolean,
 *   hasLab?: boolean,
 *   allSlugs: string[],
 *   isDev?: boolean,
 *   bodyClass?: string,
 *   contentHtml: string,
 * }} opts
 */
export function renderLayout(opts) {
  const assets = opts.assetVersion ? `/assets/${escapeAttr(opts.assetVersion)}` : '/assets';
  const pageTitle = opts.title ? `${opts.title} — ${SITE_NAME}` : `${SITE_NAME} — 매일 알게 되는 걸 기록하는 노트`;
  const description = opts.description || DEFAULT_DESCRIPTION;
  const canonicalPath = opts.canonicalPath || '/';
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const activeNav = opts.activeNav || '';
  const bodyClass = opts.bodyClass ? ` class="${escapeAttr(opts.bodyClass)}"` : '';

  const slugsJson = JSON.stringify(opts.allSlugs || []).replace(/</g, '\\u003c');
  const currentSlugJson = JSON.stringify(opts.currentSlug || '').replace(/</g, '\\u003c');

  const devScript = opts.isDev
    ? `<script>
      (function () {
        try {
          var es = new EventSource('/__live_reload');
          es.onmessage = function (e) { if (e.data === 'reload') window.location.reload(); };
        } catch (_) {}
      })();
    </script>`
    : '';

  return `<!DOCTYPE html>
<html lang="ko" data-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeAttr(description)}" />
  <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="icon" type="image/png" sizes="192x192" href="/icons/wiki-192.png" />
  <link rel="icon" type="image/svg+xml" sizes="any" href="/favicon.svg?v=2" />
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
  <meta name="apple-mobile-web-app-title" content="${SITE_NAME}" />
  <meta name="theme-color" content="#F8FBF6" />

  <meta property="og:type" content="${opts.currentSlug ? 'article' : 'website'}" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:title" content="${escapeAttr(opts.title || SITE_NAME)}" />
  <meta property="og:description" content="${escapeAttr(description)}" />
  <meta property="og:url" content="${escapeAttr(canonicalUrl)}" />
  <meta name="twitter:card" content="summary" />

  <script>
    (function () {
      try {
        var saved = localStorage.getItem('wiki-theme-mode');
        var theme = saved === 'dark' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        if (theme === 'dark') document.querySelector('meta[name="theme-color"]').content = '#0E1914';
      } catch (_) {}
    })();
  </script>

  <link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
  <link rel="stylesheet" href="${assets}/style.css" />
  ${opts.hasMotion ? `<link rel="stylesheet" href="${assets}/motion/style.css" /><script type="module" src="${assets}/motion/player.js"></script>` : ''}
  ${opts.hasLab ? `<link rel="stylesheet" href="${assets}/labs/style.css" /><script type="module" src="${assets}/labs/start.js"></script>` : ''}
</head>
<body${bodyClass}>
  <a href="#main-content" class="skip-link">본문으로 바로가기</a>

  <header class="site-header">
    <div class="header-inner">
      <div class="header-left">
        <a href="/" class="brand" aria-label="hwikipedia 홈">
          <img class="brand-mark" src="/favicon.svg?v=2" width="34" height="34" alt="" />
          <span class="brand-name">hwikipedia</span>
        </a>
        <nav class="main-nav" aria-label="주요 메뉴">
          <a href="/docs/" class="nav-link${activeNav === 'docs' ? ' is-active' : ''}" aria-label="문서 목록">문서<span> 목록</span></a>
          <a href="/graph/" class="nav-link${activeNav === 'graph' ? ' is-active' : ''}" aria-label="연결 그래프"><span>연결 </span>그래프</a>
        </nav>
      </div>

      <div class="header-actions">
        <button type="button" class="action-btn" id="bgm" aria-label="배경음악 한 장 더" popovertarget="album">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><ellipse cx="6" cy="18" rx="3" ry="2.6"/><ellipse cx="18" cy="16" rx="3" ry="2.6"/></svg>
          <span class="action-label">BGM</span>
        </button>
        <section id="album" popover aria-label="한 장 더 앨범">
          <div class="record-head">
            <div class="sleeve" aria-hidden="true"><span>한 장 더</span></div>
            <div><small>HWIKIPEDIA · VOL. 01</small>
              <div><strong>한 장 더</strong> <span>12곡 · 19분</span></div>
              <span>Google Flow Music</span>
            </div>
            <button popovertarget="album" aria-label="앨범 닫기">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
            </button>
          </div>
          <div class="deck">
            <div id="now" aria-live="polite"></div>
            <div class="timeline"><time>0:00</time><input type="range" aria-label="재생 위치" value="0" step="0.1" disabled><time>0:00</time></div>
            <div class="transport">
              <button id="prev" aria-label="이전 곡">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5h3v14H5zM19 5 8 12l11 7z"/></svg>
              </button>
              <button id="play" aria-label="재생">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path class="play-icon" d="M7 4v16l13-8z"/>
                  <path class="pause-icon" d="M6 4h4v16H6zM14 4h4v16h-4z"/>
                </svg>
              </button>
              <button id="next" aria-label="다음 곡">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 5h3v14h-3zM5 5l11 7-11 7z"/></svg>
              </button>
              <button id="repeat" aria-label="반복 방식">전체 반복</button>
              <input type="range" aria-label="음량" min="0" max="1" step="0.01" value="0.35">
            </div>
          </div>
          <div class="tracks"></div>
        </section>
        <button type="button" class="action-btn search-trigger" data-open-search aria-label="문서 검색">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span class="action-label">검색</span>
        </button>

        <button type="button" class="action-btn random-btn" data-random-doc aria-label="임의 문서 열기" title="임의 문서 열기">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          <span class="action-label-desktop">임의 문서</span>
        </button>

        <button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-label="다크/라이트 테마 전환" title="테마 전환">
          <svg class="theme-icon-light" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
          <svg class="theme-icon-dark" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        </button>
      </div>
    </div>
  </header>

  <main id="main-content" class="site-main">
    ${opts.contentHtml}
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <div class="footer-left">
        <span class="footer-brand">hwikipedia</span>
        <span class="footer-sep">·</span>
        <span>매일 알게 되는 걸 기록하는 노트</span>
      </div>
      <div class="footer-links">
        <a href="/">홈</a>
        <a href="/docs/">문서 목록</a>
        <a href="/graph/">연결 그래프</a>
      </div>
    </div>
  </footer>

  <!-- Search Modal -->
  <div id="search-modal" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="search-modal-title">
    <div class="modal-panel search-panel">
      <div class="search-input-row">
        <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        <h2 id="search-modal-title" class="sr-only">위키 문서 검색</h2>
        <input id="search-input" type="search" placeholder="키워드나 본문 내용 검색…" autocomplete="off" spellcheck="false" />
        <button type="button" class="modal-close-btn" data-close-modal aria-label="검색 닫기">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div id="search-results" class="search-results" role="listbox" aria-label="검색 결과"></div>
      <div class="search-footer">
        <span>화살표로 이동 · Enter로 열기 · Esc로 닫기</span>
      </div>
    </div>
  </div>

  <!-- Missing Seed Keyword Modal -->
  <div id="missing-modal" class="modal-backdrop" hidden role="dialog" aria-modal="true" aria-labelledby="missing-modal-title">
    <div class="modal-panel missing-panel">
      <div class="missing-header">
        <div>
          <span class="seed-badge"><span class="seed-dot" aria-hidden="true"></span>미작성 키워드</span>
          <h2 id="missing-modal-title" class="missing-title"></h2>
        </div>
        <button type="button" class="modal-close-btn" data-close-modal aria-label="닫기">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <p class="missing-desc">
        아직 작성되지 않은 문서입니다. 아래 문구를 복사해 AI에게 요청하면 바로 추가할 수 있습니다.
      </p>
      <div class="prompt-box">
        <span id="missing-prompt-text" class="prompt-phrase"></span>
        <button type="button" id="copy-prompt-btn" class="primary-btn-sm">문구 복사</button>
      </div>
      <div id="missing-mentions" class="missing-mentions"></div>
    </div>
  </div>

  <!-- Hover Preview Popover -->
  <aside id="hover-preview" class="hover-preview" hidden aria-live="polite"></aside>

  <script>
    window.__WIKI_SLUGS__ = ${slugsJson};
    window.__WIKI_CURRENT_SLUG__ = ${currentSlugJson};
  </script>
  <script src="${assets}/album.js" defer></script>
  <script src="${assets}/app.js" defer></script>
  <script src="${assets}/graph.js" defer></script>
  ${devScript}
</body>
</html>`;
}
