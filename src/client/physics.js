// A planar two-link arm in centimetres, with relative angles in radians.
export function arm(a, b) {
  const x = 30 * Math.cos(a),
    y = 30 * Math.sin(a);
  return [x, y, x + 20 * Math.cos(a + b), y + 20 * Math.sin(a + b)];
}
export function solveArm(x, y) {
  const cosB = (x * x + y * y - 1300) / 1200;
  if (Math.abs(cosB) > 1) return [];
  const b = Math.acos(cosB);
  return (Math.abs(cosB) === 1 ? [b] : [b, -b]).map((angle) => [
    Math.atan2(y, x) - Math.atan2(20 * Math.sin(angle), 30 + 20 * Math.cos(angle)),
    angle,
  ]);
}

// x'' + 2ζωx' + ω²x = 0, x(0)=1 and x'(0)=0.
export function displacement(t, z, w) {
  const u = t * w;
  if (z === 1) return (1 + u) * Math.exp(-u);
  const h = Math.sqrt(Math.abs(1 - z * z));
  if (z < 1) return Math.exp(-z * u) * (Math.cos(h * u) + (z / h) * Math.sin(h * u));
  return ((z + h) * Math.exp((-z + h) * u) - (z - h) * Math.exp((-z - h) * u)) / (2 * h);
}
