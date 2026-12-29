import { flanged } from './model'
import { restricted } from '../core/take'
import { parseQuantity } from '../bank/units'
import { orderable, type SizeList, type Shot, type Instruction } from './bracketSchema'
export { orderable }
export type Verdict = Instruction

/** Use mm for large clearances and micrometers near the limiting cut. */
export function clearance(mm: number) {
  return mm >= 1 ? mm.toFixed(2) + ' mm' : (mm * 1000).toFixed(1) + ' µm'
}

/** The first brief is a continuous-height design problem. The optional
 * tolerance choices never change the 0.50 mm evidence being checked. */
export function checkSolid(verdict: Verdict, proof: string, h: number) {
  const given = parseQuantity(proof, 'mm')
  const { model, best } = restricted(h)
  const miss = (message: string) => ({ correct: false, message })
  if ('error' in given) return miss(given.error)
  if (given.value <= 0)
    return miss('Use the magnitude of the downward movement. A loaded beam with finite stiffness must move.')
  if (verdict === 'build')
    return miss(
      'Your section drops ' +
        model.sag.toFixed(4) +
        ' mm. Compare that with 0.50 mm. How much height is left under the bracket?',
    )
  if (!verdict) return miss('Choose an instruction for the shop.')
  if (Math.abs(given.value - best.sag) <= 0.0005)
    return {
      correct: true,
      message:
        'The limit rules out every solid rectangle. At fixed area the deepest section has the largest I. Even that section misses the target by ' +
        ((best.sag - 0.5) * 1000).toFixed(1) +
        ' µm.',
    }
  if (Math.abs(given.value - 0.5) <= 0.0005)
    return miss(
      'That is the allowed sag. What does the stiffest permitted rectangle actually do under 100 N?',
    )
  if (Math.abs(given.value - 0.1953125) <= 0.0005)
    return miss(
      'That reading fits the 40 mm deep rail from the first shoot. The new bracket leaves only 24 mm.',
    )
  if (h < 24 && Math.abs(given.value - model.sag) <= 0.0005)
    return miss(
      'That reading describes your trial. Increase the depth without changing the area. Where must the search stop?',
    )
  if (Math.abs(given.value - best.sag) < 0.002)
    return miss(
      'Check the rounding. Carry 400/h as a fraction and round the sag to the nearest 0.001 mm only at the end.',
    )
  return miss(
    'One failed section is only one trial. Which height gives the greatest second moment, and how far does that rail sag?',
  )
}

export const conditions = ['plain', 'liners', 'cable', 'both'] as const
export type Condition = Shot
export const orders = ['stock', 'custom'] as const
export type Order = SizeList
export const slotWidth = 18.4
export const maxSag = 0.5
export const thicknessMin = 2,
  thicknessMax = 11.5

/** h, web thickness, flange thickness and slot dimensions in mm.
 * The width is determined by steel area. The two stationary liners are
 * outside the section and carry no bending load. */
export function fit(t: number, condition: Condition = 'plain') {
  if (!Number.isFinite(t) || t < thicknessMin || t > thicknessMax || !conditions.includes(condition))
    throw RangeError('Check flange thickness and shot conditions.')
  const lining = condition === 'liners' || condition === 'both' ? 0.04 : 0
  const load = condition === 'cable' || condition === 'both' ? 101 : 100
  const { b, area, I, sag: normal } = flanged(24, t, 4, 400)
  const width = slotWidth - 2 * lining,
    sag = normal * (load / 100)
  const gap = width - b,
    margin = maxSag - sag
  return {
    t,
    b,
    area,
    I,
    width,
    load,
    sag,
    gap,
    margin,
    fits: gap >= 0,
    steady: margin >= 0,
    passes: gap >= 0 && margin >= 0,
  }
}

export type Fit = ReturnType<typeof fit>

/** Work in tenths so neither accumulated decimal steps nor dialog
 * rounding can promote a non-orderable size. */
export function choices(order: Order, condition: Condition = 'plain') {
  if (!orders.includes(order)) throw RangeError('Select stock or custom cuts.')
  const pitch = order === 'stock' ? 5 : 1
  const rows: Fit[] = []
  for (let k = 20; k <= 115; k += pitch) rows.push(fit(k / 10, condition))
  const lastSteady = rows.findLast((r) => r.steady)!
  const firstNarrow = rows.find((r) => r.fits)!
  return { rows, lastSteady, firstNarrow, passing: rows.filter((r) => r.passes) }
}

export function checkOrder(t: number, order: Order, condition: Condition, verdict: Verdict) {
  if (!orderable(t, order)) throw RangeError('Choose an available flange thickness.')
  const row = fit(t, condition),
    list = choices(order, condition)
  const miss = (message: string) => ({ correct: false, message })
  const matches = (message: string) => ({ correct: true, message })
  if (!verdict) return miss('Choose an instruction for the shop.')
  if (verdict === 'build') {
    if (!row.fits)
      return miss(
        'This flange is ' +
          clearance(-row.gap) +
          ' too wide. Keep the area fixed and try a thicker flange. Watch both readings.',
      )
    if (!row.steady)
      return miss(
        'The width fits, but the camera drops ' +
          (-row.margin * 1000).toFixed(1) +
          ' µm too far. A thinner flange puts more of the steel near the two outside faces.',
      )
    return matches(
      'This size meets both limits in the ideal model. The total side clearance is ' +
        (row.gap * 1000).toFixed(1) +
        ' µm and the remaining sag allowance is ' +
        (row.margin * 1000).toFixed(1) +
        ' µm.',
    )
  }
  if (row.passes)
    return miss(
      'Your selected size is a counterexample. Check the width and sag margins before ruling out the entire list.',
    )
  if (t !== list.lastSteady.t)
    return miss(
      row.steady
        ? 'Check the next thicker size. Does it still meet the sag limit?'
        : 'Work back to the thickest available size that meets the sag limit.',
    )
  return matches(
    'There is no qualifying size on this list. At ' +
      t.toFixed(1) +
      ' mm the section is still too wide. At ' +
      list.firstNarrow.t.toFixed(1) +
      ' mm it fits, but the shot dips too far. Every other size makes at least one of those readings worse.',
  )
}
