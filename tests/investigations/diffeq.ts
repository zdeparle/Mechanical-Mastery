export const cases: Record<string, (rows: number[][]) => number[]> = {
  '02': (r) => {
    const [first, ...rest] = r.filter((x) => !x[2]),
      end = rest.at(-1)!,
      area = Math.PI * (first[1] + end[1]) * (first[1] - end[1])
    const h = area / ((end[0] - first[0]) * 400)
    return [(h * 400) / Math.PI, h, (Math.PI * (first[1] ** 2 - 20 ** 2)) / h / 400]
  },
  '06': (r) => {
    const k = Math.log(r[1][2] / r[2][2]) / (r[2][0] - r[1][0]),
      m = 3 / k
    let state = 0,
      x = 0,
      zero = 0
    for (let j = 1; j < r.length && r[j][0] <= 3; j++) {
      const dt = r[j][0] - r[j - 1][0],
        v = r[j - 1][1] / 3
      const end = v + (state - v) * Math.exp(-k * dt)
      if (state > 0 && end < 0) zero = r[j - 1][0] - Math.log(-v / (state - v)) / k
      x += v * dt + ((state - v) * (1 - Math.exp(-k * dt))) / k
      state = end
    }
    return [m, zero, x]
  },
  '09': (r) => {
    const [s, t, z] = r,
      bb = ((s[2] + s[1]) / s[0] - (t[2] + t[1]) / t[0]) / (t[0] ** 2 - s[0] ** 2)
    const aa = (t[2] + t[1]) / t[0] + bb * t[0] ** 2,
      cc = (z[0] - z[3]) / z[1]
    const steady = (aa - 1 / cc) / bb
    return [aa, aa - 3 * bb * steady - cc, 1 / aa]
  },
  '13': (r) => {
    const i = r[0],
      j = r[2]
    const ratio = (i[1] - i[3]) / (j[1] - j[3]),
      alpha = Math.log(ratio) / (j[0] - i[0]) / (Math.PI / 200) ** 2
    const C = (y: number[]) => (y[1] + 2 * y[2] + y[3]) / 4,
      B0 = C(i) - i[2]
    return [alpha, B0 * Math.exp(-alpha * ((2 * Math.PI) / 200) ** 2 * r[4][0]), C(r.at(-1)!) - C(i)]
  },
}
