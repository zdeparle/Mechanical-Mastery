import {close, parseQuantity, quantityParts} from '../bank/units'
import {unitHint} from './unitHints'
import type {MathExercise} from './catalog'
import type {MathDraft} from './schema'

type Reading = 'estimate' | 'answer'
export type MathFeedback = {
  kind: 'format' | 'unit' | 'domain' | 'scale' | 'outside' | 'likely' | 'retry' | 'fits'
  message: string
}

/** Recompute from the saved text. A checked flag is never evidence of correctness. */
export function editMath(draft: MathDraft, field: Reading, value: string): MathDraft {
  const text = value.slice(0, 100)
  return field === 'estimate'
    ? {...draft, estimate: text, estimated: false}
    : {...draft, answer: text, checked: false}
}

const shown = (n: number) => String(n).replace('-', '−')

// A nominal dimension and a shifted center may differ by just a few
// hundredths. Cap rounding windows by the nearest competing interpretation.
function matchMistake(m: MathExercise, x: number) {
  const match = m.mistakes.find(([value], i)=>{
    const distances = m.mistakes.map(([n],j)=>i===j ? Infinity : Math.abs(n-value))
    const gap = Math.min(Math.abs(value-m.answer)-m.tolerance,...distances)
    const abs = Math.max(0,Math.min(Math.abs(value)*0.003,gap/4))
    return close(x,value,{abs,rel:0})
  })
  if (!match) return undefined
  const [value,clue] = match
  // A rounded response may be near an intermediate value yet differ from it.
  // Suppress the comparison when both would print identically.
  const printed = Number(value.toPrecision(7))
  if (Number(x.toPrecision(7)) === printed) return clue
  const unit = m.unit === 'ratio' ? '' : ' ' + m.unit
  return 'Compare with ' + shown(printed) + unit + '. ' + clue
}

export function checkMath(m: MathExercise, field: Reading, raw: string): MathFeedback {
  const parsed = parseQuantity(raw, m.unit)
  if ('error' in parsed) {
    if (parsed.pattern !== 'unit') return {kind:'format', message:parsed.error}
    // A grouped numeral may leave the second group in the unit suffix.
    // Give an entry repair without guessing what the learner meant.
    if (/^\s*[+−-]?\d{1,3}\s+\d{3}(?!\d)/u.test(raw)) return {
      kind:'format', message:'Enter one number without spaces between digits. A space before the unit is fine.',
    }
    const fallback = m.unit === 'ratio' ? 'This result is dimensionless. Enter the number without a physical unit.' : parsed.error
    return {kind:'unit', message:unitHint(m.id,raw) ?? fallback}
  }
  const x = parsed.value
  const estimate = field === 'estimate'
  const wrong = estimate ? undefined : matchMistake(m, x)
  if (m.domain === 'phase' && (x < 0 || x >= 360)) return {
    kind: 'domain', message: wrong ?? 'Add or remove whole turns until the lag is at least 0° and below 360°.',
  }
  if (m.domain === 'nonnegative' && x < 0) return {
    kind: 'domain', message: 'This amount cannot fall below zero. ' + m.scale,
  }
  if ((m.domain === 'positive' || m.domain === 'count') && x <= 0) return {
    kind: 'domain', message: wrong ?? 'This quantity must be positive. ' + m.scale,
  }
  if (!estimate && m.domain === 'count' && !Number.isSafeInteger(x)) return {
    kind: 'domain', message: wrong ?? 'Only whole paths are available. Compare the adjacent integers against the minimum width.',
  }
  if (estimate) {
    const [low,high] = m.range
    const below = x < low && !close(x, low, {abs:0,rel:0})
    const above = x > high && !close(x, high, {abs:0,rel:0})
    const position = below ? 'Below' : above ? 'Above' : 'Inside'
    return {
      kind: below || above ? 'outside' : 'scale',
      message: position + ' the rough range of ' + shown(low) + ' to ' + shown(high)
        + (m.unit === 'ratio' ? '' : ' ' + m.unit) + '. ' + m.scale,
    }
  }
  if (close(x,m.answer,{abs:m.tolerance,rel:0})) {
    return {kind:'fits', message: (m.tolerance ? 'Within tolerance. ' : 'Exact match. ') + m.verify}
  }
  if (wrong) return {kind: 'likely', message:wrong}
  if (m.unit === '%' && close(100*x,m.answer,{abs:m.tolerance,rel:0})) {
    const parts = quantityParts(raw)
    if ('suffix' in parts && !parts.suffix) return {
      kind:'likely', message:'This number fits as a fraction. A bare number here means percent. Multiply by a hundred or append “ratio” to the fraction.',
    }
  }
  if (x * m.answer < 0) return {kind:'retry', message:'Check the sign. ' + m.scale}
  if (x >= m.range[0] && x <= m.range[1]) {
    const direction = x < m.answer ? 'above' : 'below'
    return {kind:'retry', message:'That fits the rough scale. The calculated result lies ' + direction + ' this value. Check the arithmetic before rounding.'}
  }
  return {kind:'retry', message:'Check the scale. ' + m.scale}
}
