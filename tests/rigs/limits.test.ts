import test from 'node:test'
import assert from 'node:assert/strict'
import { loadRig, type Values } from '../../src/rigs'

// Recover active boundaries independently of the challenge graders. The manual
// number fields also accept values between slider ticks. Check adjacent designs
// differing by 10⁻⁷ in the named display units, well below the displayed margin.
function root(lo: number, hi: number, error: (x: number) => number) {
  assert.ok(error(lo) <= 0 && error(hi) > 0)
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (error(mid) <= 0) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
for (let chapter = 1; chapter <= 12; chapter++) {
  const id = String(chapter).padStart(2, '0') + '-04'
  test(id + ' grades independently derived design boundaries before rounding', async () => {
    const c = (await loadRig(id)).challenge!
    for (const twist of [false, true]) {
      const a = twist ? c.alternate : c.answer
      const edge = (k: string, v: number, sign = 1, other: Values = {}, inclusive = true) => {
        const answer = (delta: number) => c.check({ ...a, ...other, [k]: v + sign * delta * 1e-7 }, twist)
        const inside = answer(-1),
          tie = answer(0),
          outside = answer(1)
        const label = (twist ? 'Changed' : 'Initial') + ' ' + k + ' at ' + v + ' '
        assert.ok(inside.pass, label + inside.reason)
        assert.equal(tie.pass, inclusive, label + tie.reason)
        assert.equal(outside.pass, false, label + outside.reason)
      }
      switch (chapter) {
        case 1: {
          const flight = Math.sqrt((2 * a.height) / 9.81)
          edge('release', 3.3 - flight, -1)
          edge('release', 3.7 - flight)
          break
        }
        case 2:
          edge('v1', (1.99 * 4) / a.duration - a.v2 - a.v3, -1)
          edge('v1', (2.01 * 4) / a.duration - a.v2 - a.v3)
          break
        case 3:
          edge('duration', (Math.PI * a.mass) / (twist ? 90 : 78), -1)
          edge('duration', twist ? 0.55 : 0.52)
          break
        case 4:
          // Reaching zero reaction is already onset. The brief requires reserve.
          edge('position', 4 - (300 * a.height - 400) / 600, 1, { prediction: 2 }, false)
          break
        case 5: {
          const twistBound =
            1000 *
            ((32 * a.torque * a.length) / (Math.PI * 80e9 * (Math.PI / 90) * (1 - (a.bore / 100) ** 4))) ** 0.25
          edge('outer', twistBound, -1)
          const bore = twist ? 78 : 0
          const massBound =
            1000 * Math.sqrt((4 * (twist ? 2.7 : 3)) / (7800 * Math.PI * a.length * (1 - (bore / 100) ** 2)))
          edge('outer', massBound, 1, { bore })
          break
        }
        case 6: {
          const length = a.length * (twist ? 2 : 1)
          const weakest = 1000 * Math.sqrt((12 * a.load * 1500 * length ** 2) / (Math.PI ** 2 * 200e9 * 0.0004))
          edge('height', weakest, -1)
          edge('height', 400 / weakest)
          break
        }
        case 7: {
          // Sum squared vector magnitudes using the half-angle identity.
          const omega = Math.sqrt(80000 / a.mass),
            alpha = 0.02 * omega,
            wd = omega * Math.sqrt(1 - 0.02 ** 2)
          const d = root(
            a.delay,
            a.delay + 0.1,
            (ms) =>
              (((0.8 * omega) / wd) * Math.abs(Math.cos((wd * ms) / 2000))) /
                (1 + Math.exp((alpha * ms) / 1000)) -
              0.006,
          )
          edge('delay', d)
          break
        }
        case 8: {
          // While closed, only preload shifts the mean. The alternating
          // stress is fixed by the external range and member stiffness.
          const C = 0.25,
            amp = (C * (a.maximum - 2) * 500) / 58
          const mean = (0.7 - amp / 100) * 800
          const fatigue = 58 * mean - C * (a.maximum + 2) * 500
          const peak = 360 * 58 - C * a.maximum * 1e3
          edge('torque', 0.002 * (1 + a.scatter / 100) * (500 + (1 - C) * a.maximum * 1000), -1)
          edge('torque', 0.002 * (1 - a.scatter / 100) * Math.min(peak, fatigue))
          break
        }
        case 9: {
          const R = 8.31446261815324
          edge('hot', (220000 * 0.0012) / (0.05 * R))
          const work = 0.05 * R * (a.hot - a.cold) * Math.log(a.ratio)
          const expansion = 0.05 * R * a.hot * Math.log(a.ratio)
          const sensible = 0.05 * R * 2.5 * (a.hot - a.cold)
          edge('recovery', 100 * (1 - (work / (twist ? 0.41 : 0.42) - expansion) / sensible), -1)
          break
        }
        case 10: {
          // Direct solution in L/min. Head scales as speed squared and
          // input power as speed cubed at this fixed branch arrangement.
          const g = 1 / Math.sqrt(0.12) + 1 / Math.sqrt(a.lossB) + 0.25 / Math.sqrt(0.18)
          const Q = Math.sqrt(12 / (0.035 + 0.015 + 1 / g ** 2)),
            H = 12 - 0.035 * Q ** 2
          const B = Q / (g * Math.sqrt(a.lossB)),
            power = (9810 * H * Q) / 60000 / 0.65
          edge('speed', 400 / B, -1)
          edge('speed', 100 * Math.cbrt((twist ? 28 : 20) / power))
          break
        }
        case 11: {
          if (twist) edge('h', 16)
          else {
            // Known C = 60 J/K, effective area = 0.050 m² and a 60 K initial excess.
            const rms = (h: number) =>
              Math.sqrt(
                Array.from(
                  { length: 61 },
                  (_, i) => (60 * (Math.exp((-i * h) / 1200) - Math.exp((-i * 24) / 1200))) ** 2,
                ).reduce((sum, x) => sum + x, 0) / 61,
              )
            edge(
              'h',
              root(24, 26, (h) => rms(h) - 0.5),
            )
          }
          break
        }
        case 12: {
          const d = a.hot - 20
          const hot = (39.98 * (1 + 23e-6 * d) - 0.1) / (1 + 83e-6 * d)
          edge('cad', (hot - a.tolerance) / 0.995)
          edge('cad', (40.02 - 0.42 + a.tolerance) / 0.995, -1)
        }
      }
    }
  })
}
