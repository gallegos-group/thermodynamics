// Fixed point of x = map(x) by Picard steps with Anderson mixing: the last few residuals are combined to cancel each other.
// map may return undefined when x leaves the physical range; the step is then halved. A start outside it does not converge.
export function fixedPoint(map, start, { mix = .1, depth = 6, tolerance = 1e-8, limit = 2000, largest = 1 } = {}) {
  const n = start.length;
  let x = Float64Array.from(start), base = x, stride, xs = [], rs = [], iterations = 0, error = Infinity;
  for (; iterations < limit; iterations++) {
    let image = map(x);
    for (let tries = 0; !image && tries < 40; tries++) {
      if (!stride) return { x, iterations, error, converged: false };
      stride = stride.map(value => value / 2);
      x = base.map((value, i) => value + stride[i]);
      xs = []; rs = [];
      image = map(x);
    }
    if (!image) break;
    const r = new Float64Array(n);
    error = 0;
    for (let i = 0; i < n; i++) { r[i] = image[i] - x[i]; error = Math.max(error, Math.abs(r[i])); }
    if (error < tolerance) return { x, iterations, error, converged: true };
    xs.push(x); rs.push(r);
    if (xs.length > depth) { xs.shift(); rs.shift(); }
    const m = xs.length - 1, step = new Float64Array(n);
    let weights = [];
    if (m > 0) {
      // Least squares over differences to the newest residual.
      const a = Array.from({ length: m }, () => new Float64Array(m + 1));
      for (let p = 0; p < m; p++) {
        for (let q = p; q < m; q++) {
          let sum = 0;
          for (let i = 0; i < n; i++) sum += (r[i] - rs[p][i]) * (r[i] - rs[q][i]);
          a[p][q] = a[q][p] = sum;
        }
        let sum = 0;
        for (let i = 0; i < n; i++) sum += (r[i] - rs[p][i]) * r[i];
        a[p][m] = sum;
      }
      for (let p = 0; p < m; p++) a[p][p] *= 1 + 1e-10;
      weights = solve(a, m);
    }
    for (let i = 0; i < n; i++) {
      let dx = 0, dr = 0;
      for (let p = 0; p < weights.length; p++) { dx += weights[p] * (x[i] - xs[p][i]); dr += weights[p] * (r[i] - rs[p][i]); }
      step[i] = mix * (r[i] - dr) - dx;
    }
    let size = 0;
    for (let i = 0; i < n; i++) size = Math.max(size, Math.abs(step[i]));
    if (!Number.isFinite(size)) { xs = []; rs = []; for (let i = 0; i < n; i++) step[i] = mix * r[i]; size = mix * error; }
    const scale = size > largest ? largest / size : 1;
    base = x; stride = step.map(value => scale * value);
    x = base.map((value, i) => value + stride[i]);
  }
  return { x, iterations, error, converged: false };
}

function solve(a, m) {
  for (let c = 0; c < m; c++) {
    let pivot = c;
    for (let r = c + 1; r < m; r++) if (Math.abs(a[r][c]) > Math.abs(a[pivot][c])) pivot = r;
    [a[c], a[pivot]] = [a[pivot], a[c]];
    if (Math.abs(a[c][c]) < 1e-300) return [];
    for (let r = 0; r < m; r++) {
      if (r === c) continue;
      const f = a[r][c] / a[c][c];
      for (let k = c; k <= m; k++) a[r][k] -= f * a[c][k];
    }
  }
  return a.map((row, i) => row[m] / row[i]);
}
