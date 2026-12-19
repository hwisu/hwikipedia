/**
 * Zero-dependency Markdown + [[WikiLink]] + Namuwiki-style Numbered Headings +
 * Editorial Callouts + GFM Tables compiler.
 */

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeAttr(str) {
  return escapeHtml(str).replace(/\n/g, ' ');
}

const CALLOUT_META = {
  summary: { label: '요약' },
  tip: { label: '팁' },
  note: { label: '참고' },
  misconception: { label: '흔한 오해' },
  memory: { label: '기억할 포인트' },
  warning: { label: '주의' },
};

// A caption is plain text and may contain parentheses. Only local raster files
// copied by the site builder can be embedded, including in inline Markdown.
const IMAGE = /!\[([^\]\n]*)\]\(([^)\n]*?)(?:[ \t]+"([^"\n]*)")?\)/g;
const FIGURE = new RegExp(`^${IMAGE.source}$`);
const INTERACTIVE = /^:::(lab|motion)\b(.*)$/;
const INLINE_IMAGE = new RegExp(`^${IMAGE.source}`);
const LOCAL_IMAGE = /^\/images\/wiki\/[a-z0-9]+(?:-[a-z0-9]+)*\.(?:webp|png|jpe?g)$/;

function renderImage([, alt, src, caption], ctx, standalone = false) {
  const valid = LOCAL_IMAGE.test(src);
  ctx.onImage?.({ src, alt, caption, valid });
  if (!valid) return escapeHtml(alt);

  const img = `<img src="${escapeAttr(src)}" alt="${escapeAttr(alt)}" loading="lazy" decoding="async" />`;
  if (!standalone) return img;
  const legend = caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : '';
  return `<figure>${img}${legend}</figure>`;
}

/**
 * Strip markdown/wikilink syntax into readable plain text for excerpts & search indexing.
 * @param {string} text
 * @returns {string}
 */
