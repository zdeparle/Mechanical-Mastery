// Product quadrature in the observed window. The radial integrand is cubic.
// Recover the peak location from three independent integrated values.
function integrate(f: (x: number) => number, a: number, b: number, n = 1024) {
  const step = (b - a) / n
  let sum = f(a) + f(b)
  for (let j = 1; j < n; j++) sum += (j % 2 ? 4 : 2) * f(a + j * step)
  return (step * sum) / 3
}

function mean(s: number, angle: number) {
  const radius = 0.6
  return (
    integrate(
      (theta) =>
        integrate(
          (r) => {
            const x = s + r * Math.cos(theta),
              y = 2 - s + r * Math.sin(theta)
            return r * (11 + 5.2 * x + 6 * y - 2 * x * x - x * y - 3 * y * y)
          },
          0,
          radius,
          2,
        ),
      0,
      angle,
    ) /
    ((angle * radius ** 2) / 2)
  )
}
function peak(angle: number) {
  const [a, b, c] = [0.5, 1, 1.5].map((s) => mean(s, angle))
  if (a + c >= 2 * b) throw Error('Expected a concave station profile')
  const trial = 1 + (0.25 * (a - c)) / (a - 2 * b + c)
  return Math.min(1.75, Math.max(0.25, trial))
}

// Use Green's theorem for the projected moment and integrate physical work
// along the actual 3D curves with no curl calculation.
const turn = 2 * Math.PI
function moment(degree: number) {
  return integrate(
    (t) => ((0.5 + 1.5 * Math.cos(t)) ** (degree + 1) * 0.75 * Math.cos(t)) / (degree + 1),
    0,
    turn,
  )
}
function work(h: number) {
  return integrate(
    (t) => {
      const c = Math.cos(t),
        s = Math.sin(t),
        x = 0.5 + 1.5 * c,
        y = -0.25 + 0.75 * s
      const dx = -1.5 * s,
        dy = 0.75 * c
      const z = 0.12 * x ** 3 + 0.24 * x * y - 0.18 * y ** 2 + (h * t) / turn
      const dz = 0.36 * x * x * dx + 0.24 * (dx * y + x * dy) - 0.36 * y * dy + h / turn
      return (2 * z - 3 * y) * dx + (5 * x - z) * dy + (x + 2 * y) * dz
    },
    0,
    turn,
  )
}

export const answers: Record<string, () => number[]> = {
  '07': () => [mean(0.85, turn), peak(turn), peak(Math.PI)],
  '14': () => [moment(2) / moment(0), work(0), work(0.28) - work(0)],
}
