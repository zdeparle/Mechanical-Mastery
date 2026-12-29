import { test } from 'node:test'
import assert from 'node:assert/strict'
import { beam } from '../../src/rail/model'
import { profile, stand, startStand, type Stand } from '../../src/rail/contact'
import { survey, thresholds } from '../../src/rail/stations'

function close(a: number, b: number, tol = 1e-8) {
  assert(
    Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= tol,
    String(a) + ' differs from ' + String(b),
  )
}

// Independent direct stiffness solution in millimeters and newtons. Include
// nodes at both applied forces. Cubic Hermite elements are exact between
// concentrated forces under the stated constant-EI bending assumptions.
// Each active contact set gets its own displacement solution. Equilibrium
// and the direction of all three possible reactions select the result.
function linear(matrix: number[][], rhs: number[]) {
  const rows = matrix.map((r, i) => [...r, rhs[i]])
  const n = rows.length
  for (let k = 0; k < n; k++) {
    let pivot = k
    for (let i = k + 1; i < n; i++) if (Math.abs(rows[i][k]) > Math.abs(rows[pivot][k])) pivot = i
    const tmp = rows[k]
    rows[k] = rows[pivot]
    rows[pivot] = tmp
    const divisor = rows[k][k]
    assert.ok(Math.abs(divisor) > 1e-13)
    for (let j = k; j <= n; j++) rows[k][j] /= divisor
    for (let i = 0; i < n; i++)
      if (i !== k) {
        const scale = rows[i][k]
        for (let j = k; j <= n; j++) rows[i][j] -= scale * rows[k][j]
      }
  }
  return rows.map((r) => r[n])
}

function independent(s: Stand) {
  const stations = [...new Set([0, s.loadAt, s.stopAt, 1000])].sort((a, b) => a - b)
  const n = stations.length * 2,
    mat = Array.from({ length: n }, () => Array<number>(n).fill(0))
  const flex = (200_000 * (s.edge ? 10 * 40 ** 3 : 40 * 10 ** 3)) / 12
  for (let i = 0; i < stations.length - 1; i++) {
    const l = stations[i + 1] - stations[i]
    // Angular degrees of freedom are scaled by 500 mm for conditioning.
    const r = l / 500
    const elem = [
      [12, 6 * r, -12, 6 * r],
      [6 * r, 4 * r * r, -6 * r, 2 * r * r],
      [-12, -6 * r, 12, -6 * r],
      [6 * r, 2 * r * r, -6 * r, 4 * r * r],
    ]
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 4; col++) mat[2 * i + row][2 * i + col] += (elem[row][col] * flex) / l ** 3
  }
  const A = 0,
    B = n - 2,
    C = 2 * stations.indexOf(s.stopAt)
  const f = Array<number>(n).fill(0)
  f[2 * stations.indexOf(s.loadAt)] = 100
  for (const active of [
    [A, B],
    [A, B, C],
    [A, C],
    [B, C],
  ]) {
    if (s.stiffness === 0 && active.includes(C)) continue
    const d = Array<number>(n).fill(0),
      fixed = new Set(active)
    const force = f.slice(),
      M = mat.map((r) => r.slice())
    if (active.includes(C)) {
      if (s.stiffness === 'rigid') d[C] = s.gap
      else {
        M[C][C] += s.stiffness
        force[C] += s.stiffness * s.gap
        fixed.delete(C)
      }
    }
    const free = d.map((_, i) => i).filter((i) => !fixed.has(i))
    const solution = linear(
      free.map((i) => free.map((j) => M[i][j])),
      free.map((i) => force[i] - [...fixed].reduce((sum, j) => sum + M[i][j] * d[j], 0)),
    )
    free.forEach((idx, k) => {
      d[idx] = solution[k]
    })
    const reactions = d.map((_, i) => f[i] - mat[i].reduce((sum, k, j) => sum + k * d[j], 0))
    const valid = [A, B, C].every((i) =>
      i === C && s.stiffness === 0
        ? true
        : active.includes(i)
          ? reactions[i] >= -1e-7
          : d[i] <= (i === C ? s.gap : 0) + 1e-8,
    )
    if (!valid) continue
    function reading(x: number) {
      const i = Math.max(0, stations.findIndex((v) => v >= x) - 1)
      const width = stations[i + 1] - stations[i]
      const u = (x - stations[i]) / width,
        v = 1 - u
      return (
        v * v * (1 + 2 * u) * d[2 * i] +
        (u * v * v * width * d[2 * i + 1]) / 500 +
        u * u * (3 - 2 * u) * d[2 * i + 2] -
        (u * u * v * width * d[2 * i + 3]) / 500
      )
    }
    return { A: reactions[A], B: reactions[B], C: reactions[C], reading }
  }
  throw Error('No admissible contact state in reference solution')
}

