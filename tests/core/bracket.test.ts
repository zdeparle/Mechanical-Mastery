import { test } from 'node:test'
import assert from 'node:assert/strict'
import { conditions, orders, choices, fit, orderable, checkSolid, checkOrder } from '../../src/rail/bracket'
import { flanged, minimumHeight, stripMoment } from '../../src/rail/model'
import { defaultShop, validShop } from '../../src/rail/bracketSchema'
import { parseArchive } from '../../src/core/records'
import { validPayload } from '../../src/core/payload'

test('the continuous solid limit accepts the correctly rounded proof only with the corresponding shop instruction', () => {
  // I ≤ Ah²/12, central deflection P L³/(48EI) in N, mm, MPa.
  const bound = (100 * 1000 ** 3) / (48 * 200000 * 19200)
  assert.equal(Math.round(bound * 1000), 543)
  for (const value of ['.543', '543 µm', '0.0543 cm', String(bound), String(bound / 25.4) + ' in']) {
    assert.ok(checkSolid('none', value, 15).correct)
    assert.equal(checkSolid('build', value, 24).correct, false)
  }
  for (const value of [
    '.542',
    '.544',
    '.5',
    '.1953125',
    '54.3 mm',
    '-0.543',
    '',
    '0',
    '.543 kg',
    '0.543 m',
  ]) {
    assert.equal(checkSolid('none', value, 24).correct, false)
  }
  assert.match(checkSolid('none', '3.125 mm', 10).message, /trial/)
  assert.match(checkSolid('none', '.1953125 mm', 10).message, /40 mm/)
  assert.match(checkSolid('none', '.542', 24).message, /round/i)
})

test('parallel-axis construction verifies every available I-section and all four combinations of loads and side liners', () => {
  for (const order of orders)
    for (const condition of conditions) {
      const { rows, passing, firstNarrow, lastSteady } = choices(order, condition)
      assert.equal(rows.length, order === 'stock' ? 20 : 96)
      for (const [index, row] of rows.entries()) {
        const { t } = row
        assert.ok(orderable(t, order))
        const clear = 24 - 2 * t,
          flangeArea = (400 - clear * 4) / 2,
          b = flangeArea / t
        const I = (4 * clear ** 3) / 12 + 2 * ((b * t ** 3) / 12 + flangeArea * (12 - t / 2) ** 2)
        const force = condition === 'both' || condition === 'cable' ? 101 : 100
        const opening = condition === 'both' || condition === 'liners' ? 18.32 : 18.4
        const sag = (force * 1000 ** 3) / (48 * 200000 * I)
        assert.ok(Math.abs(row.I - I) < 1e-8)
        assert.ok(Math.abs(row.sag - sag) < 1e-12)
        assert.ok(Math.abs(row.b - b) < 1e-10)
        assert.ok(Math.abs(row.area - 400) < 1e-10)
        assert.ok(Math.abs(row.gap - (opening - b)) < 1e-12)
        assert.equal(row.passes, b <= opening && sag <= 0.5)
        if (index > 0) {
          assert.ok(row.b < rows[index - 1].b)
          assert.ok(row.sag > rows[index - 1].sag)
        }
        assert.equal(checkOrder(t, order, condition, 'build').correct, row.passes)
        assert.equal(checkOrder(t, order, condition, 'none').correct, !passing.length && t === lastSteady.t)
      }
      if (!passing.length) assert.ok(firstNarrow.t > lastSteady.t)
    }
})

test('catalog rejection is a narrower claim than physical impossibility', () => {
  for (const condition of conditions) {
    const { lastSteady, firstNarrow, passing } = choices('stock', condition)
    assert.equal(lastSteady.t, 10.5)
    assert.equal(firstNarrow.t, 11)
    assert.equal(passing.length, 0)
  }
  const passing = conditions.map((c) => choices('custom', c).passing.map((r) => r.t))
  assert.deepEqual(passing, [[10.6, 10.7], [10.7], [10.6], []])
  assert.match(checkOrder(10.5, 'stock', 'plain', 'build').message, /76.2 µm too wide/)
  assert.match(checkOrder(11, 'stock', 'plain', 'build').message, /7.7 µm too far/)
  assert.match(checkOrder(10.6, 'custom', 'both', 'none').message, /10.7 mm/)
  assert.ok(fit(10.8).sag > 0.5)
  assert.equal(fit(10.8).sag.toFixed(2), '0.50')
  assert.equal(fit(10.8).steady, false)
})

