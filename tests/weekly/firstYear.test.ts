import assert from 'node:assert/strict'
import { test } from 'node:test'
import katex from 'katex'
import type { Week } from '../../src/degree/types'

const { PI: pi, cos, sin, hypot, exp, log, sqrt, abs, atan2 } = Math
function near(value: number, target: number, limit = 1e-8) {
  assert(abs(value - target) <= limit, `${value} differs from ${target} by more than ${limit}`)
}
function integrate(fn: (x: number) => number, start: number, end: number, n = 4096) {
  const h = (end - start) / n
  let sum = fn(start) + fn(end)
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * fn(start + i * h)
  return (sum * h) / 3
}
function root(f: (x: number) => number, a: number, b: number) {
  const low = Math.sign(f(a))
  assert(low * f(b) < 0)
  for (let i = 0; i < 64; i++) {
    const x = (a + b) / 2
    if (low * f(x) > 0) a = x
    else b = x
  }
  return (a + b) / 2
}

type Printed = (actual: number, decimals: number) => void
function caseCheck(course: 'calc2' | 'physics1', week: number, topic: string, calculate: (printed: Printed) => void) {
  const id = String(week).padStart(2, '0')
  test(`${course} ${id} · ${topic}`, async () => {
    const file = new URL(`../../src/degree/${course}/${id}.ts`, import.meta.url)
    const u: Week = (await import(file.href)).default
    assert.equal(u.id, id)
    const example = u.worked[3]
    assert(example && example.steps.length >= 3 && example.prompt && example.check)
    assert(new Set(u.worked.map(e => e.title)).size === u.worked.length)
    for (const row of [...u.sections, ...u.worked, {steps: u.assignment.review}]) {
      for (const step of row.steps) {
        assert(step.text.trim())
        if (step.math) katex.renderToString(step.math, {displayMode: true, strict: 'error', throwOnError: true})
      }
    }
    // Use the published steps rather than a second set of hard-coded answer strings.
    const result = [...example.steps.flatMap(step => [step.text, step.math || '']), example.check]
      .join(' ').replaceAll('−', '-')
    let comparisons = 0
    calculate((actual, decimals) => {
      const answer = actual.toFixed(decimals)
      const pattern = new RegExp(`(?<![\\d.])${answer.replace('.', '\\.')}(?!\\d)`)
      assert(pattern.test(result), `${example.title} needs a check against ${answer}`)
      comparisons++
    })
    assert(comparisons > 0)
  })
}

caseCheck('calc2', 1, 'time weighted by heat delivery', printed => {
  const power = (t: number) => 5 * (1 - t / 6)
  const total = integrate(power, 0, 6)
  near(total, 15)
  printed(integrate(t => t * power(t), 0, 6) / total, 2)
  printed(integrate(power, 0, 3), 2)
})

caseCheck('calc2', 2, 'time weighting of unequal shaft speeds', printed => {
  const dt = (t: number) => (1 + .5 * cos(2 * t)) / (2 * pi)
  const sq = (t: number) => (6 * cos(t)) ** 2
  near(integrate(dt, 0, 2 * pi), 1)
  const time = sqrt(integrate(t => sq(t) * dt(t), 0, 2 * pi))
  const angle = sqrt(integrate(sq, 0, 2 * pi) / (2 * pi))
  assert(time > 4.5 && angle < 4.5)
  printed(time, 3)
  printed(angle, 3)
})

caseCheck('calc2', 3, 'signed gate locations', printed => {
  const elapsed = integrate(x => .01 / sqrt(1 - (x / 50) ** 2), -40, 30)
  printed(elapsed, 4)
  printed(elapsed - .70, 4)
  assert(elapsed - .70 > .04)
  near(integrate(x => 1 / hypot(5, x), 0, 5), Math.asinh(1))
})

