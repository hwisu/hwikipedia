/**
 * 2-Pass Personal Wiki Compiler:
 * - Pass 1: Parses frontmatter & builds NFC-normalized lookup table (slug, title, aliases).
 * - Pass 2: Renders Markdown with [[wikilinks]], collects outgoing links, contextual backlinks,
 *   unresolved seed keywords, graph nodes/edges, search index, previews, and diagnostics.
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseFrontmatter } from './frontmatter.mjs';
import { escapeAttr, escapeHtml, renderMarkdown } from './markdown.mjs';
import { motions, renderMotion } from '../client/motion/index.js';
import { labs, renderLab } from '../client/labs/index.js';

/**
 * macOS APFS stores Korean filenames in NFD; always normalize to NFC before matching keys.
 * @param {string} str
 * @returns {string}
 */
export function normalizeKey(str) {
  return String(str ?? '')
    .normalize('NFC')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

/**
 * Load all .md files from a content directory.
 * @param {string} contentDir
 * @returns {Array<{ filename: string, slug: string, raw: string }>}
 */
export function loadRawWikiFiles(contentDir) {
  if (!fs.existsSync(contentDir)) {
    return [];
  }

  const files = fs
    .readdirSync(contentDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name)
    .sort((a, b) => a.normalize('NFC').localeCompare(b.normalize('NFC')));

  return files.map((filename) => {
    const fullPath = path.join(contentDir, filename);
    const slug = filename.replace(/\.md$/i, '').normalize('NFC');
    const raw = fs.readFileSync(fullPath, 'utf8');
    return { filename: filename.normalize('NFC'), slug, raw };
  });
}

function asStringArray(value) {
  if (Array.isArray(value)) {
    return value.map((v) => String(v).normalize('NFC').trim()).filter(Boolean);
  }
  if (typeof value === 'string' && value.trim()) {
    return [value.normalize('NFC').trim()];
  }
  return [];
}

/**
 * Compile raw markdown entries into a complete wiki knowledge graph and artifacts.
 * @param {Array<{ filename?: string, slug: string, raw: string }>} rawEntries
 * @param {{publicDir?: string}} options
 */
export function compileWiki(rawEntries, { publicDir } = {}) {
  const errors = [];
  const warnings = [];
  const docs = [];
  const docBySlug = new Map();
  const lookupMap = new Map();

  // Pass 1: Frontmatter & Lookup registration
  for (const entry of rawEntries) {
    const { data, content } = parseFrontmatter(entry.raw);
    const slug = String(data.slug || entry.slug || '').normalize('NFC').trim();
    const label = entry.filename || `${slug}.md`;

    if (!slug) {
      errors.push(`${label}: 슬러그(파일명)가 비어 있습니다.`);
      continue;
    }

    if (docBySlug.has(slug)) {
      errors.push(`${label}: 슬러그 '${slug}'가 중복되었습니다.`);
      continue;
    }

    const title = String(data.title || '').normalize('NFC').trim();
    const summary = String(data.summary || '').normalize('NFC').trim();
    const category = String(data.category || '').normalize('NFC').trim();
    const created = String(data.created || '').normalize('NFC').trim();
    const updated = String(data.updated || created || '').normalize('NFC').trim();
    const aliases = asStringArray(data.aliases);
    const tags = asStringArray(data.tags);

    if (!title) errors.push(`${label}: 필수 frontmatter 'title'이 누락되었습니다.`);
    if (!summary) errors.push(`${label}: 필수 frontmatter 'summary'가 누락되었습니다.`);
    if (!category) errors.push(`${label}: 필수 frontmatter 'category'가 누락되었습니다.`);
    if (!created) errors.push(`${label}: 필수 frontmatter 'created' 날짜(YYYY-MM-DD)가 누락되었습니다.`);
    if (!updated) errors.push(`${label}: 필수 frontmatter 'updated' 날짜(YYYY-MM-DD)가 누락되었습니다.`);

    const doc = {
      slug,
      filename: label,
      title: title || slug,
      summary,
      aliases,
      category: category || '미분류',
      tags,
      created: created || '2026-01-01',
      updated: updated || created || '2026-01-01',
      rawBody: content,
      html: '',
      toc: [],
      plainText: '',
      readingMinutes: 1,
      outgoing: [],
      outgoingSet: new Set(),
      backlinks: [],
      backlinkFromSet: new Set(),
      missingRefs: [],
      missingRefSet: new Set(),
      degree: 0,
    };

    docs.push(doc);
    docBySlug.set(slug, doc);

    const registerKey = (rawKey, sourceKind) => {
      const key = normalizeKey(rawKey);
      if (!key) return;
      const existing = lookupMap.get(key);
      if (existing && existing.slug !== doc.slug) {
        errors.push(
          `${label}: ${sourceKind} '${rawKey}'가 기존 문서 '${existing.title}'(${existing.slug})와 충돌합니다.`
        );
      } else {
        lookupMap.set(key, doc);
      }
    };

    registerKey(doc.slug, 'slug');
    registerKey(doc.title, 'title');
    for (const alias of doc.aliases) {
      registerKey(alias, 'alias');
    }
  }

  // Pass 2: Render Markdown, resolve [[wikilinks]], collect backlinks & seed keywords
  const missingMap = new Map();

  for (const doc of docs) {
    const features = new Set();
    const rendered = renderMarkdown(doc.rawBody, {
      resolveMotion: (key) => {
        const html = renderMotion(key);
        if (!html) {
          errors.push(`${doc.filename}: 등록되지 않은 모션 그래픽입니다. ${key}`);
          return null;
        }
        features.add('motion');
        return { html, title: motions[key].title };
      },
      resolveLab: (key) => {
        const html = renderLab(key);
        if (!html) {
          errors.push(`${doc.filename}: 등록되지 않은 실험입니다. ${key}`);
          return null;
        }
        features.add('lab');
        return { html, title: labs[key].title };
      },
      onImage: ({ src, alt, caption, valid }) => {
        features.add(caption?.includes('Google Flow') ? 'illustration' : 'photo');
        if (!alt.trim()) errors.push(`${doc.filename}: 그림 대체 텍스트가 비어 있습니다.`);
        if (!valid) {
          errors.push(`${doc.filename}: 지원하지 않는 그림 경로입니다. ${src}`);
        } else if (publicDir && !fs.lstatSync(path.join(publicDir, src), { throwIfNoEntry: false })?.isFile()) {
          errors.push(`${doc.filename}: 그림 파일을 찾을 수 없습니다. public${src}`);
        }
      },
      resolveWikiLink: ({ rawTarget, section, displayText, contextExcerpt, insideHeading }) => {
        const normTarget = normalizeKey(rawTarget);
        const targetDoc = lookupMap.get(normTarget);

        if (targetDoc) {
          const hash = section ? `#${encodeURIComponent(section)}` : '';
          if (targetDoc.slug !== doc.slug) {
            if (!doc.outgoingSet.has(targetDoc.slug)) {
              doc.outgoingSet.add(targetDoc.slug);
              doc.outgoing.push({
                slug: targetDoc.slug,
                title: targetDoc.title,
                category: targetDoc.category,
                summary: targetDoc.summary,
              });
            }

            if (!targetDoc.backlinkFromSet.has(doc.slug)) {
              targetDoc.backlinkFromSet.add(doc.slug);
              targetDoc.backlinks.push({
                fromSlug: doc.slug,
                fromTitle: doc.title,
                fromCategory: doc.category,
                excerpt: contextExcerpt || doc.summary,
              });
            } else if (contextExcerpt && !insideHeading) {
              // Prefer a non-empty real sentence excerpt over fallback summary
              const existingBl = targetDoc.backlinks.find((b) => b.fromSlug === doc.slug);
              if (existingBl && existingBl.excerpt === doc.summary) {
                existingBl.excerpt = contextExcerpt;
              }
            }
          }

          return `<a href="/w/${encodeURIComponent(targetDoc.slug)}/${hash}" class="wikilink" data-wiki-slug="${escapeAttr(targetDoc.slug)}">${escapeHtml(displayText)}</a>`;
        }

        // Unresolved seed keyword
        const cleanKeyword = rawTarget.normalize('NFC').trim();
        if (!doc.missingRefSet.has(normTarget)) {
          doc.missingRefSet.add(normTarget);
          doc.missingRefs.push(cleanKeyword);
        }

        let seed = missingMap.get(normTarget);
        if (!seed) {
          seed = {
            normKey: normTarget,
            keyword: cleanKeyword,
            mentionedIn: [],
            mentionedSlugSet: new Set(),
          };
          missingMap.set(normTarget, seed);
        }

        if (!seed.mentionedSlugSet.has(doc.slug)) {
          seed.mentionedSlugSet.add(doc.slug);
          seed.mentionedIn.push({
            slug: doc.slug,
            title: doc.title,
            category: doc.category,
            excerpt: contextExcerpt || doc.summary,
          });
        }

        return `<button type="button" class="wikilink wikilink-missing" data-missing-keyword="${escapeAttr(cleanKeyword)}" title="'${escapeAttr(cleanKeyword)}' 문서는 아직 작성되지 않았습니다 (클릭하여 추가 프롬프트 보기)">${escapeHtml(displayText)}</button>`;
      },
    });

    doc.features = [...features];
    doc.html = rendered.html;
    doc.toc = rendered.toc;
    doc.plainText = rendered.plainText;
    const charCount = rendered.plainText.replace(/\s+/g, '').length;
    doc.readingMinutes = Math.max(1, Math.round(charCount / 450));
  }

  // Finalize degrees, sorting, categories, tags, orphans
  const orphanSlugs = [];
  for (const doc of docs) {
    const neighborSlugs = new Set([
      ...doc.outgoing.map((o) => o.slug),
      ...doc.backlinks.map((b) => b.fromSlug),
    ]);
    doc.neighborCount = neighborSlugs.size;
    doc.degree = doc.outgoing.length + doc.backlinks.length;
    if (docs.length > 1 && doc.degree === 0) {
      orphanSlugs.push(doc.slug);
      warnings.push(`${doc.filename}: 연결된 문서(발신·역링크)가 0개인 고립 문서입니다.`);
    }
    doc.backlinks.sort((a, b) => a.fromTitle.localeCompare(b.fromTitle, 'ko'));
    doc.outgoing.sort((a, b) => a.title.localeCompare(b.title, 'ko'));
    delete doc.outgoingSet;
    delete doc.backlinkFromSet;
    delete doc.missingRefSet;
  }

  docs.sort((a, b) => {
    const dateDiff = b.updated.localeCompare(a.updated);
    if (dateDiff !== 0) return dateDiff;
    return a.title.localeCompare(b.title, 'ko');
  });

  const missingKeywords = Array.from(missingMap.values())
    .map((seed) => ({
      normKey: seed.normKey,
      keyword: seed.keyword,
      count: seed.mentionedIn.length,
      mentionedIn: seed.mentionedIn.sort((a, b) => a.title.localeCompare(b.title, 'ko')),
    }))
    .sort((a, b) => b.count - a.count || a.keyword.localeCompare(b.keyword, 'ko'));

  const categoryMap = new Map();
  const tagMap = new Map();

  for (const doc of docs) {
    if (!categoryMap.has(doc.category)) {
      categoryMap.set(doc.category, { name: doc.category, count: 0, docs: [] });
    }
    const cat = categoryMap.get(doc.category);
    cat.count += 1;
    cat.docs.push(doc);

    for (const tag of doc.tags) {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    }
  }

  const categories = Array.from(categoryMap.values()).sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ko')
  );
  const tags = Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ko'));

  // Build Graph Data
  const graphNodes = [];
  const graphEdges = [];
  const edgeSeen = new Set();

  for (const doc of docs) {
    graphNodes.push({
      id: doc.slug,
      slug: doc.slug,
      title: doc.title,
      aliases: doc.aliases,
      category: doc.category,
      summary: doc.summary,
      tags: doc.tags,
      isMissing: false,
      degree: doc.degree,
    });
  }

  for (const seed of missingKeywords) {
    graphNodes.push({
      id: `missing:${seed.normKey}`,
      slug: null,
      title: seed.keyword,
      category: '미작성 씨앗',
      summary: `${seed.count}개 문서에서 언급된 미작성 씨앗 키워드입니다.`,
      tags: [],
      isMissing: true,
      degree: seed.count,
      mentionedIn: seed.mentionedIn,
    });
  }

  for (const doc of docs) {
    for (const target of doc.outgoing) {
      const pairKey = [doc.slug, target.slug].sort().join('::');
      if (!edgeSeen.has(pairKey)) {
        edgeSeen.add(pairKey);
        graphEdges.push({
          source: doc.slug,
          target: target.slug,
          isMissingTarget: false,
        });
      }
    }

    for (const rawMissing of doc.missingRefs) {
      const targetId = `missing:${normalizeKey(rawMissing)}`;
      const pairKey = `${doc.slug}::${targetId}`;
      if (!edgeSeen.has(pairKey)) {
        edgeSeen.add(pairKey);
        graphEdges.push({
          source: doc.slug,
          target: targetId,
          isMissingTarget: true,
        });
      }
    }
  }

  const graphData = {
    nodes: graphNodes,
    edges: graphEdges,
    categories: categories.map((c) => c.name),
    missingDetails: Object.fromEntries(
      missingKeywords.map((m) => [
        m.keyword,
        {
          keyword: m.keyword,
          count: m.count,
          mentionedIn: m.mentionedIn,
        },
      ])
    ),
  };

  const searchData = {
    docs: docs.map((doc) => ({
      slug: doc.slug,
      title: doc.title,
      aliases: doc.aliases,
      category: doc.category,
      tags: doc.tags,
      summary: doc.summary,
      headings: doc.toc.map((t) => ({ id: t.id, number: t.number, text: t.text })),
      bodyPlain: doc.plainText,
      updated: doc.updated,
    })),
    missing: missingKeywords.map((m) => ({
      keyword: m.keyword,
      count: m.count,
      mentionedIn: m.mentionedIn.map((ref) => ({ slug: ref.slug, title: ref.title })),
    })),
  };

  const previewsData = Object.fromEntries(
    docs.map((doc) => [
      doc.slug,
      {
        slug: doc.slug,
        title: doc.title,
        category: doc.category,
        summary: doc.summary,
        tags: doc.tags,
        degree: doc.neighborCount,
        updated: doc.updated,
      },
    ])
  );

  return {
    docs,
    docBySlug,
    categories,
    tags,
    missingKeywords,
    graphData,
    searchData,
    previewsData,
    stats: {
      docCount: docs.length,
      edgeCount: graphEdges.filter((e) => !e.isMissingTarget).length,
      missingCount: missingKeywords.length,
      categoryCount: categories.length,
    },
    diagnostics: {
      errors,
      warnings,
      orphanSlugs,
    },
  };
}
