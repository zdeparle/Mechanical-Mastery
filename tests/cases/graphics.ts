// Enumerate tolerance corners in the pocket frame and calculate actual edge coordinates.
function limits(nominal: number, offset: number) {
  let travel = 0,
    overlap = Infinity,
    room = Infinity
  for (const w of [nominal - 0.05, nominal + 0.05])
    for (const b of [24.52, 24.68])
      for (const n of [20.54, 20.66])
        for (const a of [22.16, 22.24])
          for (const q of [-offset, offset]) {
            room = Math.min(room, b - w)
            const lipL = q - a / 2,
              lipR = q + a / 2
            const dmin = Math.max(-b / 2 + w / 2, lipL + n / 2)
            const dmax = Math.min(b / 2 - w / 2, lipR - n / 2)
            travel = Math.max(travel, Math.abs(dmin), Math.abs(dmax))
            overlap = Math.min(overlap, lipL - (dmax - w / 2), dmin + w / 2 - lipR)
          }
  return { travel, overlap, room }
}

// Optimize chord length by bracketing the sign change of the dot product
// of endpoint velocity and the chord, then compare both endpoints.
function chord(x: number, y: number, angle: number) {
  const end = (angle * Math.PI) / 180
  const span = (p: number) => Math.hypot(60 * Math.cos(p) - x, 60 * Math.sin(p) - y)
  let low = 0,
    high = end
  for (let j = 0; j < 64; j++) {
    const p = (low + high) / 2,
      c = Math.cos(p),
      s = Math.sin(p)
    if ((60 * c - x) * -s + (60 * s - y) * c > 0) low = p
    else high = p
  }
  return { peak: (high * 180) / Math.PI, min: Math.min(span(0), span(end)), max: span(high) }
}

export const answers: Record<string, () => number[]> = {
  '07': () => {
    const original = limits(24, 0)
    let low = 23.9,
      high = 24.15
    for (let i = 0; i < 60; i++) {
      const m = (low + high) / 2
      if (limits(m, 0.09).overlap < 0.45) low = m
      else high = m
    }
    if (limits(high, 0.09).room < 0.42 - 1e-10) throw Error('No feasible nominal')
    // Verify each extreme against micrometre coordinates at its attainable corner.
    const translation = (24680 - 23950) / 2
    const capture = (23950 - 22240) / 2 - translation
    const lower = (22240 + 24680) / 2 + 90 + 450 + 50
    const upper = 24520 - 420 - 50
    if (lower !== upper) throw Error('Nominal no longer unique')
    const exact = [translation, capture, lower].map((n) => n / 1000)
    if ([original.travel, original.overlap, high].some((v, i) => Math.abs(v - exact[i]) > 1e-12))
      throw Error('Adverse corner disagrees with section search')
    return exact
  },
  '14': () => {
    const a = chord(-36, -27, 110),
      b = chord(-27, -36, 130)
    return [a.peak, a.min + 26.5 - 0.8, b.min + 26.5 - 0.15 - (b.max + 3.6 + 0.15)]
  },
}