caseCheck('calc2', 4, 'a removable hole or a true pole', printed => {
  const rate = (u: number, c: number) => 12 * (u * u - c) / (u * u + u - 2)
  for (const sign of [-1, 1]) {
    near(rate(1 + sign * 1e-5, 1), 8, 1.4e-5)
    assert(sign * rate(1 + sign * 1e-5, .99) > 3900)
  }
  const midpoints = 8000
  let total = 0
  for (let i = 0; i < midpoints; i++) total += rate((2 * i + 1) / midpoints, 1)
  printed(2 * total / midpoints, 3)
})

caseCheck('calc2', 5, 'energy at a singular start and a long tail', printed => {
  // Use t = y⁴, so the original integrable singularity becomes a smooth zero.
  const energy = (t: number) => integrate(y => y === 0 ? 0 : 24 * y ** 3 * exp(-y * y / 2) / (y * y / 2), 0, t ** .25)
  near(energy(1e5), 48)
  printed(energy(16), 3)
  printed(root(t => energy(t) - .99 * 48, 1, 100), 4)
  assert(energy(84) < .99 * 48 && energy(85) > .99 * 48)
  printed(100 * (1 - energy(84) / 48), 3)
  printed(100 * (1 - energy(85) / 48), 3)
  const budget = .010 - 20 * exp(-8.5) - .625 * 17 ** 5 / (180 * 32 ** 4)
  near(budget / 17 * 1e6, 72.29, .005)
})

caseCheck('calc2', 6, 'double counting a shell', printed => {
  const volume = integrate(y => pi * (4 - Math.max(0, y - 2) ** 2), 0, 4)
  const wrong = integrate(x => 2 * pi * abs(x) * (2 + x), -1, 0) + integrate(x => 2 * pi * x * (2 + x), 0, 2)
  near(volume, 40 * pi / 3)
  printed((wrong - volume) / volume, 2)
  near(integrate(x => (15 + 15 * x / 80 - 22.5) ** 2, 0, 80) / 80, 18.75)
})

caseCheck('calc2', 7, 'mean position and collected mass fraction', printed => {
  const density = (x: number) => 2.5 * (1 - x / 300) ** 2
  const mass = (a: number) => integrate(density, 0, a)
  const center = integrate(x => x * density(x), 0, 300) / mass(300)
  near(center, 75)
  printed(100 * mass(center) / mass(300), 4)
  printed(root(x => mass(x) - .75 * mass(300), 0, 300), 3)
  const pressure = (y: number) => 9810 * (.4 + y)
  near(integrate(y => pressure(y) * y, 0, 1.2) / integrate(pressure, 0, 1.2), .72)
})

caseCheck('calc2', 8, 'rest, reversal and arc length', printed => {
  for (const power of [3, 2]) {
    const speed = (s: number) => {
      const u = s ** power, rate = power * s ** (power - 1)
      return hypot(10 * rate, 10 * u * rate)
    }
    near(speed(0), 0)
    printed(integrate(speed, -1, 1), 3)
    near(10 - 10 * (-1) ** power, power === 3 ? 20 : 0)
  }
})

caseCheck('calc2', 9, 'directrix and travel limit', printed => {
  const stop = root(t => 60 - 1.5 * (16 - 60 * cos(t)), 0, pi)
  const unbounded = root(t => 1 + 1.5 * cos(t), 0, pi)
  assert(stop < unbounded)
  near(60 * cos(stop), -24)
  printed(stop * 180 / pi, 2)
  printed(unbounded * 180 / pi, 2)
})

caseCheck('calc2', 10, 'pulse survival and a timer with finite resolution', printed => {
  const peaks = (r: number, n: number) => {
    let x = 0
    for (let i = 0; i < n; i++) x = x * r + 6
    return x
  }
  printed(peaks(.8, 4), 3)
  printed(peaks(.8, 5), 4)
  printed(root(t => peaks(exp(-t / 20), 200) - 20, 1, 15), 4)
  assert(peaks(exp(-7.13 / 20), 200) > 20 && peaks(exp(-7.14 / 20), 200) < 20)
})