test('the exact section result agrees with a displacement solve over open, rigid and elastic supports and both possible lifted ends', () => {
  const states = new Set<string>()
  let count = 0
  for (const loadAt of [50, 100, 200, 250, 350, 500, 675, 750, 900, 950])
    for (const stopAt of [100, 250, 425, 500, 600, 750, 900])
      for (const stiffness of ['rigid', 0, 1, 32, 500, 10000] as const)
        for (const gap of [0, 0.025, 0.5, 1.8, 3.125, 4])
          for (const edge of [false, true]) {
            const options = { loadAt, stopAt, gap, edge, stiffness }
            const r = stand(options),
              ref = independent(options)
            states.add(r.state)
            count++
            close(r.A, ref.A, 5e-6)
            close(r.B, ref.B, 5e-6)
            close(r.C, ref.C, 5e-6)
            for (const x of [0, 75, 125, 231, 440, 500, 550, 695, 730, 890, 1000])
              close(r.deflection(x), ref.reading(x), 1e-7)
            close(r.A + r.B + r.C, 100)
            close(1000 * r.B + stopAt * r.C, 100 * loadAt, 1e-7)
            assert.ok(r.A >= 0 && r.B >= 0 && r.C >= 0)
            assert.ok(r.leftDrop <= 1e-10 && r.rightDrop <= 1e-10)
            close(r.leftDrop * r.A, 0)
            close(r.rightDrop * r.B, 0)
            if (stiffness === 0) {
              assert.equal(r.C, 0)
              assert.equal(r.remaining, null)
            } else {
              assert.ok(r.atStop <= gap + r.compression + 1e-9)
              close(r.C * (gap + r.compression - r.atStop), 0, 1e-7)
            }
            const p = profile(r)
            for (const x of [0, loadAt, stopAt, 1000, ...p.lowest, ...p.highest]) {
              const y = ref.reading(x)
              assert.ok(y <= p.max + 1e-7 && y >= p.min - 1e-7)
              if (x > 0.0001 && x < 999.9999 && (p.lowest.includes(x) || p.highest.includes(x)))
                close(r.slope(x), 0, 1e-8)
            }
            for (let x = 0; x <= 1000; x += 5) {
              const y = r.deflection(x)
              assert.ok(y <= p.max + 1e-11 && y >= p.min - 1e-11)
            }
          }
  assert.equal(count, 5040)
  assert.deepEqual([...states].sort(), ['absent', 'liftA', 'liftB', 'open', 'resting', 'touch'])
})

