/**
 * Local dev & preview static server for wiki.h4o.kim (Zero dependencies)
 * Usage:
 *   node scripts/dev.mjs            -> dev server with watch + live reload (SSE)
 *   node scripts/dev.mjs --preview  -> static preview server of production build
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { buildSite, CONTENT_DIR, DIST_DIR, PUBLIC_DIR, ROOT_DIR } from './build.mjs';

const isPreview = process.argv.includes('--preview');
const portIdx = process.argv.indexOf('--port');
const PORT =
  portIdx !== -1 && process.argv[portIdx + 1]
    ? Number(process.argv[portIdx + 1])
    : Number(process.env.PORT || 4321);
const HOST = '127.0.0.1';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.txt': 'text/plain; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon',
};

// Initial build
buildSite({ isDev: !isPreview });

const sseClients = new Set();

function resolveDistFile(rawUrlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawUrlPath.split('?')[0]);
  } catch {
    return null;
  }

  const normalized = path.posix.normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, '');
  let target = path.join(DIST_DIR, normalized);

  if (!target.startsWith(DIST_DIR)) return null;

  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    const idx = path.join(target, 'index.html');
    if (fs.existsSync(idx)) return idx;
  }

  if (fs.existsSync(target) && fs.statSync(target).isFile()) {
    return target;
  }

  // Fallback for missing trailing slash (e.g. /w/conways-law -> /w/conways-law/index.html)
  const dirIndex = path.join(target, 'index.html');
  if (fs.existsSync(dirIndex)) {
    return { redirect: `${decoded.replace(/\/?$/, '/')}` };
  }

  return null;
}

const server = http.createServer((req, res) => {
  const urlPath = req.url || '/';

  if (!isPreview && urlPath === '/__live_reload') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    });
    res.write('retry: 1000\n\n');
    sseClients.add(res);
    req.on('close', () => sseClients.delete(res));
    return;
  }

  const resolved = resolveDistFile(urlPath);
  if (resolved && typeof resolved === 'object' && resolved.redirect) {
    res.writeHead(301, { Location: resolved.redirect });
    res.end();
    return;
  }

  if (resolved && typeof resolved === 'string') {
    const ext = path.extname(resolved).toLowerCase();
    // Browsers seek into MP3s with single byte ranges.
    if (ext === '.mp3') {
      const size = fs.statSync(resolved).size;
      res.setHeader('Accept-Ranges', 'bytes');
      const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
      if (range) {
        const start = Number(range[1]);
        const end = Math.min(Number(range[2] || size - 1), size - 1);
        if (start > end) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + size });
          return res.end();
        }
        res.writeHead(206, { 'Content-Type': MIME[ext], 'Content-Length': end - start + 1,
          'Content-Range': `bytes ${start}-${end}/${size}` });
        return fs.createReadStream(resolved, { start, end }).pipe(res);
      }
      res.setHeader('Content-Length', size);
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
    });
    fs.createReadStream(resolved).pipe(res);
    return;
  }

  const notFoundPath = path.join(DIST_DIR, '404.html');
  if (fs.existsSync(notFoundPath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(notFoundPath).pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, HOST, () => {
  const modeLabel = isPreview ? '프리뷰' : '개발(자동 리로드)';
  console.log(`▶ hwikipedia ${modeLabel} 서버 실행 중: http://${HOST}:${PORT}/`);
});

if (!isPreview) {
  let timer = null;
  const triggerRebuild = (changed) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      console.log(`↻ 변경 감지 (${changed || 'file'}) — 다시 빌드 중…`);
      const res = buildSite({ isDev: true });
      if (res.ok) {
        for (const client of sseClients) {
          client.write('data: reload\n\n');
        }
      }
    }, 120);
  };

  for (const watchTarget of [CONTENT_DIR, PUBLIC_DIR, path.join(ROOT_DIR, 'src')]) {
    if (fs.existsSync(watchTarget)) {
      fs.watch(watchTarget, { recursive: true }, (_, filename) => {
        triggerRebuild(filename);
      });
    }
  }
}
