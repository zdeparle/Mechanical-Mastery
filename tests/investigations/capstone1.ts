const sum = (v: number[]) => v.reduce((a, b) => a + b, 0)

// Solve from the supplied records. All arithmetic uses the units asked for in the prompt.
export const cases: Record<string, (rows: number[][]) => number[]> = {
  '04': (rows) => {
    // Each unbroken suffix since a possible idle instant gives a lower bound.
    // Grants at the end of the *current* interval cannot relieve its peak.
    const early = rows.filter(([i]) => i <= 8)
    const arriving = (durationMs: number) => ((durationMs / 1000) * 50) / 0.1
    let peak = 0
    for (let i = 0; i < early.length; i++)
      for (let j = 0; j <= i; j++) {
        const elapsed = early[i][1] - (j === 0 ? 0 : early[j - 1][1])
        peak = Math.max(peak, arriving(elapsed) - sum(early.slice(j, i).map((row) => row[2])))
      }
    return [
      sum(early.map((row) => row[2])) - arriving(early.at(-1)![1]),
      peak,
      peak * (4000 * 2 + 64),
    ]
  },
  '06': (rows) => {
    const early = rows.filter(([s]) => s <= 2)
    const eligible = early.filter(([, id]) =>
      early.every(([, k, t, , marks]) => k !== id || (marks === 12 && t / 10 <= 90)),
    )
    const scores = (state: number) =>
      eligible
        .filter(([s]) => s === state)
        .sort((a, b) => a[1] - b[1])
        .map(([, , occupied, h]) => 0.6 * (100 - (occupied / 10 - 60) * 2.5) + 0.4 * (100 - 10 * h))
    const [a, b] = scores(1),
      [c, d] = scores(2)
    return [a - b, (a - b) / (a - b + d - c), Math.max(0, b - a, d - c)]
  },
  '10': (rows) => {
    const trace = rows.filter(([trial]) => trial === 1)
    const first = trace[0],
      last = trace.at(-1)!
    const points = [2, 3].map((k) => {
      const tau = (last[1] - first[1]) / Math.log(first[k] / last[k])
      const third = [0, 60, 120].reduce((v, s) => v + first[k] * Math.exp(-s / tau), 0)
      // Independent bisection on the limiting peak for this patch.
      let lo = 0,
        hi = 600
      for (let i = 0; i < 70; i++) {
        const dt = (lo + hi) / 2
        if (first[k] / -Math.expm1(-dt / tau) + 0.05 > 2) lo = dt
        else hi = dt
      }
      return { tau, third, interval: hi }
    })
    return [
      points[1].tau,
      Math.max(...points.map((p) => p.third)),
      Math.max(...points.map((p) => p.interval)),
    ]
  },
  '13': (rows) => {
    const normal = rows.filter(([, , added]) => added === 0)
    const means = new Map<number, number>()
    for (const [x, , , e] of normal) means.set(x, (means.get(x) ?? 0) + e / 2)
    // Regress signed error on speed after subtracting the two means at each location.
    const delay =
      -sum(normal.map(([x, v, , e]) => (v - 37.5) * (e - means.get(x)!))) /
      sum(normal.map(([, v]) => (v - 37.5) ** 2))
    const cruise = normal.filter(([, v]) => v === 50)
    const lower = cruise.map(([x, v, , e]) => {
      const [, u, , slow] = normal.find(([k, s]) => k === x && s !== v)!
      return (v * (slow - 1 - (e + 1))) / (v - u)
    })
    return [
      delay,
      Math.max(...lower),
      Math.max(...cruise.flatMap(([, , , e]) => [Math.abs(e - 1), Math.abs(e + 1)])),
    ]
  },
}