test('a third vertical reaction needs a displacement condition, with the gap measured from the unloaded chord', () => {
  const s = stand(startStand)
  close(s.A, 8)
  close(s.B, 8)
  close(s.C, 84)
  close(s.flex, 0.03125)
  close(s.atCamera, 0.5)
  const active = stand({ ...startStand, stiffness: 32 })
  close(active.C, 42)
  close(active.A, 29)
  close(active.compression, 1.3125)
  close(active.atStop, 1.8125)
  const turned = stand({ ...startStand, edge: true })
  assert.equal(turned.state, 'open')
  close(turned.C, 0)
  close(turned.remaining!, 0.3046875)
  const free = stand({ ...startStand, stiffness: 0 })
  close(free.atCamera, 3.125)
  close(free.A, 50)
  const just = stand({ ...startStand, gap: 3.125 })
  assert.equal(just.state, 'touch')
  close(just.C, 0)
  assert.equal(stand({ ...startStand, gap: 3.125 - 1e-9 }).state, 'resting')
  assert.equal(stand({ ...startStand, gap: 3.125 + 1e-9 }).state, 'open')
  const flush = stand({ ...startStand, gap: 0 })
  close(flush.C, 100)
  close(flush.A, 0)
  close(flush.B, 0)
  assert.ok(profile(flush).flat)
})
test('the roller cannot pull and the overhanging tail follows the slope of the new half span', () => {
  const r = stand({ ...startStand, loadAt: 250, gap: 0 })
  close(r.requested, 68.75)
  close(r.trialB, -9.375)
  close(r.C, 50)
  close(r.A, 50)
  close(r.B, 0)
  close(r.atCamera, 3.125 / 8)
  close(r.atStop, 0)
  close(r.rightDrop, (-100 * 500 ** 2 * 500) / (16 * 200000 * ((40 * 10 ** 3) / 12)))
  close(r.moment(250), 12.5)
  close(r.moment(730), 0)
  close(profile(r).lowest[0], 250)
  const transition = stand({ ...startStand, loadAt: 250, gap: 0.5859375 })
  assert.equal(transition.state, 'resting')
  close(transition.B, 0)
  close(transition.rightDrop, 0)
  assert.equal(stand({ ...startStand, loadAt: 250, gap: 0.5859375 - 1e-9 }).state, 'liftB')
  assert.ok(stand({ ...startStand, loadAt: 250, gap: 0.5859375 + 1e-9 }).B > 0)
})
test('a prop placed at the old lowest point can move that point elsewhere', () => {
  const before = survey(false, 100, 100)
  const r = stand({ ...startStand, loadAt: 100, stopAt: before.place! })
  close(r.atStop, 0.5)
  const after = profile(r)
  assert.ok(after.lowest[0] > 358 && after.lowest[0] < 359)
  assert.ok(after.max > 0.5098 && after.max < 0.51)
  assert.ok(r.atCamera < 0.27)
})
test('the sensor can distinguish where stress peaks from where a straight rail moves most', () => {
  for (const edge of [false, true])
    for (let x = 0; x <= 1000; x++) {
      const s = survey(edge, x, x)
      const d = Math.min(x, 1000 - x)
      const E = 200000,
        I = (edge ? 10 * 40 ** 3 : 40 * 10 ** 3) / 12
      close(s.reading, (100 * (x * (1000 - x)) ** 2) / (3 * E * I * 1000))
      close(s.peak, (100 * d * (1000 ** 2 - d * d) ** 1.5) / (9 * Math.sqrt(3) * E * I * 1000))
      assert.ok(s.peak >= s.reading - 1e-12)
      if (d === 0) {
        assert.equal(s.place, null)
        continue
      }
      close(s.model.slope(s.place! / 1000), 0)
      close(s.place! + survey(edge, 1000 - x, 0).place!, 1000)
      assert.ok(!s.cameraExceeded || s.spanExceeded)
    }
  const range = thresholds(false)
  close(range.camera.limit, 112.701665379258)
  close(range.scan.limit, 52.174420654799)
  assert.equal(range.camera.last, 112)
  assert.equal(range.scan.last, 52)
  for (const key of ['camera', 'scan'] as const) assert.equal(thresholds(true)[key].all, true)
})
test('inadmissible seats, unsupported stiffnesses and readings off the rail are rejected', () => {
  for (const v of [
    { loadAt: 1000 },
    { loadAt: 0 },
    { stopAt: 99.999 },
    { stopAt: 901 },
    { gap: NaN },
    { gap: -0.1 },
    { gap: 5 },
    { stiffness: -1 },
    { stiffness: 10001 },
    { stiffness: Infinity },
    { loadAt: NaN },
    { edge: 3 },
  ]) {
    assert.throws(() => stand({ ...startStand, ...v } as Stand))
  }
  assert.throws(() => beam().slope(1.1))
  assert.throws(() => beam().slope(-0.1))
  assert.equal(beam(40, 10, 0.25, 0).maximumStation(), null)
  assert.throws(() => survey(true, -1, 0))
  assert.throws(() => survey(true, 1, Infinity))
})