export function stripInlineSyntax(text) {
  return String(text ?? '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|([^\]]+))?\]\]/g, (_, target, label) => (label || target).trim())
    .replace(IMAGE, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*\*([^*]+)\*\*\*/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract a concise contextual sentence/snippet around a raw wikilink occurrence.
 * @param {string} blockText
 * @param {string} displayLabel
 * @returns {string}
 */
export function buildContextExcerpt(blockText, displayLabel) {
  const clean = stripInlineSyntax(blockText);
  if (clean.length <= 150) return clean;

  const idx = clean.toLowerCase().indexOf(displayLabel.toLowerCase());
  if (idx === -1) {
    return clean.slice(0, 147).trimEnd() + '…';
  }

  // Try to isolate the surrounding sentence first.
  const sentences = clean.split(/(?<=[.!?다요]\s)/);
  for (const s of sentences) {
    if (s.toLowerCase().includes(displayLabel.toLowerCase()) && s.length <= 165) {
      return s.trim();
    }
  }

  const start = Math.max(0, idx - 55);
  const end = Math.min(clean.length, idx + displayLabel.length + 75);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return prefix + clean.slice(start, end).trim() + suffix;
}

/**
 * Split a Markdown table row into cells while respecting [[target|label]] and `code`.
 * @param {string} line
 * @returns {string[]}
 */
function splitTableRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|') && !trimmed.endsWith('\\|')) trimmed = trimmed.slice(0, -1);

  const cells = [];
  let current = '';
  let inCode = false;
  let inWiki = false;

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '\\' && trimmed[i + 1] === '|') {
      current += '|';
      i += 1;
      continue;
    }
    if (ch === '`') {
      inCode = !inCode;
      current += ch;
      continue;
    }
    if (!inCode && ch === '[' && trimmed[i + 1] === '[') {
      inWiki = true;
      current += '[[';
      i += 1;
      continue;
    }
    if (inWiki && ch === ']' && trimmed[i + 1] === ']') {
      inWiki = false;
      current += ']]';
      i += 1;
      continue;
    }
    if (!inCode && !inWiki && ch === '|') {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  cells.push(current.trim());
  return cells;
}

function isTableSeparator(line) {
  const trimmed = line.trim();
  if (!trimmed.includes('|') || !trimmed.includes('-')) return false;
  const cells = splitTableRow(trimmed);
  return cells.length >= 1 && cells.every((cell) => /^:?-{2,}:?$/.test(cell.trim()));
}

function parseTableAlignments(line) {
  return splitTableRow(line).map((cell) => {
    const c = cell.trim();
    if (c.startsWith(':') && c.endsWith(':')) return 'center';
    if (c.endsWith(':')) return 'right';
    if (c.startsWith(':')) return 'left';
    return null;
  });
}

function isHr(line) {
  return /^\s*(?:-\s*){3,}$|^\s*(?:\*\s*){3,}$|^\s*(?:_\s*){3,}$/.test(line);
}

function isBlockStart(lines, i) {
  const line = lines[i];
  if (line == null) return true;
  const trimmed = line.trim();
  if (trimmed === '') return true;
  if (/^(`{3,}|~{3,})/.test(trimmed)) return true;
  if (/^#{1,6}\s+/.test(trimmed)) return true;
  if (/^>\s?/.test(trimmed)) return true;
  if (FIGURE.test(trimmed) || INTERACTIVE.test(trimmed)) return true;
  if (isHr(trimmed)) return true;
  if (/^\s*([-*+])\s+/.test(line)) return true;
  if (/^\s*\d+\.\s+/.test(line)) return true;
  if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) return true;
  return false;
}

/**
 * Single-pass left-to-right inline scanner so inline code shields [[wikilinks]] and emphasis.
 * @param {string} text
 * @param {{ resolveWikiLink?: Function, onImage?: Function, contextBlock?: string, insideHeading?: boolean }} ctx
 * @returns {string}
 */
export function renderInline(text, ctx = {}) {
  const src = String(text ?? '');
  let out = '';
  let i = 0;

  while (i < src.length) {
    // 1. Escaped character
    if (src[i] === '\\' && i + 1 < src.length && /[\\`*_{}[\]()#+\-.!|]/.test(src[i + 1])) {
      out += escapeHtml(src[i + 1]);
      i += 2;
      continue;
    }

    // 2. Inline code (`...` or ``...``) — shields everything inside from wikilink parsing
    if (src[i] === '`') {
      let tickCount = 0;
      while (i + tickCount < src.length && src[i + tickCount] === '`') {
        tickCount += 1;
      }
      const fence = '`'.repeat(tickCount);
      const closeIdx = src.indexOf(fence, i + tickCount);
      if (closeIdx !== -1) {
        let codeBody = src.slice(i + tickCount, closeIdx);
        if (codeBody.length >= 2 && codeBody.startsWith(' ') && codeBody.endsWith(' ') && codeBody.trim() !== '') {
          codeBody = codeBody.slice(1, -1);
        }
        out += `<code>${escapeHtml(codeBody)}</code>`;
        i = closeIdx + tickCount;
        continue;
      }
    }

    // 3. WikiLink [[Target]], [[Target|Label]], [[Target#Section|Label]]
    if (src[i] === '[' && src[i + 1] === '[') {
      const closeIdx = src.indexOf(']]', i + 2);
      if (closeIdx !== -1) {
        const inner = src.slice(i + 2, closeIdx);
        if (inner && !inner.includes('\n')) {
          const pipeIdx = inner.indexOf('|');
          const targetPart = (pipeIdx === -1 ? inner : inner.slice(0, pipeIdx)).trim();
          const customLabel = pipeIdx === -1 ? null : inner.slice(pipeIdx + 1).trim();

          const hashIdx = targetPart.indexOf('#');
          const rawTarget = (hashIdx === -1 ? targetPart : targetPart.slice(0, hashIdx)).trim();
          const section = hashIdx === -1 ? null : targetPart.slice(hashIdx + 1).trim();
          const displayText = customLabel || rawTarget;

          if (rawTarget && typeof ctx.resolveWikiLink === 'function') {
            const contextExcerpt = ctx.insideHeading
              ? ''
              : buildContextExcerpt(ctx.contextBlock || src, displayText);
            out += ctx.resolveWikiLink({
              rawTarget,
              section,
              displayText,
              contextExcerpt,
              insideHeading: Boolean(ctx.insideHeading),
            });
          } else {
            out += escapeHtml(displayText);
          }

          i = closeIdx + 2;
          continue;
        }
      }
    }

    // 4. Image ![alt](url)
    if (src[i] === '!' && src[i + 1] === '[') {
      const image = src.slice(i).match(INLINE_IMAGE);
      if (image) {
        out += renderImage(image, ctx);
        i += image[0].length;
        continue;
      }
    }

    // 5. Standard Markdown link [label](url)
    if (src[i] === '[' && src[i + 1] !== '[') {
      const labelEnd = src.indexOf('](', i + 1);
      if (labelEnd !== -1) {
        const urlEnd = src.indexOf(')', labelEnd + 2);
        if (urlEnd !== -1) {
          const label = src.slice(i + 1, labelEnd);
          const url = src.slice(labelEnd + 2, urlEnd).trim();
          const isExternal = /^https?:\/\//i.test(url);
          const attrs = isExternal
            ? ` target="_blank" rel="noopener noreferrer" class="ext-link"`
            : '';
          out += `<a href="${escapeAttr(url)}"${attrs}>${renderInline(label, ctx)}</a>`;
          i = urlEnd + 1;
          continue;
        }
      }
    }

    // 6. Bold + Italic (***text***)
    if (src.startsWith('***', i)) {
      const closeIdx = src.indexOf('***', i + 3);
      if (closeIdx !== -1 && closeIdx > i + 3) {
        const inner = src.slice(i + 3, closeIdx);
        out += `<strong><em>${renderInline(inner, ctx)}</em></strong>`;
        i = closeIdx + 3;
        continue;
      }
    }

    // 7. Bold (**text**)
    if (src.startsWith('**', i)) {
      const closeIdx = src.indexOf('**', i + 2);
      if (closeIdx !== -1 && closeIdx > i + 2) {
        const inner = src.slice(i + 2, closeIdx);
        out += `<strong>${renderInline(inner, ctx)}</strong>`;
        i = closeIdx + 2;
        continue;
      }
    }

    // 8. Italic (*text*) — guard against list bullets or lone asterisks surrounded by spaces
    if (src[i] === '*' && src[i + 1] !== '*' && src[i + 1] !== ' ') {
      const closeIdx = src.indexOf('*', i + 1);
      if (closeIdx !== -1 && closeIdx > i + 1 && src[closeIdx - 1] !== ' ') {
        const inner = src.slice(i + 1, closeIdx);
        out += `<em>${renderInline(inner, ctx)}</em>`;
        i = closeIdx + 1;
        continue;
      }
    }

    // 9. Plain character
    out += escapeHtml(src[i]);
    i += 1;
  }

  return out;
}

/**
 * Parse Markdown block list recursively (handles nested indented lists).
 */
function parseListBlock(lines, startIndex, ctx) {
  const firstMatch = lines[startIndex].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
  const baseIndent = firstMatch[1].length;
  const ordered = /\d+\./.test(firstMatch[2]);
  const tag = ordered ? 'ol' : 'ul';

  const itemsHtml = [];
  let i = startIndex;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '') {
      // Check if next non-empty line continues this list at >= baseIndent
      let peek = i + 1;
      while (peek < lines.length && lines[peek].trim() === '') peek += 1;
      if (peek < lines.length) {
        const nextMatch = lines[peek].match(/^(\s*)([-*+]|\d+\.)\s+/);
        if (nextMatch && nextMatch[1].length === baseIndent && /\d+\./.test(nextMatch[2]) === ordered) {
          i = peek;
          continue;
        }
      }
      break;
    }

    const match = line.match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    if (!match) break;

    const indent = match[1].length;
    const isOrderedItem = /\d+\./.test(match[2]);
    if (indent < baseIndent) break;
    if (indent === baseIndent && isOrderedItem !== ordered) break;

    if (indent > baseIndent) {
      // Nested list attached to previous item
      const nested = parseListBlock(lines, i, ctx);
      if (itemsHtml.length > 0) {
        itemsHtml[itemsHtml.length - 1] = itemsHtml[itemsHtml.length - 1].replace(
          /<\/li>$/,
          `${nested.html}</li>`
        );
      } else {
        itemsHtml.push(`<li>${nested.html}</li>`);
      }
      i = nested.nextIndex;
      continue;
    }

    // Collect continuation lines indented deeper that are not new list items
    const itemTextParts = [match[3]];
    i += 1;
    while (i < lines.length) {
      const nextLine = lines[i];
      if (nextLine.trim() === '') break;
      const nextListMatch = nextLine.match(/^(\s*)([-*+]|\d+\.)\s+/);
      if (nextListMatch) break;
      const leadingSpaces = nextLine.match(/^(\s*)/)[1].length;
      if (leadingSpaces > baseIndent) {
        itemTextParts.push(nextLine.trim());
        i += 1;
      } else {
        break;
      }
    }

    const combined = itemTextParts.join(' ');
    ctx.plainChunks.push(stripInlineSyntax(combined));
    itemsHtml.push(`<li>${renderInline(combined, { ...ctx, contextBlock: combined })}</li>`);
  }

  return {
    html: `<${tag}>${itemsHtml.join('')}</${tag}>`,
    nextIndex: i,
  };
}