caseCheck('calc2', 11, 'sufficient certificate and necessary count', printed => {
  // Substitute x = 1/u to integrate the continuous comparison on a compact interval.
  const estimate = (n: number) => integrate(u => 8 / (1 + u), 0, 1 / n)
  printed(estimate(15), 5)
  printed(estimate(16), 5)
  assert(estimate(15) > .50 && estimate(16) <= .50)
  const tail = (n: number) => {
    let total = 8
    for (let j = 1; j <= n; j++) total -= 8 / (j * (j + 1))
    return total
  }
  printed(tail(14), 5)
  near(tail(15), .5)
})

caseCheck('calc2', 12, 'same terms in two orders', printed => {
  // Cancel the leading O(1/m) error using partial sums at m and 2m.
  function sequence(m: number) {
    let even = 0, reordered = 0
    for (let j = 1; j <= m; j++) {
      even += 1 / (2 * j - 1) - 1 / (2 * j)
      reordered += 1 / (4 * j - 3) + 1 / (4 * j - 1) - 1 / (2 * j)
    }
    return [even, reordered]
  }
  const short = sequence(10000), long = sequence(20000)
  short.forEach((v, i) => printed(2 * long[i] - v, 6))
  const bounds = Array.from({length: 250}, (_, n) => 40 / ((n + 1) * (n + 2)) + .0001 * n)
  assert.equal(bounds.findIndex(b => b <= .025), 43)
  assert.equal(bounds.indexOf(Math.min(...bounds)), 91)
  near(bounds[91], .0137751, 5e-8)
})

caseCheck('calc2', 13, 'slope rule via an independent integrating factor', printed => {
  const exact = exp(.125) * integrate(t => exp(-t * t / 2), 0, .5)
  const approx = .5 * (1 + .25 / 3 * (1 + .25 / 5))
  printed(approx, 5)
  const bound = .5 ** 7 / 105 / (1 - .25 / 9)
  assert(exact > approx && exact - approx < bound && bound < .00007654 && bound < .000080)
})

caseCheck('calc2', 14, 'opposing bounds on the excess stress', printed => {
  const excess = (z: number) => 200 * (Math.expm1(z) - z)
  const cubic = (z: number) => 100 * z ** 2 * (1 + z / 3)
  const quartic = (z: number) => cubic(z) + 200 * z ** 4 / 24
  printed(excess(.06), 8)
  printed(quartic(.06), 6)
  printed(quartic(.06) - cubic(.06), 6)
  const bound = 220 * .06 ** 5 / 120
  printed(bound, 10)
  assert(excess(.06) - cubic(.06) > .0001)
  for (let i = 0; i <= 300; i++) {
    const z = .06 * i / 300
    assert(abs(excess(z) - quartic(z)) <= bound)
  }
  const spread = 20 * (sqrt(1.0001) - sqrt(.9999))
  assert(spread / 2 > .00015)
})

caseCheck('physics1', 1, 'ordering two acceleration records', printed => {
  for (const early of [true, false]) {
    const velocity = (t: number) => -.4 + 1.2 * Math.max(0, Math.min(1, t - (early ? 0 : 1)))
    const turn = root(velocity, 0, 2)
    printed(integrate(velocity, 0, turn), 4)
    printed(integrate(velocity, 0, 2), 2)
    near(velocity(2), .8)
  }
})

caseCheck('physics1', 2, 'an observer attached to an accelerating platform', printed => {
  const t = root(x => 4.9 * x * (1 - x), .1, 2)
  const relative = (s: number) => .6 - 1.5 * s
  const dx = integrate(relative, 0, t)
  near(dx, -.15)
  printed(abs(dx), 3)
  printed(root(relative, 0, t), 2)
  printed(360 + atan2(4.9 - 9.8 * t, relative(t)) * 180 / pi, 2)
})

