import assert from 'node:assert/strict'
import test from 'node:test'
import katex from 'katex'
import { displaySetting, investigation } from '../../src/core/fault'
import { cases, recorderGuide } from '../../src/course/faults'
import { loadRig, type Control, type Values } from '../../src/rigs'

// Reconstruct the exercise from the printed control values. This check covers
// the four records in each case, not arbitrary model parameters in the labs.
function parse(c: Control, text: string) {
  if (c.options) {
    const index = c.options.indexOf(text)
    assert.ok(index >= 0 && index === c.options.lastIndexOf(text))
    return index
  }
  const [amount, ...unit] = text.split(' ')
  assert.equal(unit.join(' '), c.unit)
  return Number(amount.replace('−', '-'))
}
const pair = (a: number, b: number, u: string, w = u) =>
  [
    [a, u],
    [b, w],
  ] as const
const pi = Math.PI
const R = 8.314462618
function predict(id: string, v: Values) {
  switch (id) {
    case '01-01': {
      const x = v.speed * v.seconds
      return pair(x, v.sensor === 0 ? 1000 * x : x, 'm')
    }
    case '01-02': {
      const a = (v.angle * pi) / 180
      return pair(v.speed * Math.cos(a), v.seconds * v.speed * Math.sin(a), 'm/s', 'm')
    }
    case '01-03': {
      const a = v.out * v.reverse,
        b = v.back * (v.seconds - v.reverse)
      return pair(a - b, a + b, 'm')
    }
    case '01-04': {
      const t = v.release + Math.sqrt((2 * v.height) / 9.81)
      assert.ok(t > v.reverse)
      return pair(t, v.out * v.reverse + (v.sensor ? -1 : 1) * v.back * (t - v.reverse), 's', 'm')
    }
    case '02-01': {
      const h = v.duration / 4
      const middle = (h * (v.v1 + 2 * v.v2 + v.v3)) / 2
      const whole = middle + (h * (v.v1 + v.v3)) / 2
      return v.window === 2
        ? pair(middle / (2 * h), v.origin + (h * v.v1) / 2 + middle, 'm/s', 'm')
        : pair(whole / v.duration, v.origin + whole, 'm/s', 'm')
    }
    case '02-02': {
      const knot = v.shutter === 25 ? v.v1 : v.v2
      const prev = v.shutter === 25 ? 0 : v.v1
      const accel = (knot - prev) / (v.duration / 4)
      return pair(knot, knot - (accel * v.interval) / 2000, 'm/s')
    }
    case '02-03': {
      const h = v.duration / 4,
        dx = h * (v.v1 + v.v2 + v.v3)
      // Magnitude of the two triangular pieces below the time axis.
      const b = -v.v3
      const reverse = (h * b * (1 + b / (b + v.v2))) / 2
      return pair(dx, dx + 2 * reverse, 'm')
    }
    case '02-04': {
      const h = v.duration / 4
      const top = [1, 2, 1].map((i) => Math.min(v.limit, i * h * v.accel))
      return pair(h * (v.v1 + v.v2 + v.v3), h * (top[0] + top[1] + top[2]), 'm')
    }
    case '03-01':
      return pair(
        v.mass * 9.81 - v.pull * Math.sin((v.angle * pi) / 180),
        v.pull * Math.cos((v.angle * pi) / 180) - v.drag,
        'N',
      )
    case '03-02':
      return pair(v.brake / v.mass, (0.5 * v.mass * v.speed ** 2) / v.brake, 'm/s²', 'm')
    case '03-03': {
      const energy = 0.5 * v.mass * v.speed ** 2
      return pair(energy, (v.speed * energy) / v.stroke, 'J', 'W')
    }
    case '03-04':
      return pair(-v.mass * v.speed, ((v.profile ? 2 : 1) * v.mass * v.speed) / v.duration, 'N·s', 'N')
    case '04-01': {
      const arm = v.length * Math.sin((v.angle * pi) / 180)
      return pair(arm, v.force * arm + v.couple, 'm', 'N·m')
    }
    case '04-02': {
      const right = (v.load * v.position) / v.span
      return pair(v.load - right, right, 'N')
    }
    case '04-03':
      return pair(v.load / 2, (v.load * v.span) / (4 * v.height), 'N')
    case '04-04':
      return pair(v.mu * (v.load + 200), (400 + v.load * (4 - v.position)) / v.height, 'N')
    case '05-01':
      return pair((v.force * 1000) / v.area, (v.extension / v.gauge) * 1e6, 'MPa', 'µε')
    case '05-02': {
      const peak = Math.min(v.yield, v.peak * 10 * v.modulus)
      return pair(peak, v.length * (v.peak / 100 - peak / (1000 * v.modulus)), 'MPa', 'mm')
    }
    case '05-03': {
      const a = (200 * v.areaA) / v.length,
        b = (70 * v.areaB) / v.length // kN/mm
      const engage = a * v.slack
      return pair(engage, (Math.max(0, v.load - engage) * b) / (a + b), 'kN')
    }
    case '05-04': {
      const r = v.outer / 2000,
        inner = (r * v.bore) / 100,
        J = (pi * (r ** 4 - inner ** 4)) / 2
      return pair(
        7800 * v.length * pi * (r * r - inner * inner),
        (180 * v.torque * v.length) / (pi * v.modulus * 1e9 * J),
        'kg',
        '°',
      )
    }
    case '06-01': {
      const left = v.load * (1 - v.position)
      return pair(left, v.cut >= v.position ? left - v.load : left, 'N')
    }
    case '06-02': {
      const flange = v.flange * v.thickness,
        stem = v.depth * v.web
      return pair(
        flange,
        (flange * (v.depth + v.thickness / 2) + (stem * v.depth) / 2) / (flange + stem),
        'mm²',
        'mm',
      )
    }
    case '06-03': {
      const a = v.position,
        b = 1 - a,
        I = ((v.edge ? 16 : 1) * 0.04 * 0.01 ** 3) / 12
      return pair((1000 * 100 * a * a * b * b) / (3 * 200e9 * I), 100 * b, 'mm', 'N')
    }
    case '06-04': {
      const d = Math.min(v.height, 400 / v.height),
        I = (400 * d * d) / 12
      const length = v.length * (v.ends ? 2 : 1)
      return pair(length, (pi * pi * 200 * I) / (length * 1000) ** 2, 'm', 'kN')
    }
    case '07-01':
      return pair(
        ((v.speed + v.rate * v.duration) * pi) / 30,
        (v.radius * v.duration * (v.speed + 0.5 * v.rate * v.duration) * pi) / 30,
        'rad/s',
        'mm',
      )
    case '07-02': {
      const J = v.rotor + v.mass * v.radius ** 2
      return pair(J, (1000 * (v.torque - v.drag) * v.radius) / J, 'kg·mm²', 'm/s²')
    }
    case '07-03': {
      const w = Math.sqrt((1000 * v.stiffness) / v.mass)
      return pair(w / (2 * pi), v.damping * w, 'Hz', 's⁻¹')
    }
    case '07-04': {
      const k = 1000 * v.stiffness,
        w = Math.sqrt(k / v.mass),
        a = v.damping * w,
        d = Math.sqrt(w * w - a * a)
      const f = 2 * pi * v.frequency,
        delay = v.profile ? v.delay / 1000 : 0
      const amp =
        (1000 * v.force * Math.abs(Math.cos(0.5 * f * delay))) /
        Math.hypot(k - v.mass * f * f, 2 * v.mass * a * f)
      // Equal steps or one step. Recover the envelope from signed positions a quarter cycle apart.
      const x = (t: number) => Math.exp(-a * t) * (Math.cos(d * t) + (a * Math.sin(d * t)) / d)
      const residual = (t: number) => -0.2 * (x(t + delay) + x(t))
      const quarter = pi / (2 * d)
      return pair(amp, Math.hypot(residual(0), residual(quarter) * Math.exp(a * quarter)), 'mm')
    }
    case '08-01':
      return pair(
        ((v.idler ? 1 : -1) * v.speed * v.driver) / v.driven,
        ((v.torque * v.driven) / v.driver) * v.efficiency ** (1 + v.idler),
        'rpm',
        'N·m',
      )
    case '08-02': {
      const preload = v.torque / (0.01 * v.factor)
      return pair(preload / 1000, (1000 * preload * v.length) / (58 * 200000), 'kN', 'µm')
    }
    case '08-03': {
      const bolt = Math.max(v.load, v.preload + v.fraction * v.load)
      return pair(bolt, bolt - v.load, 'kN')
    }
    case '08-04': {
      const preload = (side: number) => v.torque / (0.01 * 0.2 * (1 + (side * v.scatter) / 100))
      const bolt = (side: number) => Math.max(v.maximum * 1000, preload(side) + 1000 * v.maximum * v.fraction)
      return pair(bolt(1) / 1000 - v.maximum, bolt(-1) / 58, 'kN', 'MPa')
    }
    case '09-01': {
      const abs = v.valve ? (0.05 * R * 300) / 1.2 : (0.05 * R * v.temperature) / v.volume
      return pair(abs - v.surroundings, (abs * v.volume) / (R * v.temperature), 'kPa', 'mol')
    }
    case '09-02': {
      const T = 300 * (v.process === 2 ? v.ratio ** -0.4 : v.process ? v.ratio : 1)
      const work =
        0.05 * R * (v.process === 2 ? 2.5 * (300 - T) : v.process ? T - 300 : 300 * Math.log(v.ratio))
      return pair(work, T, 'J', 'K')
    }
    case '09-03':
      return pair(
        0.05 * 2.5 * R * (v.temperature - 300),
        0.05 * R * (v.order ? 300 : v.temperature) * Math.log(v.ratio),
        'J',
      )
    case '09-04': {
      const expand = 0.05 * R * v.hot * Math.log(v.ratio),
        compress = 0.05 * R * v.cold * Math.log(v.ratio)
      return pair(expand - compress, expand + (1 - v.recovery / 100) * 0.05 * 2.5 * R * (v.hot - v.cold), 'J')
    }
    case '10-01': {
      const gauge = 1000 * v.cover + v.density * 9.81 * v.depth
      return pair(gauge / 1000, gauge / (v.density * 9.81), 'kPa', 'm')
    }
    case '10-02': {
      const speed = (share: number, bore: number) =>
        (((4 * share) / 100) * v.flow) / 60000 / (pi * (bore / 1000) ** 2)
      return pair(speed(v.share, v.boreA), speed(100 - v.share, v.boreB), 'm/s')
    }
    case '10-03': {
      const D = v.bore / 1000,
        V = ((v.flow / 60000) * 4) / (pi * D * D),
        Re = (V * D) / 1e-6
      assert.ok(Re > 4000)
      let inv = 6
      for (let i = 0; i < 25; i++) inv = -2 * Math.log10((v.roughness * 1e-6) / (3.7 * D) + (2.51 * inv) / Re)
      const factor = Number(recorderGuide[id]!.detail.match(/f = ([0-9.]+)/)?.[1])
      assert.ok(Math.abs(factor - 1 / inv ** 2) < 1e-11)
      const head = V ** 2 / (2 * 9.81),
        pipe = (head * v.length * factor) / D
      return pair(v.lift + pipe + v.fittings * head, pipe, 'm')
    }
    case '10-04': {
      // Bisection in branch head, with flows in L/min throughout.
      let lo = 0,
        hi = 12
      const flow = (h: number) =>
        Math.sqrt(h / v.lossA) + Math.sqrt(h / v.lossB) + (v.bypass / 100) * Math.sqrt(h / 0.18)
      for (let i = 0; i < 72; i++) {
        const h = (lo + hi) / 2,
          q = flow(h)
        if (12 * (v.speed / 100) ** 2 - 0.035 * q * q > 0.015 * q * q + h) lo = h
        else hi = h
      }
      return pair(flow(lo), Math.sqrt(lo / v.lossA), 'L/min')
    }
    case '11-01': {
      const drop = v.power * v.contact
      return pair(v.sink + drop + (v.power * 0.001 * v.thickness) / (v.k * v.area * 1e-4), drop, '°C', 'K')
    }
    case '11-02': {
      const a = 200 + v.fins * v.efficiency
      return pair(v.ambient + (v.power * 10000) / (v.h * a), a, '°C', 'cm²')
    }
    case '11-03': {
      const power = (C: number) => v.emissivity * 5.670374419e-8 * v.area * 1e-4 * (C + 273.15) ** 4
      return pair(power(v.surface), power(v.surface) - power(v.surroundings), 'W')
    }
    case '11-04': {
      const ua = (v.h * (200 + 0.8 * v.fins)) / 10000,
        T = v.ambient + v.power / ua
      return pair(60 / ua, T + (v.start - T) * Math.exp((-v.duration * ua) / 60), 's', '°C')
    }
    case '12-01': {
      assert.equal(v.temperature, 20)
      return pair(v.slot - v.width, v.slot - v.slotTol - (v.width + v.tolerance), 'mm')
    }
    case '12-02':
      return pair(v.reading - v.bias, v.reading - v.bias - v.uncertainty, 'mm')
    case '12-03':
      return pair((v.cad * (1 - v.shrink / 100) - v.tolerance - v.pocket) / 2, v.bead * v.paths, 'mm')
    case '12-04': {
      const rate = v.model ? v.alpha : 23
      const observations = recorderGuide[id]!.detail.match(/−0[.]\d+/g)!.map((x) => -Number(x.slice(1)))
      assert.deepEqual(observations, [-0.023, -0.046, -0.069, -0.091])
      const residuals = observations.map((x, i) =>
        Math.abs((40 * 23 - 39.74 * rate) * 1e-6 * (i + 1) * 10 - x),
      )
      const gaps = [20, v.hot].map(
        (T) =>
          39.98 * (1 + 23e-6 * (T - 20)) -
          (0.995 * v.cad + v.tolerance) * (1 + (rate + (v.model ? 3 : 0)) * 1e-6 * (T - 20)),
      )
      return pair(Math.max(...residuals), Math.min(...gaps), 'mm')
    }
    default:
      throw Error('Missing independent calculation for ' + id)
  }
}

