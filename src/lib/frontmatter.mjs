/**
 * Pure ESM YAML frontmatter parser for personal wiki markdown files.
 * Supports quoted/unquoted scalars, inline arrays, and block lists.
 */

function stripQuotes(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    const inner = trimmed.slice(1, -1);
    if (trimmed.startsWith('"')) {
      return inner
        .replace(/\\"/g, '"')
        .replace(/\\n/g, '\n')
        .replace(/\\\\/g, '\\');
    }
    return inner.replace(/''/g, "'");
  }
  return trimmed;
}

function parseInlineArray(raw) {
  const inner = raw.slice(1, -1).trim();
  if (!inner) return [];
  const items = [];
  let current = '';
  let quote = null;

  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (quote) {
      if (ch === '\\' && quote === '"' && i + 1 < inner.length) {
        current += ch + inner[i + 1];
        i += 1;
      } else if (ch === quote) {
        current += ch;
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === ',') {
      const val = stripQuotes(current);
      if (val !== '') items.push(val);
      current = '';
    } else {
      current += ch;
    }
  }

  const last = stripQuotes(current);
  if (last !== '') items.push(last);
  return items;
}

function parseScalar(raw) {
  const trimmed = raw.trim();
  if (trimmed === '') return '';
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    return parseInlineArray(trimmed);
  }
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  return stripQuotes(trimmed);
}

/**
 * @param {string} rawInput
 * @returns {{ data: Record<string, any>, content: string }}
 */
export function parseFrontmatter(rawInput) {
  const normalized = String(rawInput ?? '')
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .normalize('NFC');

  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized };
  }

  const closingIndex = normalized.indexOf('\n---', 3);
  if (closingIndex === -1) {
    return { data: {}, content: normalized };
  }

  const afterClosing = normalized.slice(closingIndex + 4);
  if (afterClosing !== '' && !afterClosing.startsWith('\n')) {
    return { data: {}, content: normalized };
  }

  const yamlBlock = normalized.slice(4, closingIndex);
  const content = afterClosing.startsWith('\n') ? afterClosing.slice(1) : afterClosing;

  const data = {};
  const lines = yamlBlock.split('\n');
  let currentListKey = null;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    if (currentListKey && /^\s*-\s+/.test(line)) {
      const itemVal = line.replace(/^\s*-\s+/, '');
      data[currentListKey].push(stripQuotes(itemVal));
      continue;
    }

    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) {
      currentListKey = null;
      continue;
    }

    const key = line.slice(0, colonIndex).trim();
    const rawVal = line.slice(colonIndex + 1).trim();

    if (rawVal === '') {
      data[key] = [];
      currentListKey = key;
    } else {
      data[key] = parseScalar(rawVal);
      currentListKey = null;
    }
  }

  return { data, content };
}
