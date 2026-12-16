/**
 * Zero-dependency High-DPI Canvas Force-Directed Knowledge Graph Engine
 * Supports both 'local' (article 1-2 hop neighborhood) and 'global' (full wiki graph) views.
 */

(function () {
  const LIGHT_PALETTE = ['#266B40', '#58A850', '#163F30', '#2D8677', '#7CB342', '#3F8745'];
  const DARK_PALETTE = ['#74C97A', '#98DF8A', '#52B788', '#68D3B8', '#A3D977', '#66BB6A'];

  function getThemeColors() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      dark,
      palette: dark ? DARK_PALETTE : LIGHT_PALETTE,
      missingColor: dark ? '#E8B84B' : '#9A640C',
      edgeColor: dark ? 'rgba(151, 198, 162, 0.28)' : 'rgba(42, 92, 62, 0.22)',
      edgeActive: dark ? 'rgba(116, 201, 122, 0.88)' : 'rgba(38, 107, 64, 0.84)',
      edgeMissing: dark ? 'rgba(232, 184, 75, 0.48)' : 'rgba(154, 100, 12, 0.42)',
      labelColor: dark ? '#E5F2E7' : '#163F30',
      labelMuted: dark ? 'rgba(151, 198, 162, 0.36)' : 'rgba(77, 98, 84, 0.35)',
      ringColor: dark ? '#E5F2E7' : '#163F30',
      nodeBg: dark ? '#14241C' : '#FFFFFF',
    };
  }

  function categoryColorMap(categories, palette) {
    const map = new Map();
    categories.forEach((cat, idx) => {
      map.set(cat, palette[idx % palette.length]);
    });
    return map;
  }

  function getGraphData() {
    if (!window.__WIKI_GRAPH_CACHE__) {
      window.__WIKI_GRAPH_CACHE__ = fetch('/api/graph.json').then((r) => r.json());
    }
    return window.__WIKI_GRAPH_CACHE__;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mountGraph(rootEl, fullData) {
    const canvas = rootEl.querySelector('canvas[data-wiki-graph]');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mode = rootEl.getAttribute('data-graph-mode') || 'global';
    const focusSlug =
      rootEl.getAttribute('data-focus-slug') ||
      new URLSearchParams(window.location.search).get('focus') ||
      '';
    const isFullscreen = rootEl.getAttribute('data-graph-fullscreen') === 'true';

    const tooltipEl = rootEl.querySelector('[data-graph-tooltip]');
    const inspectorEl = rootEl.querySelector('[data-graph-inspector]');
    const missingCheckbox = rootEl.querySelector('[data-graph-toggle-missing]');
    const searchInput = rootEl.querySelector('[data-graph-search]');
    const categoryChips = Array.from(rootEl.querySelectorAll('[data-graph-category]'));

    const activeCategories = new Set(fullData.categories || []);
    let showMissing = missingCheckbox ? missingCheckbox.checked : true;
    let searchHighlightId = focusSlug || null;

    // Filter dataset for local mode (focus + 1-hop + faint 2-hop)
    let rawNodes = fullData.nodes;
    let rawEdges = fullData.edges;
    const hopDistance = new Map();

    if (mode === 'local' && focusSlug) {
      hopDistance.set(focusSlug, 0);
      const adj = new Map();
      for (const e of fullData.edges) {
        if (!adj.has(e.source)) adj.set(e.source, []);
        if (!adj.has(e.target)) adj.set(e.target, []);
        adj.get(e.source).push(e.target);
        adj.get(e.target).push(e.source);
      }

      const hop1 = adj.get(focusSlug) || [];
      for (const n1 of hop1) {
        if (!hopDistance.has(n1)) hopDistance.set(n1, 1);
      }
      for (const n1 of hop1) {
        for (const n2 of adj.get(n1) || []) {
          if (!hopDistance.has(n2) && !n2.startsWith('missing:')) {
            hopDistance.set(n2, 2);
          }
        }
      }

      rawNodes = fullData.nodes.filter((n) => hopDistance.has(n.id));
      rawEdges = fullData.edges.filter((e) => hopDistance.has(e.source) && hopDistance.has(e.target));
    }

    // Clone nodes with deterministic golden-angle spiral initial positions
    const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
    const nodes = rawNodes.map((n, idx) => {
      const isCenter = mode === 'local' && n.id === focusSlug;
      const r = isCenter ? 0 : (mode === 'local' ? 42 : 34) * Math.sqrt(idx + 1);
      const theta = idx * GOLDEN_ANGLE;
      return {
        ...n,
        hop: hopDistance.has(n.id) ? hopDistance.get(n.id) : 0,
        x: Math.cos(theta) * r,
        y: Math.sin(theta) * r,
        vx: 0,
        vy: 0,
        radius: isCenter
          ? 10.5
          : n.isMissing
          ? 5.5
          : Math.min(11, 5.5 + Math.sqrt(Math.max(1, n.degree)) * 1.65),
      };
    });

    const nodeById = new Map(nodes.map((n) => [n.id, n]));
    const edges = rawEdges
      .map((e) => ({
        ...e,
        sourceNode: nodeById.get(e.source),
        targetNode: nodeById.get(e.target),
      }))
      .filter((e) => e.sourceNode && e.targetNode);

    const neighborMap = new Map(nodes.map((n) => [n.id, new Set()]));
    for (const e of edges) {
      neighborMap.get(e.source).add(e.target);
      neighborMap.get(e.target).add(e.source);
    }

    // Viewport & Camera state
    let width = 300;
    let height = 260;
    let camX = 0;
    let camY = 0;
    let zoom = mode === 'local' ? 1.05 : 1.0;
    let targetCam = null;

    // Interaction state
    let alpha = 1.0;
    let rafId = null;
    let hoveredNode = null;
    let draggingNode = null;
    let isPanning = false;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPanPos = { x: 0, y: 0 };
    let movedDist = 0;

    function isNodeVisible(node) {
      if (mode === 'local') return true;
      if (node.isMissing) return showMissing;
      return activeCategories.has(node.category);
    }

    function paintCategoryDots() {
      const { palette } = getThemeColors();
      const colors = categoryColorMap(fullData.categories || [], palette);
      rootEl.querySelectorAll('[data-dot-cat]').forEach((dot) => {
        const cat = dot.getAttribute('data-dot-cat');
        dot.style.background = colors.get(cat) || palette[0];
      });
    }

    function stepPhysics() {
      const visible = nodes.filter(isNodeVisible);
      const repulsion = mode === 'local' ? 1400 : 2200;
      const springLen = mode === 'local' ? 78 : 108;
      const springK = 0.042;
      const gravity = 0.022;

      for (let i = 0; i < visible.length; i += 1) {
        const a = visible[i];
        for (let j = i + 1; j < visible.length; j += 1) {
          const b = visible[j];
          let dx = b.x - a.x;
          let dy = b.y - a.y;
          let distSq = dx * dx + dy * dy;
          if (distSq < 1) {
            dx = 0.5;
            dy = 0.5;
            distSq = 1;
          }
          const dist = Math.sqrt(distSq);
          const force = (repulsion / distSq) * alpha;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          a.vx -= fx;
          a.vy -= fy;
          b.vx += fx;
          b.vy += fy;
        }
      }

      for (const e of edges) {
        const a = e.sourceNode;
        const b = e.targetNode;
        if (!isNodeVisible(a) || !isNodeVisible(b)) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const targetLen = e.isMissingTarget ? springLen * 0.82 : springLen;
        const delta = (dist - targetLen) * springK * alpha;
        const fx = (dx / dist) * delta;
        const fy = (dy / dist) * delta;
        a.vx += fx;
        a.vy += fy;
        b.vx -= fx;
        b.vy -= fy;
      }

      for (const n of visible) {
        if (n === draggingNode) {
          n.vx = 0;
          n.vy = 0;
          continue;
        }
        if (mode === 'local' && n.id === focusSlug) {
          n.vx += (0 - n.x) * 0.18;
          n.vy += (0 - n.y) * 0.18;
        } else {
          n.vx += (0 - n.x) * gravity * alpha;
          n.vy += (0 - n.y) * gravity * alpha;
        }
        n.vx *= 0.82;
        n.vy *= 0.82;
        n.x += n.vx;
        n.y += n.vy;
      }

      alpha *= 0.972;
    }

    // Warm-up 120 ticks before first paint so layout starts settled & calm
    for (let t = 0; t < 120; t += 1) {
      stepPhysics();
    }
    alpha = 0.08;

    function fitCamera(immediate = true) {
      const visible = nodes.filter(isNodeVisible);
      if (visible.length === 0) return;

      if (mode === 'global' && focusSlug && nodeById.has(focusSlug)) {
        const fn = nodeById.get(focusSlug);
        if (immediate) {
          camX = fn.x;
          camY = fn.y;
          zoom = 1.25;
        } else {
          targetCam = { x: fn.x, y: fn.y, zoom: 1.25 };
        }
        return;
      }

      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const n of visible) {
        if (n.x < minX) minX = n.x;
        if (n.x > maxX) maxX = n.x;
        if (n.y < minY) minY = n.y;
        if (n.y > maxY) maxY = n.y;
      }
      const spanX = Math.max(120, maxX - minX + 120);
      const spanY = Math.max(100, maxY - minY + 100);
      const fitZoom = Math.min(1.35, Math.max(0.55, Math.min(width / spanX, height / spanY) * 0.88));
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;

      if (immediate) {
        camX = cx;
        camY = cy;
        zoom = fitZoom;
      } else {
        targetCam = { x: cx, y: cy, zoom: fitZoom };
      }
    }

    function screenToWorld(sx, sy) {
      return {
        x: (sx - width / 2) / zoom + camX,
        y: (sy - height / 2) / zoom + camY,
      };
    }

    function worldToScreen(wx, wy) {
      return {
        x: (wx - camX) * zoom + width / 2,
        y: (wy - camY) * zoom + height / 2,
      };
    }

    function hitTest(sx, sy) {
      const w = screenToWorld(sx, sy);
      const visible = nodes.filter(isNodeVisible);
      for (let i = visible.length - 1; i >= 0; i -= 1) {
        const n = visible[i];
        const hitR = (n.radius + 7) / Math.max(0.6, zoom);
        const dx = w.x - n.x;
        const dy = w.y - n.y;
        if (dx * dx + dy * dy <= hitR * hitR) {
          return n;
        }
      }
      return null;
    }

    function render() {
      const theme = getThemeColors();
      const catColors = categoryColorMap(fullData.categories || [], theme.palette);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-camX, -camY);

      const activeId = hoveredNode?.id || searchHighlightId || null;
      const activeNeighbors = activeId ? neighborMap.get(activeId) : null;

      // Draw Edges
      for (const e of edges) {
        const a = e.sourceNode;
        const b = e.targetNode;
        if (!isNodeVisible(a) || !isNodeVisible(b)) continue;

        const isIncident = activeId && (a.id === activeId || b.id === activeId);
        const isFaded = activeId && !isIncident;

        ctx.beginPath();
        if (e.isMissingTarget) {
          ctx.setLineDash([4 / zoom, 4 / zoom]);
        } else {
          ctx.setLineDash([]);
        }
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineWidth = (isIncident ? 1.85 : 1.05) / zoom;
        ctx.strokeStyle = isIncident
          ? e.isMissingTarget
            ? theme.missingColor
            : theme.edgeActive
          : isFaded
          ? theme.dark
            ? 'rgba(154,160,170,0.08)'
            : 'rgba(90,94,102,0.08)'
          : e.isMissingTarget
          ? theme.edgeMissing
          : theme.edgeColor;
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Draw Nodes
      for (const n of nodes) {
        if (!isNodeVisible(n)) continue;
        const isSelf = n.id === activeId;
        const isNeighbor = activeNeighbors && activeNeighbors.has(n.id);
        const isCurrentDoc = focusSlug && n.id === focusSlug;
        const isDimmed = activeId && !isSelf && !isNeighbor;
        const isHop2 = mode === 'local' && n.hop === 2;

        const color = n.isMissing ? theme.missingColor : catColors.get(n.category) || theme.palette[0];
        const alphaMult = isDimmed ? 0.22 : isHop2 ? 0.55 : 1;

        ctx.save();
        ctx.globalAlpha = alphaMult;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);

        if (n.isMissing) {
          ctx.fillStyle = theme.nodeBg;
          ctx.fill();
          ctx.setLineDash([3, 2.5]);
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = color;
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.fillStyle = color;
          ctx.fill();
          if (isSelf || isCurrentDoc) {
            ctx.lineWidth = 2.4;
            ctx.strokeStyle = theme.ringColor;
            ctx.stroke();
          }
        }

        // Draw Label
        const showLabel =
          isSelf || isNeighbor || isCurrentDoc || zoom >= 0.72 || mode === 'local';
        if (showLabel) {
          const fontSize = Math.max(9.5, (isSelf || isCurrentDoc ? 12.5 : 11) / Math.pow(zoom, 0.35));
          ctx.font = `${isSelf || isCurrentDoc ? '700' : '500'} ${fontSize}px 'Pretendard Variable', -apple-system, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillStyle = isDimmed ? theme.labelMuted : theme.labelColor;
          ctx.fillText(n.title, n.x, n.y + n.radius + 4);
        }

        ctx.restore();
      }

      ctx.restore();
    }

    function tick() {
      let keepRunning = false;

      if (alpha >= 0.005 || draggingNode) {
        stepPhysics();
        keepRunning = true;
      }

      if (targetCam) {
        camX += (targetCam.x - camX) * 0.16;
        camY += (targetCam.y - camY) * 0.16;
        zoom += (targetCam.zoom - zoom) * 0.16;
        if (
          Math.abs(targetCam.x - camX) < 0.4 &&
          Math.abs(targetCam.y - camY) < 0.4 &&
          Math.abs(targetCam.zoom - zoom) < 0.005
        ) {
          camX = targetCam.x;
          camY = targetCam.y;
          zoom = targetCam.zoom;
          targetCam = null;
        } else {
          keepRunning = true;
        }
      }

      render();

      if (keepRunning) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function wake(boostAlpha = 0) {
      if (boostAlpha > alpha) alpha = boostAlpha;
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function resize() {
      const stage = canvas.parentElement;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      fitCamera(true);
      render();
    }

    function updateTooltip(node, sx, sy) {
      if (!tooltipEl) return;
      if (!node) {
        tooltipEl.hidden = true;
        return;
      }
      tooltipEl.innerHTML = `
        <div class="graph-tooltip-cat">${node.isMissing ? '미작성 키워드' : esc(node.category)}</div>
        <div class="graph-tooltip-title">${esc(node.title)}</div>
        <div class="graph-tooltip-desc">${esc(node.summary || '')}</div>
      `;
      tooltipEl.hidden = false;
      const tx = Math.min(width - 240, Math.max(10, sx + 14));
      const ty = Math.min(height - 96, Math.max(10, sy - 10));
      tooltipEl.style.left = `${tx}px`;
      tooltipEl.style.top = `${ty}px`;
    }

    function updateInspector(node) {
      if (!inspectorEl || !isFullscreen) return;
      if (!node) {
        inspectorEl.hidden = true;
        return;
      }
      const actionHtml = node.isMissing
        ? `<button type="button" class="primary-btn-sm" data-missing-keyword="${esc(node.title)}" style="margin-top:0.65rem;">추가 문구 보기</button>`
        : `<a href="/w/${encodeURIComponent(node.slug)}/" class="primary-btn-sm" style="margin-top:0.65rem;">문서 열기 →</a>`;

      inspectorEl.innerHTML = `
        <div class="graph-tooltip-cat">${node.isMissing ? '미작성 키워드' : esc(node.category)}</div>
        <div class="graph-tooltip-title" style="font-size:1rem;">${esc(node.title)}</div>
        <div class="graph-tooltip-desc" style="font-size:0.84rem; margin-top:0.25rem;">${esc(node.summary || '')}</div>
        <div style="margin-top:0.45rem; font-size:0.78rem; color:var(--text-faint);">연결 ${node.degree}개</div>
        ${actionHtml}
      `;
      inspectorEl.hidden = false;
    }

    // Mouse / Pointer events
    canvas.addEventListener('pointerdown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      pointerDownPos = { x: sx, y: sy };
      lastPanPos = { x: sx, y: sy };
      movedDist = 0;
      targetCam = null;

      const hit = hitTest(sx, sy);
      if (hit) {
        draggingNode = hit;
        canvas.setPointerCapture(e.pointerId);
        wake(0.35);
      } else {
        isPanning = true;
        canvas.setPointerCapture(e.pointerId);
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;

      if (draggingNode) {
        movedDist += Math.hypot(sx - lastPanPos.x, sy - lastPanPos.y);
        lastPanPos = { x: sx, y: sy };
        const w = screenToWorld(sx, sy);
        draggingNode.x = w.x;
        draggingNode.y = w.y;
        updateTooltip(draggingNode, sx, sy);
        wake(0.25);
        return;
      }

      if (isPanning) {
        const dx = sx - lastPanPos.x;
        const dy = sy - lastPanPos.y;
        movedDist += Math.hypot(dx, dy);
        lastPanPos = { x: sx, y: sy };
        camX -= dx / zoom;
        camY -= dy / zoom;
        render();
        return;
      }

      const hit = hitTest(sx, sy);
      if (hit !== hoveredNode) {
        hoveredNode = hit;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        updateInspector(hit);
        render();
      }
      updateTooltip(hit, sx, sy);
    });

    canvas.addEventListener('pointerup', (e) => {
      const rect = canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const wasClick = movedDist <= 5;
      const clickedNode = draggingNode;

      draggingNode = null;
      isPanning = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}

      if (wasClick && clickedNode) {
        if (clickedNode.isMissing) {
          if (typeof window.openMissingKeywordModal === 'function') {
            window.openMissingKeywordModal(clickedNode.title);
          }
        } else if (clickedNode.slug) {
          window.location.href = `/w/${encodeURIComponent(clickedNode.slug)}/`;
        }
      } else if (wasClick && !hitTest(sx, sy)) {
        searchHighlightId = null;
        render();
      }
    });

    canvas.addEventListener('pointerleave', () => {
      if (!draggingNode && !isPanning) {
        hoveredNode = null;
        updateTooltip(null, 0, 0);
        render();
      }
    });

    canvas.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        const before = screenToWorld(sx, sy);
        const factor = e.deltaY < 0 ? 1.12 : 0.89;
        zoom = Math.min(3.0, Math.max(0.35, zoom * factor));
        const after = screenToWorld(sx, sy);
        camX += before.x - after.x;
        camY += before.y - after.y;
        targetCam = null;
        render();
      },
      { passive: false }
    );

    // Toolbar controls
    categoryChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const cat = chip.getAttribute('data-graph-category');
        if (!cat) return;
        if (activeCategories.has(cat)) {
          if (activeCategories.size > 1) {
            activeCategories.delete(cat);
            chip.classList.remove('is-active');
          }
        } else {
          activeCategories.add(cat);
          chip.classList.add('is-active');
        }
        wake(0.35);
      });
    });

    if (missingCheckbox) {
      missingCheckbox.addEventListener('change', () => {
        showMissing = missingCheckbox.checked;
        wake(0.35);
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const q = e.target.value.normalize('NFC').trim().toLowerCase();
        if (!q) {
          searchHighlightId = null;
          render();
          return;
        }
        const found = nodes.find(
          (n) => isNodeVisible(n) && (n.title.toLowerCase().includes(q) || (n.slug || '').toLowerCase().includes(q))
        );
        if (found) {
          searchHighlightId = found.id;
          targetCam = { x: found.x, y: found.y, zoom: Math.max(zoom, 1.35) };
          updateInspector(found);
          wake(0);
        }
      });
    }

    rootEl.querySelectorAll('[data-graph-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-graph-zoom');
        if (action === 'in') {
          targetCam = { x: camX, y: camY, zoom: Math.min(3.0, zoom * 1.25) };
          wake(0);
        } else if (action === 'out') {
          targetCam = { x: camX, y: camY, zoom: Math.max(0.35, zoom * 0.8) };
          wake(0);
        } else if (action === 'reset') {
          searchHighlightId = null;
          fitCamera(false);
          wake(0);
        }
      });
    });

    // ResizeObserver & Theme MutationObserver
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas.parentElement);

    const mo = new MutationObserver(() => {
      paintCategoryDots();
      render();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    paintCategoryDots();
    resize();
    if (focusSlug && nodeById.has(focusSlug)) {
      updateInspector(nodeById.get(focusSlug));
    }
    wake(0.08);
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const roots = Array.from(document.querySelectorAll('[data-wiki-graph-root]'));
    if (roots.length === 0) return;
    try {
      const fullData = await getGraphData();
      roots.forEach((rootEl) => mountGraph(rootEl, fullData));
    } catch (err) {
      console.error('Failed to load wiki graph data:', err);
    }
  });
})();
