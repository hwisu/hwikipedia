// All markup here is authored in code. Lab inputs are bounded numbers or six-digit sRGB.
export const green = 'var(--accent)',
  amber = 'var(--lab-gold)',
  muted = 'var(--border-strong)';
export const fmt = (value, digits = 2) =>
  (Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value).toLocaleString('ko-KR', {
    maximumFractionDigits: digits,
  });
export const pct = (x) => fmt(x * 100) + '%';
export const seq = (length, fn) => Array.from({ length }, (_, i) => fn(i));
export const radians = (degrees) => (degrees * Math.PI) / 180;
export const field = (label, unit, min, max, step, value) => ({ label, unit, min, max, step, value });
export const lab = (title, hint, fields, draw, examples = {}) => ({ title, hint, fields, draw, examples });
export const view = (plot, result, note) => ({ plot, result, note });
export const svg = (body, height = 180) =>
  `<svg aria-hidden="true" viewBox="0 0 400 ${height}" class="lab-svg">${body}</svg>`;
export const line = (x1, y1, x2, y2, color = muted, width = 1, dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="${dash || 'none'}"/>`;
export const dot = (x, y, r = 4, color = green) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
export const label = (x, y, title, anchor = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}">${title}</text>`;
export const box = (x, y, w, h, fill = green, opacity = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${opacity}"/>`;
export function bars(rows, ceiling = Math.max(1, ...rows.map((row) => row[1]))) {
  return rows
    .map(
      ([name, value, display], i) =>
        `<div class="lab-bar"><span>${name}</span><b>${display ?? fmt(value)}</b>
      <div><i style="width:${(100 * value) / ceiling}%;background:${i % 2 ? amber : green}"></i></div></div>`,
    )
    .join('');
}

// Curves share a linear scale. Series include both endpoints and are evenly sampled.
export function curves(series, xEnd, unit, { low = 0, high, xStart = '0', marker } = {}) {
  const ys = series.flatMap((s) => s[1]);
  const floor = Math.min(...ys, low);
  const ceil = high ?? Math.max(...ys, floor + 0.001);
  const y = (v) => 145 - (125 * (v - floor)) / (ceil - floor);
  const x = (fraction) => 68 + 320 * fraction;
  const ticks = [ceil, (ceil + floor) / 2, floor];
  const graph =
    ticks
      .map(
        (t) =>
          line(68, y(t), 388, y(t), muted, 1, '3 4') +
          label(61, y(t) + 5, t >= 100000 ? fmt(t / 10000, 1) + '만' : fmt(t, t > 1000 ? 0 : 2), 'end'),
      )
      .join('') +
    (floor < 0 && ceil > 0 ? line(68, y(0), 388, y(0)) : '') +
    label(68, 168, xStart, 'start') +
    label(388, 168, xEnd, 'end') +
    series
      .map(([, vs], i) => {
        const pts = vs
          .map((v, j) => [x(j / (vs.length - 1)), y(v)].map((n) => n.toFixed(2)).join(','))
          .join(' ');
        return (
          `<polyline points="${pts}" fill="none" stroke="${i ? amber : green}" stroke-width="3" stroke-linejoin="round" stroke-dasharray="${i ? '6 4' : 'none'}"/>` +
          dot(388, y(vs.at(-1)), 3.5, i ? amber : green)
        );
      })
      .join('') +
    (marker !== undefined ? line(x(marker), 12, x(marker), 146, 'currentColor', 1.5, '3 3') : '');
  const keys = series
    .map(([name], i) => `<span class="lab-key ${i ? 'dashed' : ''}">${name}</span>`)
    .join('');
  return `<div class="lab-keys">${keys}<small>${unit}</small></div>${svg(graph)}`;
}
