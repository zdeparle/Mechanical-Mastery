export const cases: Record<string, (rows: number[][]) => number[]> = {
  '02': (r) => {
    const line = (j: number) => {
      const p = r[j],
        q = r[j + 2],
        u = [2, 3, 4].map((k) => (q[k] - p[k]) / (q[1] - p[1]))
      return { u, a: u.map((x, i) => p[2 + i] - p[1] * x) }
    }
    const A = line(0),
      B = line(3),
      dot = (x: number[], y: number[]) => x.reduce((z, t, i) => z + t * y[i], 0)
    const d = B.a.map((x, k) => x - A.a[k]),
      aa = dot(A.u, A.u),
      ab = dot(A.u, B.u),
      bb = dot(B.u, B.u)
    const s = (ab * dot(A.u, d) - aa * dot(B.u, d)) / (aa * bb - ab * ab),
      t = (dot(A.u, d) + s * ab) / aa
    const dist = Math.hypot(...d.map((x, i) => x + s * B.u[i] - t * A.u[i]))
    return [dist, s, dist - 2.5 - 3.5 - 2 * (0.05 + 0.02)]
  },
  '06': (r) => {
    const [zero, u, v, m] = r
    const p = zero[2],
      a = (u[2] - p) / u[0] ** 2,
      b = (v[2] - p) / v[1] ** 2,
      c = (m[2] - u[2] - v[2] + p) / (m[0] * m[1])
    const f = (x: number) => p + a * x * x + b * (6 - x) ** 2 + c * x * (6 - x)
    const xv = (f(0) - f(2)) / (2 * (f(2) - 2 * f(1) + f(0))) + 1
    return [c, xv, Math.min(f(1), f(3.5), xv >= 1 && xv <= 3.5 ? f(xv) : Infinity)]
  },
  '09': (r) => {
    const segments = r.slice(1).map(([u, x, w, s], j) => {
      const [, x0, w0, s0] = r[j]
      return [((x - x0) * (w + w0)) / 2, ((x - x0) * (w * s + (w + w0) * (s + s0) + w0 * s0)) / 6]
    })
    const total = (k: number, n = segments.length) => segments.slice(0, n).reduce((a, y) => a + y[k], 0)
    return [total(0), total(1), Math.max(...r.slice(-3).map(([u, , , , v]) => Math.abs(v - total(1, u))))]
  },
  '12': (r) => {
    const area = (r[2][0] - r[0][0]) * (r[6][1] - r[0][1])
    const rot = (r[4][3] - r[6][3]) / (r[4][0] - r[6][0]) - (r[4][2] - r[2][2]) / (r[4][1] - r[2][1])
    const line = (full: boolean) =>
      r.slice(1).reduce((s, p, j) => {
        const q = r[j],
          dx = p[0] - q[0],
          dy = p[1] - q[1]
        return s + ((p[2] + q[2]) * (full ? dx : dy) + (p[3] + q[3]) * (full ? dy : -dx)) / 2
      }, 0)
    return [rot * area, line(true), line(false)]
  },
}
