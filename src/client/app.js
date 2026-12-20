/**
 * wiki.h4o.kim client runtime:
 * - Theme toggle (dark / light)
 * - Random memory recall jump
 * - Cmd+K / Ctrl+K / '/' instant full-text Korean search modal
 * - [[WikiLink]] 180ms hover preview popover
 * - Missing seed keyword modal with one-click AI prompt copy
 * - /docs/ archive instant filtering & sorting
 */

(function () {
  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // -------------------------------------------------------------------------
  // 1. Theme Toggle
  // -------------------------------------------------------------------------
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      document.querySelector('meta[name="theme-color"]').content = next === 'dark' ? '#0E1914' : '#F8FBF6';
      try {
        localStorage.setItem('wiki-theme-mode', next);
      } catch (_) {}
    });
  });

  // -------------------------------------------------------------------------
  // 2. Random Document Recall Jump
  // -------------------------------------------------------------------------
  document.querySelectorAll('[data-random-doc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slugs = Array.isArray(window.__WIKI_SLUGS__) ? window.__WIKI_SLUGS__ : [];
      if (slugs.length === 0) return;
      const current = window.__WIKI_CURRENT_SLUG__ || '';
      const candidates = slugs.length > 1 ? slugs.filter((s) => s !== current) : slugs;
      const pick = candidates[Math.floor(Math.random() * candidates.length)];
      window.location.href = `/w/${encodeURIComponent(pick)}/`;
    });
  });

  // -------------------------------------------------------------------------
  // 3. Shared Data Fetchers (Cached)
  // -------------------------------------------------------------------------
  let searchCachePromise = null;
  function getSearchData() {
    if (!searchCachePromise) {
      searchCachePromise = fetch('/api/search.json').then((r) => r.json());
    }
    return searchCachePromise;
  }

  let previewsCachePromise = null;
  function getPreviewsData() {
    if (!previewsCachePromise) {
      previewsCachePromise = fetch('/api/previews.json').then((r) => r.json());
    }
    return previewsCachePromise;
  }

  function getGraphData() {
    if (!window.__WIKI_GRAPH_CACHE__) {
      window.__WIKI_GRAPH_CACHE__ = fetch('/api/graph.json').then((r) => r.json());
    }
    return window.__WIKI_GRAPH_CACHE__;
  }

  // -------------------------------------------------------------------------
  // 4. Search Modal (Cmd+K / Ctrl+K / '/')
  // -------------------------------------------------------------------------
  const searchModal = document.getElementById('search-modal');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  let selectedIdx = 0;
  let currentItems = [];

  function openSearch() {
    if (!searchModal || !searchInput) return;
    closeMissingModal();
    searchModal.hidden = false;
    searchInput.value = '';
    searchInput.focus();
    runSearch('');
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.hidden = true;
  }

  function highlightTerms(text, tokens) {
    let out = esc(text);
    for (const token of tokens) {
      if (!token) continue;
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
    }
    return out;
  }

  function extractSnippet(body, tokens) {
    if (!body) return '';
    const lower = body.toLowerCase();
    let bestPos = -1;
    for (const t of tokens) {
      const idx = lower.indexOf(t);
      if (idx !== -1 && (bestPos === -1 || idx < bestPos)) {
        bestPos = idx;
      }
    }
    if (bestPos === -1) {
      return body.slice(0, 110) + (body.length > 110 ? '…' : '');
    }
    const start = Math.max(0, bestPos - 36);
    const end = Math.min(body.length, bestPos + 96);
    return (start > 0 ? '…' : '') + body.slice(start, end) + (end < body.length ? '…' : '');
  }

  async function runSearch(rawQuery) {
    if (!searchResults) return;
    const data = await getSearchData();
    const query = rawQuery.normalize('NFC').trim().toLowerCase();
    const tokens = query ? query.split(/\s+/).filter(Boolean) : [];

    let matchedDocs = [];
    let matchedMissing = [];

    if (tokens.length === 0) {
      matchedDocs = data.docs.slice(0, 8).map((doc) => ({
        doc,
        score: 1,
        snippet: doc.summary,
      }));
      matchedMissing = data.missing.slice(0, 4);
    } else {
      for (const doc of data.docs) {
        const titleL = doc.title.toLowerCase();
        const aliasL = (doc.aliases || []).map((a) => a.toLowerCase());
        const tagsL = (doc.tags || []).map((t) => t.toLowerCase());
        const catL = (doc.category || '').toLowerCase();
        const headingsL = (doc.headings || []).map((h) => h.text.toLowerCase());
        const summaryL = (doc.summary || '').toLowerCase();
        const bodyL = (doc.bodyPlain || '').toLowerCase();

        const haystack = [titleL, ...aliasL, ...tagsL, catL, ...headingsL, summaryL, bodyL].join(' ');
        if (!tokens.every((t) => haystack.includes(t))) continue;

        let score = 0;
        let matchedHeading = null;
        for (const t of tokens) {
          if (titleL === t) score += 120;
          else if (titleL.startsWith(t)) score += 90;
          else if (titleL.includes(t)) score += 65;

          if (aliasL.some((a) => a === t)) score += 100;
          else if (aliasL.some((a) => a.includes(t))) score += 55;

          if (tagsL.some((tag) => tag.includes(t))) score += 45;
          if (catL.includes(t)) score += 35;

          const h = (doc.headings || []).find((item) => item.text.toLowerCase().includes(t));
          if (h) {
            score += 30;
            if (!matchedHeading) matchedHeading = `${h.number} ${h.text}`;
          }
          if (summaryL.includes(t)) score += 25;
          if (bodyL.includes(t)) score += 15;
        }

        const snippet =
          tokens.some((t) => summaryL.includes(t))
            ? doc.summary
            : matchedHeading
            ? `목차: ${matchedHeading} — ${extractSnippet(doc.bodyPlain, tokens)}`
            : extractSnippet(doc.bodyPlain, tokens);

        matchedDocs.push({ doc, score, snippet });
      }

      matchedDocs.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title, 'ko'));
      matchedMissing = data.missing.filter((m) =>
        tokens.every((t) => m.keyword.toLowerCase().includes(t))
      );
    }

    currentItems = [];
    const parts = [];

    if (matchedDocs.length > 0) {
      parts.push(`<div class="search-group-label">${tokens.length ? `문서 (${matchedDocs.length})` : '최근 문서'}</div>`);
      for (const item of matchedDocs.slice(0, 10)) {
        const idx = currentItems.length;
        currentItems.push({ type: 'doc', href: `/w/${encodeURIComponent(item.doc.slug)}/` });
        parts.push(
          `<a href="/w/${encodeURIComponent(item.doc.slug)}/" class="search-result-item${idx === 0 ? ' is-selected' : ''}" data-search-idx="${idx}" role="option">
            <div class="search-result-head">
              <span class="search-result-title">${highlightTerms(item.doc.title, tokens)}</span>
              <span class="cat-badge-static">${esc(item.doc.category)}</span>
            </div>
            <div class="search-result-snippet">${highlightTerms(item.snippet, tokens)}</div>
          </a>`
        );
      }
    }

    if (matchedMissing.length > 0) {
      parts.push(`<div class="search-group-label">미작성 키워드 (${matchedMissing.length})</div>`);
      for (const seed of matchedMissing.slice(0, 5)) {
        const idx = currentItems.length;
        currentItems.push({ type: 'missing', keyword: seed.keyword });
        parts.push(
          `<button type="button" class="search-result-item${idx === 0 ? ' is-selected' : ''}" data-search-idx="${idx}" data-missing-keyword="${esc(seed.keyword)}" role="option">
            <div class="search-result-head">
              <span class="search-result-title"><span class="seed-dot" aria-hidden="true"></span>${highlightTerms(seed.keyword, tokens)}</span>
              <span class="seed-card-count">${seed.count}곳 언급</span>
            </div>
            <div class="search-result-snippet">클릭하여 추가 요청 문구 보기</div>
          </button>`
        );
      }
    }

    if (parts.length === 0) {
      parts.push(
        `<div class="search-empty">‘${esc(rawQuery)}’에 해당하는 문서가 없습니다.</div>`
      );
    }

    searchResults.innerHTML = parts.join('');
    selectedIdx = 0;
  }

  function updateSearchSelection(nextIdx) {
    if (currentItems.length === 0 || !searchResults) return;
    selectedIdx = (nextIdx + currentItems.length) % currentItems.length;
    searchResults.querySelectorAll('[data-search-idx]').forEach((el) => {
      const idx = Number(el.getAttribute('data-search-idx'));
      el.classList.toggle('is-selected', idx === selectedIdx);
      if (idx === selectedIdx) {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  document.querySelectorAll('[data-open-search]').forEach((btn) => {
    btn.addEventListener('click', openSearch);
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      runSearch(e.target.value);
    });
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        updateSearchSelection(selectedIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        updateSearchSelection(selectedIdx - 1);
      } else if (e.key === 'Enter') {
        const chosen = currentItems[selectedIdx];
        if (!chosen) return;
        e.preventDefault();
        closeSearch();
        if (chosen.type === 'doc') {
          window.location.href = chosen.href;
        } else if (chosen.type === 'missing') {
          window.openMissingKeywordModal(chosen.keyword);
        }
      }
    });
  }

  // Global keyboard shortcuts: Cmd+K, Ctrl+K, '/', Escape
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal && !searchModal.hidden) closeSearch();
      else openSearch();
      return;
    }

    const tag = document.activeElement?.tagName;
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;

    if (e.key === '/' && !isTyping && (!searchModal || searchModal.hidden)) {
      e.preventDefault();
      openSearch();
      return;
    }

    if (e.key === 'Escape') {
      closeSearch();
      closeMissingModal();
      hideHoverPreview();
    }
  });

  // -------------------------------------------------------------------------
  // 5. Missing Seed Keyword Modal
  // -------------------------------------------------------------------------
  const missingModal = document.getElementById('missing-modal');
  const missingTitle = document.getElementById('missing-modal-title');
  const missingPromptText = document.getElementById('missing-prompt-text');
  const missingMentions = document.getElementById('missing-mentions');
  const copyPromptBtn = document.getElementById('copy-prompt-btn');

  function closeMissingModal() {
    if (missingModal) missingModal.hidden = true;
  }

  async function openMissingKeywordModal(keyword) {
    if (!missingModal || !missingTitle || !missingPromptText || !missingMentions) return;
    closeSearch();
    hideHoverPreview();

    const promptStr = `"${keyword}" 위키 문서 추가해줘`;
    missingTitle.textContent = keyword;
    missingPromptText.textContent = promptStr;
    if (copyPromptBtn) copyPromptBtn.textContent = '문구 복사';
    missingMentions.innerHTML = '<p class="empty-hint">언급된 글을 불러오는 중…</p>';
    missingModal.hidden = false;

    try {
      const graphData = await getGraphData();
      const details = graphData.missingDetails?.[keyword];
      if (details && details.mentionedIn && details.mentionedIn.length > 0) {
        missingMentions.innerHTML = `
          <h3>이 키워드가 언급된 문서 (${details.mentionedIn.length})</h3>
          ${details.mentionedIn
            .map(
              (ref) => `<a href="/w/${encodeURIComponent(ref.slug)}/" class="missing-mention-link">
                <div class="missing-mention-title">${esc(ref.title)}</div>
                <p class="missing-mention-excerpt">“${esc(ref.excerpt)}”</p>
              </a>`
            )
            .join('')}
        `;
      } else {
        missingMentions.innerHTML = '';
      }
    } catch (_) {
      missingMentions.innerHTML = '';
    }
  }

  window.openMissingKeywordModal = openMissingKeywordModal;

  if (copyPromptBtn && missingPromptText) {
    copyPromptBtn.addEventListener('click', async () => {
      const text = missingPromptText.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyPromptBtn.textContent = '복사 완료';
      setTimeout(() => {
        copyPromptBtn.textContent = '문구 복사';
      }, 1800);
    });
  }

  // Event delegation for modal closes & missing keyword clicks
  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeSearch();
      closeMissingModal();
      return;
    }

    if (e.target === searchModal) {
      closeSearch();
      return;
    }
    if (e.target === missingModal) {
      closeMissingModal();
      return;
    }

    const missingTrigger = e.target.closest('[data-missing-keyword]');
    if (missingTrigger) {
      e.preventDefault();
      const kw = missingTrigger.getAttribute('data-missing-keyword');
      if (kw) openMissingKeywordModal(kw);
    }
  });

  // -------------------------------------------------------------------------
  // 6. [[WikiLink]] Hover Preview Popover (Desktop Pointer)
  // -------------------------------------------------------------------------
  const previewEl = document.getElementById('hover-preview');
  const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let hoverShowTimer = null;
  let hoverHideTimer = null;

  function hideHoverPreview() {
    clearTimeout(hoverShowTimer);
    clearTimeout(hoverHideTimer);
    if (previewEl) previewEl.hidden = true;
  }

  if (canHover && previewEl) {
    document.addEventListener('mouseover', (e) => {
      const link = e.target.closest('a.wikilink[data-wiki-slug]');
      if (!link) return;

      clearTimeout(hoverHideTimer);
      clearTimeout(hoverShowTimer);
      const slug = link.getAttribute('data-wiki-slug');
      const rect = link.getBoundingClientRect();

      hoverShowTimer = setTimeout(async () => {
        try {
          const map = await getPreviewsData();
          const info = map[slug];
          if (!info) return;

          previewEl.innerHTML = `
            <div class="hover-preview-cat">${esc(info.category)}</div>
            <div class="hover-preview-title">${esc(info.title)}</div>
            <p class="hover-preview-summary">${esc(info.summary)}</p>
            <div class="hover-preview-foot">
              <span>연결된 문서 ${info.degree}편</span>
              <span>${esc(info.updated)}</span>
            </div>
          `;
          previewEl.hidden = false;

          const cardRect = previewEl.getBoundingClientRect();
          const pad = 12;
          let left = rect.left;
          if (left + cardRect.width > window.innerWidth - pad) {
            left = Math.max(pad, window.innerWidth - cardRect.width - pad);
          }
          let top = rect.bottom + 8;
          if (top + cardRect.height > window.innerHeight - pad) {
            top = Math.max(pad, rect.top - cardRect.height - 8);
          }

          previewEl.style.left = `${left}px`;
          previewEl.style.top = `${top}px`;
        } catch (_) {}
      }, 180);
    });

    document.addEventListener('mouseout', (e) => {
      const link = e.target.closest('a.wikilink[data-wiki-slug]');
      if (!link) return;
      clearTimeout(hoverShowTimer);
      hoverHideTimer = setTimeout(() => {
        if (!previewEl.matches(':hover')) {
          previewEl.hidden = true;
        }
      }, 140);
    });

    previewEl.addEventListener('mouseleave', () => {
      previewEl.hidden = true;
    });
  }

  // -------------------------------------------------------------------------
  // 7. Archive Page (/docs/) Filtering & Sorting
  // -------------------------------------------------------------------------
  const archiveRoot = document.querySelector('[data-archive-root]');
  if (archiveRoot) {
    const listEl = archiveRoot.querySelector('[data-archive-list]');
    const statusEl = archiveRoot.querySelector('[data-archive-status]');
    const queryInput = archiveRoot.querySelector('[data-archive-query]');
    const clearBtn = archiveRoot.querySelector('[data-archive-clear]');
    const catTabs = Array.from(archiveRoot.querySelectorAll('[data-archive-category]'));
    const tagBtns = Array.from(archiveRoot.querySelectorAll('[data-archive-tag]'));
    const tagSearch = archiveRoot.querySelector('[data-tag-search]');
    const tagList = archiveRoot.querySelector('.archive-tag-list');
    const chosenTag = archiveRoot.querySelector('[data-chosen-tag]');
    const sortBtns = Array.from(archiveRoot.querySelectorAll('[data-archive-sort]'));
    const items = Array.from(archiveRoot.querySelectorAll('.archive-item'));
    const features = Array.from(archiveRoot.querySelectorAll('[data-feature]'));

    const params = new URLSearchParams(window.location.search);
    const state = {
      category: params.get('category') || '',
      feature: features.find(btn => btn.dataset.feature === params.get('feature'))?.dataset.feature || '',
      tag: params.get('tag') || '',
      query: params.get('q') || '',
      sort: sortBtns.find(btn => btn.dataset.archiveSort === params.get('sort'))?.dataset.archiveSort || 'updated',
    };
    queryInput.value = state.query;

    function applyArchive() {
      const url = new URL(window.location.href);
      for (const [key, value] of Object.entries({
        category: state.category, tag: state.tag, feature: state.feature, q: state.query,
        sort: state.sort === 'updated' ? '' : state.sort,
      })) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      if (url.href !== window.location.href && /^https?:$/.test(url.protocol)) {
        window.history.replaceState(null, '', url);
      }
      chosenTag.textContent = state.tag;
      const q = state.query.normalize('NFC').trim().toLowerCase();
      const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

      let visibleCount = 0;
      for (const item of items) {
        const cat = item.getAttribute('data-category') || '';
        const tags = (item.getAttribute('data-tags') || '').split('|').filter(Boolean);
        const searchStr = item.getAttribute('data-search') || '';

        const matchCat = !state.category || cat === state.category;
        const matchTag = !state.tag || tags.includes(state.tag);
        const matchQuery = tokens.length === 0 || tokens.every((t) => searchStr.includes(t));

        const show = matchCat && matchTag && matchQuery &&
          (!state.feature || item.dataset.features.split(' ').includes(state.feature));
        item.hidden = !show;
        if (show) visibleCount += 1;
      }

      const sorted = [...items].sort((a, b) => {
        if (state.sort === 'title') {
          return (a.getAttribute('data-title') || '').localeCompare(b.getAttribute('data-title') || '', 'ko');
        }
        if (state.sort === 'degree') {
          return Number(b.getAttribute('data-degree') || 0) - Number(a.getAttribute('data-degree') || 0);
        }
        return (b.getAttribute('data-updated') || '').localeCompare(a.getAttribute('data-updated') || '');
      });
      sorted.forEach((el) => listEl.appendChild(el));

      catTabs.forEach((btn) =>
        btn.classList.toggle('is-active', (btn.getAttribute('data-archive-category') || '') === state.category)
      );
      tagBtns.forEach((btn) =>
        btn.classList.toggle('is-active', (btn.getAttribute('data-archive-tag') || '') === state.tag)
      );
      sortBtns.forEach((btn) =>
        btn.classList.toggle('is-active', (btn.getAttribute('data-archive-sort') || '') === state.sort)
      );

      features.forEach((btn) => {
        const active = btn.dataset.feature === state.feature;
        btn.setAttribute('aria-pressed', String(active));
        btn.classList.toggle('is-active', active);
      });
      const hasFilter = Boolean(state.category || state.tag || state.feature || q);
      const seeds = archiveRoot.querySelector('.archive-seeds');
      if (seeds) seeds.hidden = Boolean(state.feature);
      if (clearBtn) clearBtn.hidden = !hasFilter;
      if (statusEl) {
        const parts = [];
        if (state.feature) parts.push(features.find(btn => btn.dataset.feature === state.feature).dataset.label);
        if (state.category) parts.push(state.category);
        if (state.tag) parts.push(state.tag);
        statusEl.textContent = parts.length
          ? `${parts.join(' · ')} — ${visibleCount}편`
          : `총 ${visibleCount}편`;
      }
    }

    features.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.feature = state.feature === btn.dataset.feature ? '' : btn.dataset.feature;
        applyArchive();
      });
    });

    catTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-archive-category') || '';
        applyArchive();
      });
    });

    function filterTags() {
      const text = tagSearch.value.trim().normalize('NFC').toLowerCase();
      for (const btn of tagBtns) btn.hidden = !btn.dataset.archiveTag.toLowerCase().includes(text);
    }
    tagSearch.addEventListener('input', filterTags);
    tagBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const clicked = btn.getAttribute('data-archive-tag') || '';
        state.tag = state.tag === clicked ? '' : clicked;
        tagList.open = false;
        tagList.querySelector('summary').focus();
        applyArchive();
      });
    });

    sortBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sort = btn.getAttribute('data-archive-sort') || 'updated';
        applyArchive();
      });
    });

    if (queryInput) {
      queryInput.addEventListener('input', (e) => {
        state.query = e.target.value;
        applyArchive();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.category = '';
        state.feature = '';
        state.tag = '';
        state.query = '';
        tagSearch.value = '';
        filterTags();
        tagList.open = false;
        if (queryInput) queryInput.value = '';
        applyArchive();
      });
    }

    applyArchive();
  }
})();