/**
 * Render Markdown text into HTML, hierarchical TOC, and plain text.
 * @param {string} rawMarkdown
 * @param {{ resolveWikiLink?: Function, onImage?: Function, resolveLab?: Function, resolveMotion?: Function }} options
 * @returns {{ html: string, toc: Array<{ id: string, number: string, text: string, depth: number }>, plainText: string }}
 */
export function renderMarkdown(rawMarkdown, options = {}) {
  const normalized = String(rawMarkdown ?? '').replace(/\r\n?/g, '\n').normalize('NFC');
  const lines = normalized.split('\n');

  const toc = [];
  const plainChunks = [];
  const counters = { h2: 0, h3: 0, h4: 0 };

  const sharedCtx = {
    resolveWikiLink: options.resolveWikiLink,
    onImage: options.onImage,
    plainChunks,
  };

  function renderBlocks(blockLines, allowHeadings = true) {
    const htmlParts = [];
    let i = 0;

    while (i < blockLines.length) {
      const line = blockLines[i];
      const trimmed = line.trim();

      if (trimmed === '') {
        i += 1;
        continue;
      }

      // 1. Fenced Code Block (``` or ~~~) — never parse wikilinks inside!
      const fenceMatch = trimmed.match(/^(`{3,}|~{3,})(.*)$/);
      if (fenceMatch) {
        const fenceChar = fenceMatch[1][0];
        const fenceLen = fenceMatch[1].length;
        const lang = fenceMatch[2].trim();
        const codeLines = [];
        i += 1;
        while (i < blockLines.length) {
          const closeRe = new RegExp(`^\\s*${fenceChar === '`' ? '`' : '~'}{${fenceLen},}\\s*$`);
          if (closeRe.test(blockLines[i])) {
            i += 1;
            break;
          }
          codeLines.push(blockLines[i]);
          i += 1;
        }
        const langAttr = lang ? ` data-lang="${escapeAttr(lang)}"` : '';
        const classAttr = lang ? ` class="language-${escapeAttr(lang)}"` : '';
        htmlParts.push(
          `<pre class="code-block"${langAttr}><code${classAttr}>${escapeHtml(codeLines.join('\n'))}</code></pre>`
        );
        continue;
      }

      // 2. Headings (#, ##, ###, ####) with automatic Namuwiki hierarchical numbering
      const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
      if (headingMatch && allowHeadings) {
        const rawLevel = headingMatch[1].length;
        // Normalize body headings: # -> h2, ## -> h2, ### -> h3, ####+ -> h4
        const level = rawLevel <= 2 ? 2 : rawLevel === 3 ? 3 : 4;
        const rawTitle = headingMatch[2].replace(/\s+#+\s*$/, '').trim();
        const plainTitle = stripInlineSyntax(rawTitle);
        plainChunks.push(plainTitle);

        let numStr = '';
        let secId = '';
        if (level === 2) {
          counters.h2 += 1;
          counters.h3 = 0;
          counters.h4 = 0;
          numStr = `${counters.h2}.`;
          secId = `s-${counters.h2}`;
        } else if (level === 3) {
          if (counters.h2 === 0) counters.h2 = 1;
          counters.h3 += 1;
          counters.h4 = 0;
          numStr = `${counters.h2}.${counters.h3}.`;
          secId = `s-${counters.h2}-${counters.h3}`;
        } else {
          if (counters.h2 === 0) counters.h2 = 1;
          if (counters.h3 === 0) counters.h3 = 1;
          counters.h4 += 1;
          numStr = `${counters.h2}.${counters.h3}.${counters.h4}.`;
          secId = `s-${counters.h2}-${counters.h3}-${counters.h4}`;
        }

        toc.push({
          id: secId,
          number: numStr,
          text: plainTitle,
          depth: level,
        });

        const renderedTitle = renderInline(rawTitle, {
          ...sharedCtx,
          contextBlock: rawTitle,
          insideHeading: true,
        });
        htmlParts.push(
          `<h${level} id="${secId}" class="wiki-heading"><a href="#${secId}" class="sec-num" aria-label="${escapeAttr(numStr)} 섹션 링크">${numStr}</a> ${renderedTitle}</h${level}>`
        );
        i += 1;
        continue;
      }

      // 3. Horizontal Rule
      if (isHr(trimmed)) {
        htmlParts.push('<hr />');
        i += 1;
        continue;
      }

      // 4. Blockquote or Editorial Callout (> [!summary|tip|note|misconception|memory|warning])
      if (/^>\s?/.test(trimmed)) {
        const quoteLines = [];
        while (i < blockLines.length && /^\s*>\s?/.test(blockLines[i])) {
          quoteLines.push(blockLines[i].replace(/^\s*>\s?/, ''));
          i += 1;
        }

        const firstLine = (quoteLines[0] || '').trim();
        const calloutMatch = firstLine.match(
          /^\[!(summary|tip|note|misconception|memory|warning)\](?:[ \t]+(.+))?$/i
        );

        if (calloutMatch) {
          const type = calloutMatch[1].toLowerCase();
          const meta = CALLOUT_META[type] || CALLOUT_META.note;
          const customTitle = calloutMatch[2] ? calloutMatch[2].trim() : '';
          const bodyLines = quoteLines.slice(1);
          const bodyHtml = renderBlocks(bodyLines, false);
          const titleHtml =
            customTitle && customTitle !== meta.label && customTitle !== '기억 고리'
              ? `<span class="callout-badge">${escapeHtml(meta.label)}</span><span class="callout-heading">${escapeHtml(customTitle)}</span>`
              : `<span class="callout-badge">${escapeHtml(meta.label)}</span>`;
          htmlParts.push(
            `<aside class="callout callout-${type}"><div class="callout-title">${titleHtml}</div><div class="callout-body">${bodyHtml}</div></aside>`
          );
        } else {
          const innerHtml = renderBlocks(quoteLines, false);
          htmlParts.push(`<blockquote>${innerHtml}</blockquote>`);
        }
        continue;
      }

      // 5. GFM Table
      if (trimmed.includes('|') && i + 1 < blockLines.length && isTableSeparator(blockLines[i + 1])) {
        const headers = splitTableRow(blockLines[i]);
        const alignments = parseTableAlignments(blockLines[i + 1]);
        i += 2;
        const rows = [];
        while (i < blockLines.length && blockLines[i].trim() !== '' && blockLines[i].includes('|')) {
          rows.push(splitTableRow(blockLines[i]));
          i += 1;
        }

        const theadHtml = headers
          .map((cell, idx) => {
            const align = alignments[idx] ? ` style="text-align:${alignments[idx]}"` : '';
            plainChunks.push(stripInlineSyntax(cell));
            return `<th${align}>${renderInline(cell, { ...sharedCtx, contextBlock: cell })}</th>`;
          })
          .join('');

        const tbodyHtml = rows
          .map((row) => {
            const tds = headers
              .map((_, idx) => {
                const cell = row[idx] ?? '';
                const align = alignments[idx] ? ` style="text-align:${alignments[idx]}"` : '';
                plainChunks.push(stripInlineSyntax(cell));
                return `<td${align}>${renderInline(cell, { ...sharedCtx, contextBlock: cell })}</td>`;
              })
              .join('');
            return `<tr>${tds}</tr>`;
          })
          .join('');

        htmlParts.push(
          `<div class="table-wrap"><table><thead><tr>${theadHtml}</tr></thead><tbody>${tbodyHtml}</tbody></table></div>`
        );
        continue;
      }

      // 6. Ordered / Unordered List
      if (/^\s*([-*+]|\d+\.)\s+/.test(line)) {
        const listResult = parseListBlock(blockLines, i, sharedCtx);
        htmlParts.push(listResult.html);
        i = listResult.nextIndex;
        continue;
      }

      const interactive = trimmed.match(INTERACTIVE);
      if (interactive) {
        const resolve = interactive[1] === 'lab' ? options.resolveLab : options.resolveMotion;
        const block = resolve?.(interactive[2].trim());
        if (block) {
          htmlParts.push(block.html);
          plainChunks.push(block.title);
        } else {
          htmlParts.push(`<p>${escapeHtml(trimmed)}</p>`);
        }
        i += 1;
        continue;
      }

      // 7. Standalone illustration
      const figure = trimmed.match(FIGURE);
      if (figure) {
        htmlParts.push(renderImage(figure, sharedCtx, true));
        plainChunks.push(figure[1], figure[3] || '');
        i += 1;
        continue;
      }

      // 8. Paragraph
      const paraLines = [];
      while (i < blockLines.length && !isBlockStart(blockLines, i)) {
        paraLines.push(blockLines[i].trim());
        i += 1;
      }
      if (paraLines.length > 0) {
        const paraText = paraLines.join(' ');
        plainChunks.push(stripInlineSyntax(paraText));
        htmlParts.push(`<p>${renderInline(paraText, { ...sharedCtx, contextBlock: paraText })}</p>`);
      } else {
        // Failsafe advance
        i += 1;
      }
    }

    return htmlParts.join('\n');
  }

  const html = renderBlocks(lines, true);
  return {
    html,
    toc,
    plainText: plainChunks.join(' ').replace(/\s+/g, ' ').trim(),
  };
}
