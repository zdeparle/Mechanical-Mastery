import assert from 'node:assert/strict'
import test from 'node:test'
import { ghost } from '../../src/projects/ghost'

function boundary(lo: number, hi: number, excess: (x: number) => number) {
  assert.ok(excess(lo) < 0 && excess(hi) > 0)
  for (let i = 0; i < 64; i++) {
    const mid = (lo + hi) / 2
    if (excess(mid) > 0) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

const zeta = 0.02
const ratio = Math.sqrt(1 - zeta ** 2)

// Independently recover the fit limit from a phase-shifted sine. The release
// is always the original plant, even after the adapter changes the drive.
function releaseError(frequency: number) {
  let squared = 0
  for (let i = 0; i <= 240; i++) {
    const t = i * 0.0005
    const x = (w: number) =>
      (0.4 / ratio) * Math.exp(-zeta * w * t) * Math.sin(ratio * w * t + Math.acos(zeta))
    squared += (x(2 * Math.PI * frequency) - x(Math.sqrt(80000 / 0.2))) ** 2
  }
  return Math.sqrt(squared / 241)
}

for (const revised of [false, true]) {
  const title = revised ? 'Two print edges' : 'Single print edge'
  test(title + ' · independently recovered limits include equality and reject nearby misses', () => {
    const c = ghost(revised)
    const v = { ...c.start, mass: 0.2, stiffness: revised ? 100 : 80, profile: 2, fitHz: 100.7, fitZ: 2 }
    const w = Math.sqrt((1000 * v.stiffness) / (v.mass + (revised ? 0.12 : 0)))
    const wd = w * ratio
    const decay = w * zeta
    // Half-angle identities for |1 - exp(λg)| and |1 + exp(iωd d)|.
    const g = 0.013
    const pair = revised
      ? Math.hypot(1 - Math.exp(-decay * g), 2 * Math.exp((-decay * g) / 2) * Math.sin((wd * g) / 2))
      : 1
    const envelope = (ms: number) =>
      ((0.8 / ratio) * pair * Math.abs(Math.cos((wd * ms) / 2000))) / (1 + Math.exp((decay * ms) / 1000))
    const halfPeriod = (1000 * Math.PI) / wd
    const rms = boundary(100.66, 101.5, (hz) => releaseError(hz) - 0.008)
    const residual = boundary(halfPeriod, halfPeriod + 1, (ms) => envelope(ms) - 0.008)
    const settle = boundary(
      halfPeriod,
      halfPeriod + 1,
      (ms) => ms + (1000 / decay) * Math.log(Math.max(envelope(ms), 0.02) / 0.02) - 8,
    )
    const check = (key: 'fitHz' | 'delay', value: number, limit: string) => {
      for (const offset of [-1e-7, 0, 1e-7]) {
        const result = c.run({ ...v, delay: halfPeriod, [key]: value + offset })
        const item = result.limits.find((item) => item.name === limit)!
        assert.equal(item.pass, offset <= 0, limit)
        assert.equal(item.detail.includes('unrounded value exceeds'), offset > 0, limit)
      }
    }
    check('fitHz', rms, 'Release fit')
    check('delay', residual, 'Residual motion')
    check('delay', 6, 'Command duration')
    check('delay', settle, 'Settling time')
  })
}
