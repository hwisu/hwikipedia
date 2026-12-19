/**
 * Zero-dependency static site builder for wiki.h4o.kim
 * Compiles content/wiki/*.md + src/client/* + public/* -> dist/
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileWiki, loadRawWikiFiles } from '../src/lib/wiki-core.mjs';
import { renderLayout } from '../src/templates/layout.mjs';
import {
  render404Page,
  renderDocPage,
  renderDocsArchivePage,
  renderGraphPage,
  renderHomePage,
} from '../src/templates/pages.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, '..');
export const CONTENT_DIR = path.join(ROOT_DIR, 'content', 'wiki');
export const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
export const CLIENT_DIR = path.join(ROOT_DIR, 'src', 'client');
export const DIST_DIR = path.join(ROOT_DIR, 'dist');

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeOut(relPath, content) {
  const fullPath = path.join(DIST_DIR, relPath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, content, 'utf8');
}

// Version the entire module graph so relative imports use the same release.
export function clientVersion(dir) {
  const hash = createHash('sha256');
  for (const name of fs.readdirSync(dir, { recursive: true }).sort()) {
    const file = path.join(dir, name);
    if (!fs.statSync(file).isFile()) continue;
    const bytes = fs.readFileSync(file);
    hash.update(name.split(path.sep).join('/')).update('\0').update(String(bytes.length)).update('\0').update(bytes);
  }
  return hash.digest('hex').slice(0, 16);
}

function copyDirRecursive(srcDir, destDir) {
  if (!fs.existsSync(srcDir)) return;
  ensureDir(destDir);
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * @param {{ isDev?: boolean, silent?: boolean }} [options]
 */
export function buildSite(options = {}) {
  const start = performance.now();
  const isDev = Boolean(options.isDev);
  const silent = Boolean(options.silent);

  const rawEntries = loadRawWikiFiles(CONTENT_DIR);
  const wiki = compileWiki(rawEntries, { publicDir: PUBLIC_DIR });

  if (wiki.diagnostics.errors.length > 0) {
    console.error('❌ 위키 빌드 실패 — 치명적 오류 발견:');
    for (const err of wiki.diagnostics.errors) {
      console.error(`  - ${err}`);
    }
    if (!isDev) {
      process.exit(1);
    }
    return { ok: false, wiki };
  }

  // Clean dist directory
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  ensureDir(DIST_DIR);

  // Copy public static assets (CNAME, favicon.svg, robots.txt, etc.)
  copyDirRecursive(PUBLIC_DIR, DIST_DIR);

  // Keep unversioned URLs working for previously cached HTML.
  const assetVersion = clientVersion(CLIENT_DIR);
  copyDirRecursive(CLIENT_DIR, path.join(DIST_DIR, 'assets'));
  copyDirRecursive(CLIENT_DIR, path.join(DIST_DIR, 'assets', assetVersion));

  const allSlugs = wiki.docs.map((d) => d.slug);

  // 1. Home page (/)
  writeOut(
    'index.html',
    renderLayout({
      canonicalPath: '/',
      activeNav: 'home',
      assetVersion,
      allSlugs,
      isDev,
      contentHtml: renderHomePage(wiki),
    })
  );

  // 2. Full Knowledge Graph Explorer (/graph/)
  writeOut(
    'graph/index.html',
    renderLayout({
      title: '연결 그래프',
      description: 'hwikipedia 문서 간 연결 그래프',
      canonicalPath: '/graph/',
      activeNav: 'graph',
      assetVersion,
      allSlugs,
      isDev,
      contentHtml: renderGraphPage(wiki),
    })
  );

  // 3. All Documents Archive (/docs/)
  writeOut(
    'docs/index.html',
    renderLayout({
      title: '문서 목록',
      description: 'hwikipedia 전체 문서 목록',
      canonicalPath: '/docs/',
      activeNav: 'docs',
      assetVersion,
      allSlugs,
      isDev,
      contentHtml: renderDocsArchivePage(wiki),
    })
  );

  // 4. Individual Wiki Pages (/w/<slug>/)
  for (const doc of wiki.docs) {
    writeOut(
      path.join('w', doc.slug, 'index.html'),
      renderLayout({
        title: doc.title,
        description: doc.summary,
        canonicalPath: `/w/${encodeURIComponent(doc.slug)}/`,
        currentSlug: doc.slug,
        hasMotion: doc.features.includes('motion'),
        hasLab: doc.features.includes('lab'),
        assetVersion,
        allSlugs,
        isDev,
        contentHtml: renderDocPage(doc),
      })
    );
  }

  // 5. Custom 404 page
  writeOut(
    '404.html',
    renderLayout({
      title: '문서를 찾을 수 없습니다',
      canonicalPath: '/404.html',
      assetVersion,
      allSlugs,
      isDev,
      contentHtml: render404Page(),
    })
  );

  // 6. Static JSON endpoints
  writeOut('api/graph.json', JSON.stringify(wiki.graphData));
  writeOut('api/search.json', JSON.stringify(wiki.searchData));
  writeOut('api/previews.json', JSON.stringify(wiki.previewsData));

  const elapsedMs = Math.round(performance.now() - start);
  if (!silent) {
    console.log(
      `✓ hwikipedia 빌드 완료 (${elapsedMs}ms) — 문서 ${wiki.stats.docCount}편 · 연결 ${wiki.stats.edgeCount}개 · 미작성 ${wiki.stats.missingCount}개`
    );
    if (wiki.diagnostics.warnings.length > 0) {
      for (const warn of wiki.diagnostics.warnings) {
        console.warn(`  ⚠ ${warn}`);
      }
    }
  }

  return { ok: true, wiki, elapsedMs };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildSite({ isDev: false });
}
