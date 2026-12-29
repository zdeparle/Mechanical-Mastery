export const cases: Record<string, (rows: number[][]) => number[]> = {
  '01': (r) => {
    const diff = r.slice(0, 5).map(([, x, y]) => y - x)
    const B = 2 ** 53
    return [
      Math.max(...diff.map(Math.abs)),
      Math.max(...diff.slice(1).map((x, i) => Math.abs(x - diff[i]))),
      B + r[6][1] - (B + r[5][1]),
    ]
  },
  '05': (r) => {
    const [[x, y], [u, v]] = r
    const b = (x * v - u * y) / (x * u ** 3 - u * x ** 3),
      a = (v - b * u ** 3) / u
    const f = (x: number) => x * (a + b * x * x) - 12
    const next = (q: number) => q - f(q) / (a + 3 * b * q * q)
    let lo = u,
      hi = r[2][0],
      q = lo
    const start = next(q)
    for (let k = 0; k < 20 && Math.abs(f(q)) >= 0.01; k++) {
      let v = next(q)
      q = v < lo || v > hi ? (hi + lo) / 2 : v
      if (f(q) < 0) lo = q
      else hi = q
    }
    return [b, start, q]
  },
  '09': (r) => {
    const sim = (h: number) =>
      r
        .filter((_, i) => i % h === 0)
        .reduce((s, [x, a, b], i) => s + (h * (a - b) * (x === 0 || x === 8 ? 1 : i % 2 ? 4 : 2)) / 3, 0)
    const coarse = r.filter((_, i) => i % 2 === 0)
    const trap = coarse
      .slice(1)
      .reduce((s, [x, y, z], i) => s + ((x - coarse[i][0]) * (y - z + coarse[i][1] - coarse[i][2])) / 2, 0)
    return [trap, sim(1), (sim(1) - sim(2)) / 15]
  },
  '12': (r) => {
    const first = r.map(([n, t]) => n * (t - 20) * 0.4 * 1.5)
    const [n, t, u] = r[3]
    const second = 2 * first[3] - (0.6 * n * (u - 20)) / 2
    return [
      first[2],
      Math.log(Math.abs((first[0] - first[1]) / (first[1] - first[2]))) / Math.log(2),
      second - 60,
    ]
  },
}
