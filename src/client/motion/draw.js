// Each integer on the timeline is a complete, readable diagram.
// Intermediate frames are pure functions of time, including after a seek.
export const mint = '#70e3bf',
  gold = '#ffbb71',
  pink = '#ff898c',
  blue = '#9bc4ff';
export const ink = '#122c2b',
  paper = '#f1fbf7',
  dim = '#b0cac6',
  rail = '#446560',
  panel = '#1d3d3b';
export const scene = (title, guide, steps, draw) => ({ title, guide, steps, draw });
export const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const clamp = (x) => Math.min(1, Math.max(0, x));
export const mix = (a, b, t) => a + (b - a) * clamp(t);
export function ease(t) {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
}
export const num = (x) => Math.round(x * 100) / 100;
export const rect = (x, y, w, h, fill = panel, r = 6, stroke = 'none') =>
  `<rect x="${num(x)}" y="${num(y)}" width="${num(w)}" height="${num(h)}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
export const circle = (x, y, r, fill = mint, stroke = 'none', width = 1) =>
  `<circle cx="${num(x)}" cy="${num(y)}" r="${num(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
export const path = (d, color = rail, w = 2, dashes = 'none') =>
  `<path d="${d}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dashes}" fill="none"/>`;
export const line = (x, y, X, Y, ...opts) => path(`M${num(x)} ${num(y)}L${num(X)} ${num(Y)}`, ...opts);
export const txt = (x, y, s, c = paper, size = 16, anchor = 'middle') =>
  `<text x="${num(x)}" y="${num(y + size * 0.34)}" fill="${c}" text-anchor="${anchor}" font-size="${size}" font-weight="600">${s}</text>`;
export const fade = (opacity, markup) => `<g opacity="${num(clamp(opacity))}">${markup}</g>`;
export const tag = (cx, cy, s, c = mint, width = 72) =>
  rect(cx - width / 2, cy - 15, width, 30, c, 7) + txt(cx, cy, s, ink, 15);
export function arrow(x, y, X, Y, c = mint, w = 2) {
  const d = Math.hypot(X - x, Y - y);
  if (d < 1) return '';
  const a = Math.atan2(Y - y, X - x);
  return (
    line(x, y, X, Y, c, w) +
    [-1, 1]
      .map((sign) =>
        line(
          X,
          Y,
          X - Math.min(d / 2, 9) * Math.cos(a + sign * 0.54),
          Y - Math.min(d / 2, 9) * Math.sin(a + sign * 0.54),
          c,
          w,
        ),
      )
      .join('')
  );
}
export const ring = (x, y, c, r = 7) => circle(x, y, r + 3, ink, c, 2) + circle(x, y, r - 2, c);
export const cross = (x, y, c = pink) =>
  line(x - 6, y - 6, x + 6, y + 6, c, 3) + line(x - 6, y + 6, x + 6, y - 6, c, 3);
export const axis = (x1, y, x2) => line(x1, y, x2, y, rail, 1.6, '4 6');
export const svg = (body) =>
  `<svg viewBox="0 0 420 222" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${rect(0, 0, 420, 222, ink, 0)}${body}</svg>`;