caseCheck('physics1', 3, 'load paths through nested scales', printed => {
  const pad = root(n => n + 18 - 6 * 9.8, 0, 100)
  const inside = 10 * 9.8
  printed(pad, 1)
  printed(inside, 1)
  printed(inside - 18, 1)
  near(pad + 4 * 9.8 + 18, inside)
})

caseCheck('physics1', 4, 'drag inferred from a transient', printed => {
  for (const exponent of [1, 2]) {
    const t = integrate(v => .20 / (2 - 2 * (v / 2) ** exponent), 0, 1)
    printed(t, 5)
    assert.equal(abs(t - .110) <= .003, exponent === 2)
  }
})

caseCheck('physics1', 5, 'signed work and electrical limits', printed => {
  const power = (t: number) => (-30 + 20 * t) * -2
  const draw = (t: number) => power(t) > 0 ? power(t) / .75 : power(t) * .5
  near(integrate(power, 0, 3), 0)
  const total = integrate(draw, 0, 3)
  printed(total, 1)
  printed(total / 3, 1)
  printed(draw(0), 1)
  assert(draw(0) > 70)
})

caseCheck('physics1', 6, 'separation and a one-sided reaction', printed => {
  const speed2 = (t: number) => 4 + 2 * 10 * 2 * (1 - cos(t))
  const normal = (t: number) => 10 * cos(t) - speed2(t) / 2
  const t = root(normal, 0, pi / 3)
  printed(t * 180 / pi, 2)
  printed(sqrt(speed2(t)), 3)
  printed(normal(pi / 3), 2)
  // A freely traveling particle launched tangent at separation moves outside the dome.
  for (const dt of [.01, .1, .5]) {
    const x = 2 * sin(t) + dt * sqrt(speed2(t)) * cos(t)
    const y = 2 * cos(t) - dt * sqrt(speed2(t)) * sin(t) - 5 * dt * dt
    assert(hypot(x, y) > 2)
  }
})

caseCheck('physics1', 7, 'momentum including the outgoing grains', printed => {
  for (const c of [0, 2, 4]) {
    const v = (t: number) => 3 + integrate(s => (c - 2) / (10 - s), 0, t, 128)
    if (c === 2) near(v(4), 3)
    else printed(v(4), 5)
    const out = integrate(s => v(s) - c, 0, 4, 256)
    near(6 * v(4) + out, 10 * 3 - 2 * 4)
  }
  const moment = integrate(t => 325 * t * t / 3, 0, 3) + integrate(t => 325 * t * (8 - t) / 5, 3, 8)
  near(moment / (325 * 4), 11 / 3)
})

caseCheck('physics1', 8, 'load inertia reflected to a drum', printed => {
  // Solve the cable equation from acceleration inferred independently on either side.
  const tension = root(f => (f - 2 * 9.8) / 2 - .1 * (3.6 - .24 - .1 * f) / .03, 0, 40)
  const alpha = (tension / 2 - 9.8) / .1
  printed(tension, 1)
  printed(alpha, 1)
  const theta = .5 * alpha * .5 ** 2
  const omega = alpha * .5
  printed(.5 * .03 * omega ** 2 + (.1 * omega) ** 2 + 19.6 * .1 * theta, 2)
  near((3.60 - .24) * theta, 11.76)
  assert(tension > 25)
})

caseCheck('physics1', 9, 'rolling on a slope and on a moving belt', printed => {
  const angle = pi / 8
  const model = root(f => 9.8 * sin(angle) - f - f, 0, 5)
  near(model, 1.87515, 5e-6)
  near(model / (9.8 * cos(angle)), .207107, 5e-7)
  const friction = .25 * 2 * 10, inertia = .5 * 2 * .1 ** 2
  const v = (t: number) => friction / 2 * t
  const omega = (t: number) => friction * .1 / inertia * t
  const slip = (t: number) => 3 - v(t) - .1 * omega(t)
  const t = root(slip, 0, 2)
  printed(t, 3)
  printed(omega(t), 1)
  const heat = integrate(s => friction * slip(s), 0, t)
  printed(heat, 2)
  printed(heat + v(t) ** 2 + .5 * inertia * omega(t) ** 2, 2)
})

