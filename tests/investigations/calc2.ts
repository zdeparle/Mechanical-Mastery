export const cases: Record<string, (rows: number[][]) => number[]> = {
  '01': (r) => {
    const k = Math.log(2),
      H = ((r[1][1] * 2 ** r[1][0]) / r[1][0] + (r[2][1] * 2 ** r[2][0]) / r[2][0]) / 2
    const area = (t: number) => {
      const n = 1024,
        h = t / n
      let y = 0
      for (let j = 0; j <= n; j++)
        y += (j === 0 || j === n ? 1 : j % 2 ? 4 : 2) * j * h * H * Math.exp(-k * j * h)
      return (y * h) / 3
    }
    return [H, area(r[4][0]), r[6][2] - area(r[6][0])]
  },
  '05': (r) => {
    const [a, b, c] = r,
      K = (a[1] * Math.sqrt(a[0]) + b[1] * Math.sqrt(b[0]) + c[1] * Math.sqrt(c[0])) / 3
    const X = r.at(-1)![0],
      F = (x: number) => 0.02 * 2 * K * Math.sqrt(x)
    let lo = 0,
      hi = X
    for (let i = 0; i < 80; i++) {
      const x = (lo + hi) / 2
      if (F(x) <= 0.01 * F(X)) lo = x
      else hi = x
    }
    return [K, F(X), lo * 1000]
  },
  '09': (r) => {
    const area = (stride: number) => {
      let a = 0
      for (let j = stride; j < r.length; j += stride) {
        const [x, u] = r[j - stride],
          [y, v] = r[j]
        a += ((((y - x) * Math.PI) / 180) * (u * u + (u + v) ** 2 + v * v)) / 12
      }
      return a
    }
    const errors = r.flatMap(([, v], j) => (j % 2 ? [Math.abs(v - (r[j - 1][1] + r[j + 1][1]) / 2)] : []))
    return [Math.max(...errors), area(2), area(1) - area(2)]
  },
  '13': (r) => {
    const term = (x: number, n: number) =>
      r.reduce((s, [, h, c]) => {
        let v = c
        for (let k = 0; k < n; k++) v *= x / h
        return s + v
      }, 0)
    const quad = (x: number) => term(x, 0) + term(x, 1) + term(x, 2)
    return [term(1, 1), quad(0.2), r.reduce((s, [, h, c]) => s + (c * h) / (h - 0.4), 0) - quad(0.4)]
  },
}
