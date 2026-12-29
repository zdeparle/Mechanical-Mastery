const sum = (v: number[]) => v.reduce((a, b) => a + b, 0)
const mean = (v: number[]) => sum(v) / v.length

function assignments(items: number[]): number[][] {
  if (!items.length) return [[]]
  return items.flatMap((value, k) =>
    assignments(items.filter((_, j) => j !== k)).map((tail) => [value, ...tail]),
  )
}

// Compute all numeric keys independently, in displayed table units.
export const cases: Record<string, (rows: number[][]) => number[]> = {
  '02': (rows) => {
    const lot = rows.filter(([i]) => i <= 4)
    const inside = lot
      .flatMap(([, m, c]) => [m - 4, m + 4, c - 6, c + 6])
      .map((x) => 45 - Math.abs(x))
    const largest = (pairs: number[]) =>
      Math.max(
        ...lot.map(([, m], i) => {
          const c = pairs[i]
          const upper = m + 4 - (c - 6),
            lower = m - 4 - (c + 6)
          return Math.max(upper, -lower)
        }),
      )
    const original = lot.map((a) => a[2])
    return [Math.min(...inside), largest(original), Math.min(...assignments(original).map(largest))]
  },
  '05': (rows) => {
    const fit = rows.filter(([rev]) => rev === 1)
    const t = fit.map((q) => q[1] / 1000),
      l = fit.map((q) => Math.log(q[2]))
    const alpha =
      -sum(t.map((x, i) => (x - mean(t)) * (l[i] - mean(l)))) /
      sum(t.map((x) => (x - mean(t)) ** 2))
    const omega = (2 * Math.PI * (t.length - 1)) / (t.at(-1)! - t[0]),
      P = fit[0][2]
    const phase = -Math.atan(alpha / omega),
      a = P / Math.cos(phase)
    const position = (u: number, p: number) => a * Math.exp(-alpha * u) * Math.cos(omega * u + p)
    const start = 0.05 / 50 - 0.0004 / 2,
      stop = start + 0.0004
    const travel = (p: number) => position(stop, p) - position(start, p)
    const velocity = (p: number) => a * (-alpha * Math.cos(p) - omega * Math.sin(p))
    // The two orthogonal starting phases give the sine and cosine coefficient pair directly.
    const extra = Math.hypot(travel(0), travel(Math.PI / 2))
    const base = (stop - start) * 50000
    return [
      alpha,
      Math.hypot(velocity(0), velocity(Math.PI / 2)) / 1000,
      base + extra,
      (P * (25 - base)) / extra,
    ]
  },
  '08': (rows) => {
    const outer = rows.flatMap(([, , m, p]) => [m, p])
    const guarded = Math.max(...outer.map((x) => x + 2 + 3), ...outer.map((x) => -x + 2 + 3))
    const mid = rows.filter(([, x]) => x === 300)
    // Fit a signed gradient to the two mean outer indications using metres throughout.
    const gradient = (mean(mid.map((q) => q[3] * 1e-6)) - mean(mid.map((q) => q[2] * 1e-6))) / 0.36
    const variation = rows
      .filter(([pass]) => pass === 1)
      .flatMap(([, x, m, p]) => {
        const b = rows.find(([pass, u]) => pass === 2 && u === x)!
        return [Math.abs(m - b[2]), Math.abs(p - b[3])]
      })
    // Enumerate the corners of the four-error box, retaining the same datum in all three terms.
    let threshold = 0
    for (const d of [-3, 3])
      for (const u of [-2, 2])
        for (const v of [-2, 2])
          for (const w of [-2, 2])
            threshold = Math.max(threshold, Math.abs(d + u - (d + v + (d + w)) / 2))
    return [guarded, -gradient, Math.max(...variation), threshold]
  },
  '12': (rows) => {
    const sample = rows.filter(([b]) => b <= 4)
    const usable = ([, , , mark, link, both]: number[]) => 6 - (mark - both + (link - both) + both)
    const rates = (slice: number[]) => {
      const selected = sample.filter(([b]) => slice.includes(b))
      return [1, 2].map((path) => {
        const subset = selected.filter(([, p]) => p === path)
        return sum(subset.map((q) => q[2])) / sum(subset.map(usable))
      })
    }
    const difference = (ids: number[]) => {
      const [a, b] = rates(ids)
      return a - b
    }
    const blocks = [...new Set(sample.map((q) => q[0]))]
    return [
      sum(sample.filter(([, p]) => p === 1).map(usable)),
      difference(blocks),
      mean(blocks.map((i) => difference([i]))),
    ]
  },
}