caseCheck('physics1', 10, 'friction required at a bar foot', printed => {
  // Take moments about the smooth stop, eliminating its horizontal reaction.
  const theta = pi / 3
  const friction = (s: number) => (180 - 100 * .5 - 80 * (1 - s)) * cos(theta) / sin(theta)
  const limit = root(s => friction(s) - .3 * 180, 0, 1)
  printed(limit, 5)
  printed(friction(.5), 2)
  printed(friction(.6), 2)
  assert(friction(.5) < 54 && friction(.6) > 54)
  for (const gap of [.10, .15, .20]) {
    const extension = (load: number) => root(d => 10 * d + 12 * Math.max(0, d - gap) - load, 0, 1)
    near(extension(10 * gap), gap)
    near((extension(10 * gap) - extension(10 * gap - .1)) / .1, .1)
    near((extension(10 * gap + .1) - extension(10 * gap)) / .1, 1 / 22)
  }
})

caseCheck('physics1', 11, 'both velocity components on a bound orbit', printed => {
  // The eccentricity vector at (r, 0) is (r vy²/μ − 1, −r vx vy/μ).
  const r = 3200000, mu = 3.2e12, vx = 600, vy = 1000
  const e = hypot(r * vy ** 2 / mu - 1, -r * vx * vy / mu)
  const p = (r * vy) ** 2 / mu
  printed(p / (1 + e) / 1000, 0)
  printed(p / (1 - e) / 1000, 0)
  printed(p / (1 + e) / 1000 - 1800, 0)
  assert(p / (1 + e) > 1800000)
  assert(2400 * .875 ** 2 / (2 - .875 ** 2) < 1500)
})

caseCheck('physics1', 12, 'phase identifies one of two stiffnesses', printed => {
  for (const k of [60, 140]) {
    const phase = atan2(30, k - 100)
    printed(phase / 10, 5)
    assert.equal(abs(phase / 10 - .250) < .002, k === 60)
    const velocity = (t: number) => -.2 * sin(10 * t - phase)
    // Substitute the entire trajectory back into the direct forcing equation.
    for (let j = 0; j < 40; j++) {
      const t = j / 50
      near((k - 100) * .02 * cos(10 * t - phase) + 3 * velocity(t), cos(10 * t))
    }
    printed(integrate(t => cos(10 * t) * velocity(t), 0, pi / 5) * 5 / pi, 4)
  }
  const c = 4 * log(2) / .4
  assert(1000 / (5 * pi * c) < 9.70)
})

caseCheck('physics1', 13, 'separate two traveling components', printed => {
  const c = sqrt(50 / .020)
  const u = root(v => -v / c + (.3 - v) / c - .002, -.3, .3)
  printed(u, 3)
  printed(.3 - u, 3)
  const net = .020 * c * (u * u - (.3 - u) ** 2)
  printed(net, 4)
  near(net, -50 * .002 * .3)
})

caseCheck('physics1', 14, 'power from an acoustic standing pattern', printed => {
  const k = pi / (.2 * 2)
  const z = 1.2 * 340
  printed(k * 340 / (2 * pi), 0)
  const mean = (f: (angle: number) => number) => integrate(f, 0, 2 * pi) / (2 * pi)
  const incident = (t: number) => sqrt(2) * 2 * cos(t)
  const reflected = (t: number) => sqrt(2) * cos(t)
  printed(mean(t => reflected(t) ** 2) / mean(t => incident(t) ** 2), 3)
  for (const x of [0, .05, .2]) {
    const p = (t: number) => incident(t - k * x) + reflected(t + k * x)
    const v = (t: number) => (incident(t - k * x) - reflected(t + k * x)) / z
    printed(mean(t => p(t) * v(t)), 6)
    if (x !== .05) near(sqrt(mean(t => p(t) ** 2)), x === 0 ? 3 : 1)
  }
})
