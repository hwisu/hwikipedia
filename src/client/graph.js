/** Knowledge map. Group counts and lines are derived from the same undirected
 * document pairs as the article view. Nothing is fetched per interaction. */
(function () {
  const LIGHT = ['#176356','#9b465e','#2862a1','#936321','#6853a1','#177780',
    '#66752a','#9f5124','#4b579e','#187966','#89468c','#ab4050'];
  const DARK = ['#75d4ab','#ff9caf','#86c1fa','#e7bc72','#c9afff','#63d1da',
    '#c3db7f','#ffad7e','#a0afff','#70d6c6','#dda0e6','#ff889a'];
  const TAU = 2 * Math.PI;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const limit = (v, min, max) => Math.max(min, Math.min(max, v));
  const escape = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const normalize = value => (value || '').normalize('NFC').toLowerCase().trim();

  // Use stable category positions across visits, with a grid fallback for new taxonomies.
  const places = {
    '소프트웨어·컴퓨터과학': [.29, .44, 1, 1],
    'AI·로보틱스': [.12, .19, 0, 0],
    '문화·출판': [.72, .33, 2, 1],
    '학습·인지': [.51, .48, 1, 2],
    '도시·주거': [.89, .81, 2, 3],
    '경제·금융': [.13, .73, 0, 2],
    '생활·기술': [.33, .86, 0, 3],
    '게임·디자인': [.45, .13, 1, 0],
    '정치·사회': [.69, .72, 2, 2],
    '생명과학·건강': [.52, .83, 1, 3],
    '일·조직': [.90, .51, 0, 1],
    '인물·창작자': [.875, .13, 2, 0],
  };

  function indexGraph(data) {
    const docs = new Map(data.nodes.map(n => [n.id, { ...n, near: new Set() }]));
    const order = Object.keys(places);
    const groups = new Map(data.categories.map((name, i) => [name, {
      id: name, title: name, category: name, index: order.includes(name) ? order.indexOf(name) : i, group: true,
      count: 0, near: new Set(), seeds: new Set(), connections: 0,
    }]));
    for (const n of docs.values()) if (!n.isMissing) groups.get(n.category).count++;
    const pairs = new Map();
    for (const e of data.edges) {
      const a = docs.get(e.source), b = docs.get(e.target);
      a.near.add(b.id);
      b.near.add(a.id);
      if (a.isMissing || b.isMissing) {
        groups.get((a.isMissing ? b : a).category).seeds.add((a.isMissing ? a : b).id);
        continue;
      }
      if (a.category === b.category) continue;
      const [source, target] = [a.category, b.category].sort();
      const key = JSON.stringify([source, target]);
      if (!pairs.has(key)) pairs.set(key, { source, target, count: 0 });
      pairs.get(key).count++;
      groups.get(source).near.add(target);
      groups.get(target).near.add(source);
      groups.get(source).connections++;
      groups.get(target).connections++;
    }
    return { docs, groups, links: data.edges, pairs: [...pairs.values()] };
  }

  // Keep the simulation off the animation loop. A spatial grid limits repulsion
  // to nearby cells even when the complete graph includes thousands of seeds.
  function settle(nodes, edges, w, h, clustered) {
    const density = Math.sqrt(w * h / nodes.length);
    const step = limit(density * (clustered ? .69 : .84), 12, 116);
    nodes.forEach((n, i) => {
      const angle = i * golden, r = Math.sqrt((i + .5) / nodes.length) * .42;
      const anchor = clustered && places[n.category];
      n.cx = w * (!anchor ? .5 : w < 600 ? (anchor[2]+.5)/3 : anchor[0]);
      n.cy = h * (!anchor ? .5 : w < 600 ? (anchor[3]+.5)/4 : anchor[1]);
      n.x = n.cx + w * r * Math.cos(angle) * (anchor ? .32 : 1);
      n.y = n.cy + h * r * Math.sin(angle) * (anchor ? .32 : 1);
      n.vx = n.vy = 0;
    });
    for (let pass = 0; pass < 68; pass++) {
      const grid = new Map(), cool = 1 - pass / 70;
      for (const n of nodes) {
        const x = Math.floor(n.x / step), y = Math.floor(n.y / step);
        const gravity = clustered && !n.isMissing ? .044 : .006;
        n.vx += (n.cx - n.x) * gravity;
        n.vy += (n.cy - n.y) * gravity;
        for (let i = x - 1; i <= x + 1; i++) {
          for (let j = y - 1; j <= y + 1; j++) {
            const bucket = grid.get(i + 65536 * j);
            if (!bucket) continue;
            for (const b of bucket) {
              const dx = n.x - b.x, dy = n.y - b.y;
              const d = Math.sqrt(dx * dx + dy * dy) || .01;
              if (d >= step) continue;
              const force = (step - d) * .33 / d;
              n.vx += dx * force; n.vy += dy * force;
              b.vx -= dx * force; b.vy -= dy * force;
            }
          }
        }
        const key = x + y * 65536;
        if (!grid.has(key)) grid.set(key, []);
        grid.get(key).push(n);
      }
      for (const { a, b } of edges) {
        const dx = a.x - b.x, dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy) || .01;
        const cross = clustered && !a.isMissing && !b.isMissing && a.category !== b.category;
        const force = (d - step * 1.22) * (cross ? .003 : .032) / d;
        a.vx -= dx * force; a.vy -= dy * force;
        b.vx += dx * force; b.vy += dy * force;
      }
      for (const n of nodes) {
        n.x += limit(n.vx *= .56, -step, step) * cool;
        n.y += limit(n.vy *= .56, -step, step) * cool;
      }
    }
    for (const [key, size] of [['x', w], ['y', h]]) {
      const values = nodes.map(n => n[key]);
      const low = Math.min(...values), span = Math.max(...values) - low;
      const pad = Math.min(42, size * .12);
      for (const n of nodes) n[key] = span ? pad + (n[key] - low) * (size - 2 * pad) / span : size / 2;
    }
  }

  function mount(root, graph) {
    const get = selector => root.querySelector(selector);
    const canvas = get('[data-wiki-graph]'), ctx = canvas.getContext('2d');
    const local = root.dataset.graphMode === 'local';
    const full = !!root.dataset.graphFullscreen;
    const tooltip = get('[data-graph-tooltip]'), inspector = get('[data-graph-inspector]');
    const hint = get('.graph-help-hint'), missing = get('[data-graph-toggle-missing]');
    const search = get('[data-graph-search]'), results = get('[data-graph-results]');
    const { docs, groups, links, pairs } = graph;
    const initial = root.dataset.focusSlug || (full && new URLSearchParams(location.search).get('focus'));
    const buttons = [...root.querySelectorAll('[data-graph-category],[data-graph-all],[data-graph-overview]')];
    let focus = docs.has(initial) ? docs.get(initial) : null;
    let other = null;
    const bridges = get('[data-graph-bridges]');
    const categorySelect = get('[data-graph-select]'), pairSelect = get('[data-graph-pair]');
    let view = 'overview', nodes = [], edges = [], labels = [];
    let w = 0, h = 0, zoom = 1, ox = 0, oy = 0;
    let hover = null, drag = null, pinch = null;
    const pointers = new Map();
    const dark = () => document.documentElement.dataset.theme === 'dark';
    const color = n => n.isMissing ? (dark() ? '#efbd5a' : '#a96a08')
      : (dark() ? DARK : LIGHT)[groups.get(n.category).index % LIGHT.length];
    const overview = () => !focus && view === 'overview';
    const visibleNeighbors = n => [...n.near].map(id => docs.get(id))
      .filter(d => !d.isMissing || missing?.checked || (focus && focus.isMissing))
      .sort((a,b) => Number(a.isMissing) - Number(b.isMissing) || b.degree - a.degree);
    const dot = n => '<span class="chip-dot" style="background:' + color(n) + '"></span>';
    const link = n => '/w/' + encodeURIComponent(n.slug) + '/';
    function showDetails() {
      if (!inspector) return;
      inspector.hidden = !focus;
      if (!focus) { inspector.replaceChildren(); return; }
      const near = visibleNeighbors(focus);
      const action = focus.isMissing
        ? '<button class="primary-btn-sm" data-missing-keyword="' + escape(focus.title) + '">작성 문구 보기</button>'
        : '<a class="primary-btn-sm" href="' + link(focus) + '">문서 열기 →</a>';
      inspector.innerHTML = `
        <button type="button" class="graph-close" data-close aria-label="선택 해제">×</button>
        <div class="graph-tooltip-cat">${escape(focus.category || '미작성')} · 연결 ${near.length}개</div>
        <div class="graph-tooltip-title">${escape(focus.title)}</div>
        <div class="graph-tooltip-desc">${escape(focus.summary)}</div>${action}
        <div class="graph-neighbors">${near.map(n => `<button type="button" data-id="${escape(n.id)}">${dot(n)}${escape(n.title)}</button>`).join('')}</div>`;
      inspector.scrollTop = 0;
    }
    function sync() {
      for (const b of buttons) {
        const active = !focus && view === (b.dataset.graphCategory || ('graphAll' in b.dataset ? 'all' : 'overview'));
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
        const d = b.querySelector('[data-dot-cat]');
        if (d) d.style.background = color(groups.get(b.dataset.graphCategory));
      }
      if (categorySelect) {
        categorySelect.value = !focus && groups.has(view) ? view : '';
        categorySelect.classList.toggle('is-active', !!categorySelect.value);
      }
      if (bridges) {
        bridges.hidden = !!focus || !groups.has(view);
        if (!bridges.hidden) {
          const options = pairs.filter(e => e.source === view || e.target === view)
            .sort((a,b) => b.count-a.count)
            .map(e => [e.source === view ? e.target : e.source, e.count]);
          pairSelect.innerHTML = '<option value="">분야 안에서</option>' +
            options.map(([name,total]) => `<option value="${escape(name)}">${escape(name)} · 연결 ${total}개</option>`).join('');
          pairSelect.value = other || '';
          get('.graph-bridge-links').innerHTML = `<span>${escape(view)}</span>
            <button type="button" aria-pressed="${!other}" data-pair="">분야 안에서</button>` +
            options.map(([name,total]) => `<button type="button" data-pair="${escape(name)}" aria-pressed="${other === name}">${dot(groups.get(name))}${escape(name)} ${total}</button>`).join('');
          const chosen = bridges.querySelector('[aria-pressed=true]');
          if (chosen) bridges.scrollLeft = Math.max(0,chosen.offsetLeft + chosen.offsetWidth - bridges.clientWidth + 14);
        }
      }
      if (hint) {
        hint.hidden = !!focus;
        hint.textContent = other ? `${view} ↔ ${other} · ${pairs.find(e => [e.source,e.target].includes(view) && [e.source,e.target].includes(other))?.count}개 연결`
          : overview()
          ? missing.checked ? '분야 옆의 + 숫자는 미작성 키워드 수입니다.' : (w < 600 ? '분야를 눌러 문서 보기 · 굵은 선일수록 연결이 많아요' : '원 안의 숫자는 문서 수입니다. 선이 굵을수록 두 분야를 잇는 문서가 많습니다.')
          : (w < 600 ? '문서를 눌러 연결 보기 · 두 손가락으로 확대' : '문서를 누르면 직접 연결된 글만 펼쳐집니다. 드래그로 이동하고 휠로 확대할 수 있습니다.');
      }
      showDetails();
    }

    function layout() {
      if (!w || !h) return;
      zoom = 1; ox = oy = 0; hover = null; tooltip.hidden = true;
      sync();
      const areaH = h - (hint && !hint.hidden ? 44 : 0);
      let selected;
      if (overview()) selected = [...groups.values()];
      else if (focus) selected = [focus, ...visibleNeighbors(focus)];
      else {
        selected = [...docs.values()].filter(n => {
          if (n.isMissing) return false;
          if (!other) return view === 'all' || n.category === view;
          if (n.category !== view && n.category !== other) return false;
          const across = n.category === view ? other : view;
          return [...n.near].some(id => docs.get(id).category === across);
        });
        if (missing?.checked) {
          const seeds = new Set(selected.flatMap(n => [...n.near].filter(id => docs.get(id).isMissing)));
          selected.push(...[...seeds].map(id => docs.get(id)));
        }
      }
      nodes = selected.map(n => ({...n}));
      const found = new Map(nodes.map(n => [n.id, n]));
      edges = [];
      for (const e of overview() ? pairs : links) {
        const a = found.get(e.source), b = found.get(e.target);
        if (a && b && (!other || focus || a.category !== b.category)) edges.push({a, b, count: e.count || 1});
      }
      if (overview()) {
        const custom = nodes.every(n => Object.hasOwn(places, n.id));
        const cols = w < 600 ? 3 : 4, rows = Math.ceil(nodes.length / cols);
        const max = Math.max(...nodes.map(n => n.count));
        nodes.forEach((n,i) => {
          const xy = places[n.id];
          const column = custom && cols === 3 ? xy[2] : i % cols;
          const row = custom && cols === 3 ? xy[3] : Math.floor(i / cols);
          n.x = w * (custom && cols === 4 ? xy[0] : (column + .5) / cols);
          n.y = areaH * (custom && cols === 4 ? xy[1] : (row + .47) / rows) - 5;
          n.radius = (w < 600 ? 13 : 18) + Math.sqrt(n.count / max) * (w < 600 ? 14 : Math.min(28, areaH * .054));
        });
      } else if (focus) {
        const narrow = matchMedia('(max-width: 760px)').matches;
        const width = w - (full && !narrow ? 280 : 0);
        const height = h - (full && narrow ? Math.min(h * .38, inspector.offsetHeight) + 14 : 0);
        const total = nodes.length - 1;
        nodes.forEach((n,i) => {
          const angle = (i-1) * TAU / Math.max(1, total) - Math.PI / 2;
          const r = i === 0 ? 0 : total > 13 && i % 2 === 0 ? .67 : 1;
          n.x = width / 2 + (width / 2 - Math.min(72, width * .15)) * r * Math.cos(angle);
          n.y = height / 2 + (height / 2 - 34) * r * Math.sin(angle);
          n.radius = i === 0 ? 11 : local ? 5.5 : 7.5;
        });
      } else {
        settle(nodes, edges, w, areaH, view === 'all');
        for (const n of nodes) n.radius = n.isMissing ? 3 : limit(Math.sqrt(w * areaH / nodes.length) * .064 + Math.sqrt(n.degree), 3, 10);
      }
      paint();
    }
    function paint() {
      const night = dark(), bg = night ? '#14241c' : '#ffffff', ink = night ? '#e8f6eb' : '#17372d';
      const map = overview(), small = w < 600;
      const font = "'Pretendard Variable', -apple-system, sans-serif";
      ctx.clearRect(0,0,w,h);
      labels = [];
      for (const n of nodes) {
        n.sx = n.x * zoom + ox;
        n.sy = n.y * zoom + oy;
        n.r = n.radius * limit(zoom ** .46,.68,1.85);
      }
      // Draw the selected paths on top, without disturbing the layout.
      for (const active of [false, true]) {
        for (const {a,b,count} of edges) {
          const hit = hover ? a === hover || b === hover : !!focus && (a.id === focus.id || b.id === focus.id);
          if (active !== hit) continue;
          const dashed = a.isMissing || b.isMissing;
          ctx.globalAlpha = hit ? .9 : hover ? .08 : map ? .24 + Math.min(.34, count * .025) : nodes.length > 250 ? .19 : .34;
          ctx.strokeStyle = dashed ? (night ? '#efbd5a' : '#9f6d16') : hit ? color(hover || focus) : (night ? '#a4caba' : '#507964');
          ctx.lineWidth = map ? .6 + Math.sqrt(count) * (small ? .5 : .85) : hit ? 2 : 1;
          ctx.setLineDash(dashed ? [4,4] : []);
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          if (map) {
            const bend = ((a.index + b.index) % 2 === 0 ? 1 : -1) * .08;
            ctx.quadraticCurveTo((a.sx+b.sx)/2 + (b.sy-a.sy)*bend, (a.sy+b.sy)/2 - (b.sx-a.sx)*bend, b.sx, b.sy);
          } else ctx.lineTo(b.sx,b.sy);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      const onScreen = nodes.filter(n => n.sx >= -n.r && n.sx <= w + n.r && n.sy >= -n.r && n.sy <= h + n.r);
      for (const n of onScreen) {
        const emphasized = n === hover || n.id === focus?.id;
        const c = color(n);
        ctx.globalAlpha = hover && n !== hover && !hover.near.has(n.id) ? (map ? .55 : .18) : 1;
        if (map || emphasized) {
          ctx.beginPath();
          ctx.arc(n.sx, n.sy, n.r + (emphasized ? 7 : 5), 0, TAU);
          ctx.fillStyle = c + (emphasized ? '44' : '21');
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(n.sx,n.sy,n.r,0,TAU);
        ctx.fillStyle = n.isMissing ? bg : c;
        ctx.fill();
        ctx.strokeStyle = n.isMissing ? c : bg;
        ctx.lineWidth = n.isMissing || emphasized || map ? 2 : 1;
        ctx.stroke();
        if (map) {
          ctx.fillStyle = night ? '#11291e' : '#fff';
          ctx.font = `750 ${limit(n.r * .75, 12, 24)}px ${font}`;
          ctx.fillText(n.count,n.sx,n.sy, n.r*1.75);
        }
      }
      ctx.globalAlpha = 1;
      const rank = n => n === hover ? 1e6 : n.id === focus?.id ? 1e5 : hover?.near.has(n.id) ? 1e4 : n.isMissing ? 0 : n.degree;
      onScreen.sort((a,b) => rank(b)-rank(a));
      const boxes = onScreen.map(n => [n.sx-n.r-1,n.sy-n.r-1,n.sx+n.r+1,n.sy+n.r+1]);
      const clashes = (x,y,r,b) => boxes.some(box => x < box[2] && y < box[3] && r > box[0] && b > box[1]);
      const cap = map || focus ? Infinity : Math.max(10, w*h*zoom/13500);
      for (const n of onScreen) {
        if (labels.length >= cap || (!map && hover && n !== hover && !hover.near.has(n.id) && n.id !== focus?.id)) continue;
        const primary = n === hover || n.id === focus?.id;
        const fs = map ? (small ? 12 : 15) : primary ? 14 : local ? 11 : 12.5;
        ctx.font = `${primary || map ? 700 : 550} ${fs}px ${font}`;
        let title = n.title;
        if (map && small && title === '소프트웨어·컴퓨터과학') title = '소프트웨어·CS';
        if (map && missing.checked) title += ' +' + n.seeds.size;
        const maxWidth = map ? (small ? w / 3 - 8 : w / 4 - 12) : w - 16;
        const tw = Math.min(ctx.measureText(title).width, maxWidth);
        const dx = tw/2+4, dy = fs/2+3, offset = n.r+5;
        const points = [[n.sx,n.sy+offset+dy],[n.sx,n.sy-offset-dy],[n.sx+offset+dx,n.sy],[n.sx-offset-dx,n.sy]];
        for (let [x,y] of points) {
          x = limit(x,dx+2,w-dx-2);
          const rect = [x-dx,y-dy,x+dx,y+dy];
          if (y-dy<0 || y+dy>h || clashes(...rect)) continue;
          boxes.push(rect);
          labels.push({ n, rect });
          ctx.beginPath();
          ctx.roundRect(x-dx, y-dy, dx*2, dy*2, 6);
          ctx.fillStyle = bg + (map || primary ? 'fa' : 'e6');
          ctx.fill();
          ctx.fillStyle = primary || n.isMissing ? color(n) : ink;
          ctx.fillText(title,x,y,maxWidth);
          break;
        }
      }
    }

    function hit(x,y,touch = false) {
      for (const {n,rect:[l,t,r,b]} of labels) if (x>=l && x<=r && y>=t && y<=b) return n;
      let best = Infinity, node = null;
      for (const n of nodes) {
        const d = Math.hypot(n.sx-x,n.sy-y);
        if (d < best && d <= n.r + (touch ? 10 : 4)) { best = d; node = n; }
      }
      return node;
    }
    function navigate(nextView, node = null) {
      focus = node;
      if (view !== nextView) other = null;
      view = nextView;
      if (search) {
        search.value = '';
        search.blur();
        results.hidden = true;
        const url = new URL(location.href);
        if (focus && !focus.isMissing) url.searchParams.set('focus', focus.slug);
        else url.searchParams.delete('focus');
        history.replaceState(null,'',url);
      }
      layout();
    }
    function select(n) {
      if (n.group) navigate(n.id);
      else if (full && focus?.id !== n.id) navigate(view, docs.get(n.id));
      else if (n.isMissing) window.openMissingKeywordModal?.(n.title);
      else location.href = link(n);
    }
    function point(e) {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX-rect.left, y: e.clientY-rect.top };
    }
    function inspect(node,x,y) {
      if (node !== hover) {
        hover = node;
        canvas.style.cursor = hover ? 'pointer' : 'grab';
        paint();
      }
      tooltip.hidden = !node;
      if (!node) return;
      const more = node.group ? `${node.count}편 · 다른 분야와 연결 ${node.connections}개 · 미작성 ${node.seeds.size}개` : node.summary;
      tooltip.innerHTML = `<div class="graph-tooltip-cat">${escape(node.group ? '분야 열기' : node.category)}</div>
        <div class="graph-tooltip-title">${escape(node.title)}</div><div class="graph-tooltip-desc">${escape(more)}</div>`;
      const tw = tooltip.offsetWidth, th = tooltip.offsetHeight;
      tooltip.style.left = Math.max(5, x+tw+20 < w ? x+16 : x-tw-14) + 'px';
      tooltip.style.top = limit(y+12,5,h-th-5) + 'px';
    }
    function zoomAt(x,y,factor) {
      const prev = zoom;
      zoom = limit(zoom*factor,.45,10);
      ox = x - (x-ox)*zoom/prev;
      oy = y - (y-oy)*zoom/prev;
      paint();
    }
    const gesture = () => {
      const [a,b] = [...pointers.values()];
      return { x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)) };
    };
    canvas.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      const p = point(e);
      pointers.set(e.pointerId,p);
      tooltip.hidden = true;
      if (pointers.size > 1) { pinch = gesture(); drag = null; return; }
      drag = {...p, ox, oy, moved:false, node:hit(p.x,p.y,e.pointerType==='touch')};
    });
    canvas.addEventListener('pointermove', e => {
      const p = point(e);
      if (!pointers.has(e.pointerId)) {
        if (e.pointerType === 'mouse') inspect(hit(p.x,p.y),p.x,p.y);
        return;
      }
      pointers.set(e.pointerId,p);
      if (pointers.size > 1 && pinch) {
        const next = gesture();
        ox += next.x-pinch.x; oy += next.y-pinch.y;
        zoomAt(next.x,next.y,next.d/pinch.d);
        pinch = next;
      } else if (drag && (drag.moved || Math.hypot(p.x-drag.x,p.y-drag.y)>5)) {
        drag.moved = true;
        hover = null;
        if (drag.node && !drag.node.group) {
          drag.node.x = (p.x-ox)/zoom;
          drag.node.y = (p.y-oy)/zoom;
        } else {
          ox = drag.ox+p.x-drag.x; oy = drag.oy+p.y-drag.y;
        }
        paint();
      }
    });
    function finish(e) {
      const wasClick = e.type === 'pointerup' && drag && !drag.moved && !pinch;
      const n = drag?.node;
      pointers.delete(e.pointerId);
      drag = null;
      if (pointers.size < 2) pinch = null;
      if (wasClick && n) select(n);
      else if (wasClick && full && focus) navigate(view);
    }
    canvas.addEventListener('pointerup',finish);
    canvas.addEventListener('pointercancel',finish);
    canvas.addEventListener('pointerleave',() => inspect(null,0,0));
    canvas.addEventListener('wheel',e => {
      if (!full && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const {x,y} = point(e);
      inspect(null,0,0);
      zoomAt(x,y,e.deltaY < 0 ? 1.15 : 1/1.15);
    },{passive:false});

    root.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      const d = b.dataset;
      if ('close' in d) navigate(view);
      if (d.id && docs.has(d.id)) navigate(view,docs.get(d.id));
      if ('graphOverview' in d) navigate('overview');
      if ('graphAll' in d) navigate('all');
      if (d.graphCategory) { other = null; navigate(d.graphCategory); }
      if ('pair' in d) { other = d.pair || null; navigate(view); }
      if (d.graphZoom === 'reset') layout();
      else if (d.graphZoom) zoomAt(w/2,h/2,d.graphZoom === 'in' ? 1.4 : 1/1.4);
    });
    categorySelect?.addEventListener('change', () => navigate(categorySelect.value));
    pairSelect?.addEventListener('change', () => {
      other = pairSelect.value || null;
      navigate(view);
    });
    missing?.addEventListener('change', () => {
      if (focus?.isMissing && !missing.checked) navigate(view);
      else layout();
    });
    if (search) {
      const find = () => {
        const query = normalize(search.value);
        results.hidden = !query;
        if (!query) return;
        const matches = [...docs.values()].filter(n => (!n.isMissing || missing.checked) &&
          [n.title,n.slug,...(n.aliases || []),...(n.tags || [])].some(s => normalize(s).includes(query)));
        const score = n => normalize(n.title) === query ? 2 : normalize(n.title).startsWith(query) ? 1 : 0;
        matches.sort((a,b) => score(b)-score(a) || b.degree-a.degree);
        results.innerHTML = matches.slice(0,10).map(n =>
          `<button type="button" data-id="${escape(n.id)}">${dot(n)}${escape(n.title)}<small>${escape(n.category)}</small></button>`
        ).join('') || '<p>일치하는 문서가 없습니다.</p>';
      };
      search.addEventListener('input', find);
      search.addEventListener('focus', find);
      search.addEventListener('keydown', e => {
        if (e.isComposing || results.hidden) return;
        if (e.key === 'Enter') results.querySelector('button')?.click();
        if (e.key === 'ArrowDown') { e.preventDefault(); results.querySelector('button')?.focus(); }
      });
      root.addEventListener('keydown',e => {
        if (e.key !== 'Escape') return;
        if (!results.hidden) { results.hidden = true; search.value = ''; }
        else if (focus) navigate(view);
        else navigate('overview');
      });
      document.addEventListener('pointerdown', e => {
        if (!e.target.closest('.graph-search-wrap')) results.hidden = true;
      });
    }
    const resize = () => {
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      w = canvas.clientWidth; h = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(w*scale);
      canvas.height = Math.round(h*scale);
      ctx.setTransform(scale,0,0,scale,0,0);
      layout();
    };
    new ResizeObserver(resize).observe(canvas.parentElement);
    new MutationObserver(() => { sync(); paint(); }).observe(document.documentElement,
      {attributes:true,attributeFilter:['data-theme']});
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const roots = document.querySelectorAll('[data-wiki-graph-root]');
    if (!roots.length) return;
    try {
      window.__WIKI_GRAPH_CACHE__ ||= fetch('/api/graph.json').then(r => r.json());
      const index = indexGraph(await window.__WIKI_GRAPH_CACHE__);
      for (const root of roots) mount(root,index);
    } catch (error) {
      console.error('Failed to load wiki graph data:',error);
    }
  });
})();