test('a size between cuts cannot be silently rounded to a listed option', () => {
  for (const invalid of [NaN, Infinity, -2, 0, 1.999, 11.6, 12]) {
    assert.throws(() => fit(invalid))
    assert.equal(orderable(invalid, 'custom'), false)
  }
  assert.equal(orderable(10.65, 'custom'), false)
  assert.equal(orderable(10.6, 'stock'), false)
  assert.throws(() => checkOrder(10.6, 'stock', 'plain', 'build'))
  assert.throws(() => fit(10.6, 'unknown' as never))
  assert.throws(() => choices('unknown' as never))
  assert.throws(() => flanged(24, 12, 4))
  assert.throws(() => flanged(24, 4, 20))
})

test('a machining pitch is a real constraint and two-decimal display rounding cannot qualify a design', () => {
  // Check two hypothetical off-list sections by direct subtraction.
  for (const t of [10.62, 10.64]) {
    const b = 4 + 152 / t
    const inert = (b * 24 ** 3 - (b - 4) * (24 - 2 * t) ** 3) / 12
    const sag = (101 * 1e9) / (48 * 2e5 * inert)
    const row = fit(t, 'both')
    assert.ok(Math.abs(row.sag - sag) < 1e-12)
    assert.ok(row.fits)
    assert.equal(row.passes, t === 10.62)
    assert.equal(orderable(t, 'custom'), false)
    assert.equal(sag.toFixed(2), '0.50')
  }
})

test('checked decisions and old scalar inputs are transferable, mixed or impossible shop records are rejected', () => {
  const older = {
    'bracket-depth': 18,
    'bracket-limit': 0.75,
    'bracket-proof': '0.543 mm',
    'bracket-decision': 'none',
  }
  const next = {
    ...defaultShop,
    condition: 'liners',
    order: 'custom',
    custom: { t: 10.7, checked: true, verdict: 'build' },
  }
  const checked = { height: 20, proof: '543 μm', verdict: 'none' }
  const values = { ...older, 'bracket-checked': checked, 'bracket-shop': next }
  for (const schema of [1, 2]) {
    const entries = Object.entries(values).map(([key, value]) => ({ key, value, at: 2026, rev: 'clock-1' }))
    assert.deepEqual(parseArchive(JSON.stringify({ app: 'mechanical-mastery', schema, entries })), entries)
  }
  assert.ok(validShop(defaultShop))
  for (const v of [
    null,
    [],
    {},
    true,
    0,
    { ...next, other: true },
    { ...next, version: 3 },
    { ...next, order: 'turned' },
    { ...next, condition: 'cables' },
    { ...next, stock: next.custom },
    { ...next, stock: { ...next.stock, checked: true } },
    { ...next, custom: { ...next.custom, t: '10.7' } },
    { ...next, custom: { ...next.custom, t: 10.62 } },
    { ...next, stock: { ...next.stock, t: Infinity } },
    { ...next, custom: { ...next.custom, verdict: 'yes' } },
    { ...next, stock: { ...next.stock, size: 4 } },
  ])
    assert.equal(validShop(v), false)
  assert.equal(validPayload('bracket-shop:other', next), false)
  assert.equal(validPayload('bracket-checked', { ...checked, height: 25 }), false)
  assert.equal(validPayload('bracket-checked', { ...checked, proof: 0.543 }), false)
})

test('impossible dimensions and nonfinite target inputs cannot produce apparent clearance', () => {
  for (const x of [NaN, Infinity, -Infinity, 0]) {
    assert.throws(() => flanged(x, 4, 4))
    assert.throws(() => flanged(24, x, 4))
    assert.throws(() => flanged(24, 4, x))
    assert.throws(() => flanged(24, 4, 4, x))
    assert.throws(() => minimumHeight(400, x))
    assert.throws(() => minimumHeight(x, 0.5))
    assert.throws(() => stripMoment(40, x, 10, 0.1))
  }
  assert.throws(() => stripMoment(40, 10, 10, Infinity))
})
