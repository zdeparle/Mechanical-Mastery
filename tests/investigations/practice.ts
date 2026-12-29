export const cases: Record<string, (rows: number[][]) => number[]> = {
  '01': (r) => {
    const byWindow = r.map(([, q]) => [Math.floor((q + 23) / 24), q])
    const net = (n: number) => byWindow.slice(0, n).reduce((v, [k, m]) => v + m * (8 - 1.5) - 90 * k, -180)
    return [byWindow.slice(0, 6).reduce((s, v) => s + v[0], 0), net(6), net(8)]
  },
  '05': (r) => {
    const v = r.map(([, a, b, c, d]) => b + d - a - c)
    const future = (g: number) => v.reduce((z, x) => z * g + x, 0)
    let g = 1.1
    for (let k = 0; k < 12; k++) g -= future(g) / ((future(g + 1e-5) - future(g - 1e-5)) / 2e-5)
    return [future(1.1) / 1.1 ** 4, (g - 1) * 100, r[4][4] - future(1.1)]
  },
  '10': (r) => {
    const by = (g: number) => r.filter((v) => v[1] === g)
    const number = (g: number) => by(g).reduce((s, v) => s + v[2], 0)
    const riders = (g: number) => by(g).reduce((v, [, , n, a, b]) => v + n * ((a - b) * 0.3 - 0.5), 0)
    const net = riders(0) + riders(1) - (340 - 0.5 * (number(0) + number(1)))
    return [(net + 340) / 0.3, net, 340 + 50 - 0.5 * number(0)]
  },
  '13': (r) => {
    const n = r.filter(([, k, a, b]) => k === 8 && Math.max(Math.abs(a), Math.abs(b)) <= 0.3).length
    const bound = (m: number) => {
      let lo = 0,
        hi = 1
      for (let i = 0; i < 60; i++) {
        const p = (lo + hi) / 2
        if ((1 - p) ** m > 0.05) lo = p
        else hi = p
      }
      return hi * 100
    }
    return [n, bound(r.length), bound(r.reduce((s, v) => s + v[1], 0))]
  },
}
