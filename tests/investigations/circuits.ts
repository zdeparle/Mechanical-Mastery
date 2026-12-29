export const cases: Record<string, (rows: number[][]) => number[]> = {
  '03': (r) => {
    const j = r.slice(0, 2).map(([, a, b, , i]) => b / 4 - i)
    const R = (r[0][1] - r[0][2] - (r[1][1] - r[1][2])) / (j[0] - j[1])
    const extra = (k: number) => {
      const [, a, b, ia, ib] = r[k]
      return ia + ib - (2 * a + b) / 4
    }
    return [R, extra(4), extra(5) - 0.4]
  },
  '06': (r) => {
    const a = r[2][1] / r[1][1],
      tau = (r[2][0] - r[1][0]) / Math.log(1 / a)
    let x = r[0][1],
      third = 0
    for (let k = 0; k < 70; k++) {
      x = 4 - (4 - x) * a
      if (k === 2) third = x
      if (k !== 69) x *= a
    }
    return [tau, third, x]
  },
  '08': (r) => {
    const pair = (mode: number, i: number) =>
      r.filter(([m, b]) => m === mode && b).reduce((s, v) => s + v[i], 0)
    const f = (2 * Math.PI * 50 * 24) / 1e6,
      q = pair(1, 4),
      p = pair(1, 3)
    let lo = 0,
      hi = -q / f
    for (let i = 0; i < 60; i++) {
      const x = (lo + hi) / 2
      if (Math.cos(Math.atan2(q + f * x, p)) > 0.9) hi = x
      else lo = x
    }
    return [p * 24, pair(2, 4) + f * r[5][2], hi]
  },
  '13': (r) => {
    const codes = Array.from({ length: 256 }, (_, i) => i)
    const high = codes.filter((i) => 10 * i - 8 >= 1300)[0],
      low = codes.filter((i) => 10 * i + 18 <= 1260).at(-1)!
    const seq = [0, ...r.map(([, c]) => (c >= high ? 1 : c <= low ? 0 : -1)).filter((v) => v >= 0)]
    return [high, low, seq.slice(1).reduce((s, v, i) => s + Math.abs(v - seq[i]), 0)]
  },
}