for (const id of Object.keys(cases))
  test(id + ' · recover all eight readings from the printed settings', async () => {
    const guide = recorderGuide[id]
    if (id.startsWith('09-')) assert.ok(guide?.detail.includes('R = ' + R + ' J/(mol·K)'))
    if (guide?.formula)
      katex.renderToString(guide.formula, { displayMode: true, strict: 'error', throwOnError: true })
    const r = await loadRig(id)
    const c = investigation(r, 0)
    const controls = Object.fromEntries(
      r.controls.map((k) => [k.key, parse(k, displaySetting(k, r.defaults))]),
    )
    assert.deepEqual(controls, r.defaults)
    for (const p of [null, ...c.options]) {
      const values = p ? { ...controls, [p.c.key]: parse(p.c, p.name.slice(p.c.label.length + 3)) } : controls
      if (p) assert.deepEqual(values, p.values)
      const predictions = predict(id, values)
      for (const [i, m] of (p?.output ?? c.reference).entries()) {
        const [n, unit] = predictions[i]
        const context = (p?.name ?? 'Reference') + ' / ' + m.label
        assert.equal(m.label, c.reference[i].label, context)
        assert.equal(m.unit, unit, context)
        assert.ok(
          Math.abs(n - m.value) < 2e-9 * Math.max(1, Math.abs(n)),
          context + ' ' + n + ' vs ' + m.value,
        )
        // Round nearest magnitudes independently, allowing decimal ties at binary precision.
        const scale = 10 ** m.digits
        const units = Math.floor(Math.abs(n) * scale + 0.5 + 1e-8)
        const signed = (n < 0 && units ? '−' : '') + (units / scale).toFixed(m.digits)
        assert.equal(m.text, signed + ' ' + unit, context)
      }
    }
  })
