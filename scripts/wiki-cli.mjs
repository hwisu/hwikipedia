/**
 * Wiki inspection & validation CLI for AI agents and humans.
 * Commands:
 *   node scripts/wiki-cli.mjs list   -> Compact table of all docs, aliases, links & missing seeds
 *   node scripts/wiki-cli.mjs check  -> Validate frontmatter, key collisions, and orphan warnings
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileWiki, loadRawWikiFiles } from '../src/lib/wiki-core.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.resolve(__dirname, '..', 'content', 'wiki');

const cmd = process.argv[2] || 'list';
const rawEntries = loadRawWikiFiles(CONTENT_DIR);
const wiki = compileWiki(rawEntries, { publicDir: path.resolve(__dirname, '..', 'public') });

if (cmd === 'list') {
  console.log(`\n📚 hwikipedia 문서 목록 (총 ${wiki.stats.docCount}편 · 양방향 연결 ${wiki.stats.edgeCount}개)\n`);
  console.log('SLUG | 제목 | 분야 | 별칭 | 발신/역링크');
  console.log('--- | --- | --- | --- | ---');
  for (const doc of wiki.docs) {
    const aliasStr = doc.aliases.length > 0 ? doc.aliases.join(', ') : '-';
    console.log(
      `${doc.slug} | ${doc.title} | ${doc.category} | ${aliasStr} | out:${doc.outgoing.length} / in:${doc.backlinks.length}`
    );
  }

  console.log(`\n🌱 미작성 씨앗 키워드 (총 ${wiki.missingKeywords.length}개)`);
  if (wiki.missingKeywords.length === 0) {
    console.log('  (없음)');
  } else {
    for (const seed of wiki.missingKeywords) {
      const sources = seed.mentionedIn.map((m) => m.title).join(', ');
      console.log(`  - [[${seed.keyword}]] (${seed.count}회 언급: ${sources})`);
    }
  }
  console.log('');
  process.exit(0);
}

if (cmd === 'check') {
  const { errors, warnings, orphanSlugs } = wiki.diagnostics;

  console.log(`🔍 hwikipedia 무결성 검사 결과`);
  console.log(
    `   문서: ${wiki.stats.docCount}편 | 연결: ${wiki.stats.edgeCount}개 | 씨앗 키워드: ${wiki.stats.missingCount}개 | 고립 문서: ${orphanSlugs.length}편`
  );

  if (warnings.length > 0) {
    console.log(`\n⚠ 경고 (${warnings.length}건):`);
    for (const w of warnings) console.log(`  - ${w}`);
  }

  if (errors.length > 0) {
    console.error(`\n❌ 오류 (${errors.length}건):`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }

  console.log('✅ 치명적 오류 0건 — 모든 frontmatter와 위키링크 키가 정상입니다.');
  process.exit(0);
}

console.error(`알 수 없는 명령: ${cmd}\n사용법: node scripts/wiki-cli.mjs [list|check]`);
process.exit(1);
