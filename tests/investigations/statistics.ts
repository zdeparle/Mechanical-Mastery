export const cases: Record<string, (rows: number[][]) => number[]> = {
  '02': (r) => {
    const rate = (line: number, kind?: number) => {
      const rows = r.filter(([p, l, c]) => p !== 3 && l === line && (kind === undefined || kind === c))
      return rows.reduce((a, x) => a + x[4], 0) / rows.reduce((a, x) => a + x[3], 0)
    }
    const n = (i: number) => 400 * rate(i, 0) + 600 * rate(i, 1)
    return [100 * rate(2), n(1) / 10, n(1) - n(2)]
  },
  '05': (r) => {
    const n = 6,
      a = r.slice(0, n),
      varOf = (v: number[]) =>
        v.reduce((s, x, i) => s + v.slice(i + 1).reduce((t, y) => t + (x - y) ** 2, 0), 0) /
        (v.length * (v.length - 1))
    const s = varOf(a.map(([, x, y]) => x + y)),
      ind = varOf(a.map((v) => v[1])) + varOf(a.map((v) => v[2]))
    return [(s - ind) / 2, Math.sqrt(ind), Math.sqrt(s)]
  },
  '08': (r) => {
    const n = r.length
    const z = r.reduce((s, v) => s + v[1], 0) / (6 * Math.sqrt(n))
    let count = 1
    while ((1.645 * 6) / Math.sqrt(count) > 4 - (0.842 * 6) / Math.sqrt(count)) count++
    return [z, 100 * (0.05 * 0.95 + 0.95 * 0.05 + 0.05 ** 2), count]
  },
  '13': (r) => {
    const a = r.slice(0, 6).map((v) => v.slice(1)),
      s = (v: number[]) => v.reduce((z, x) => z + x, 0)
    const mean = s(a.flat()) / a.flat().length,
      total = s(a.flat().map((x) => (x - mean) ** 2))
    const ss = a.reduce((v, x) => v + s(x.map((y) => y * y)) - s(x) ** 2 / x.length, 0)
    const w = ss / 12,
      b = ((total - ss) / 5 - w) / 3
    return [w, b, Math.sqrt((2 * b + w) / 24)]
  },
}
