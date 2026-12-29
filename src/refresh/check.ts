import {close, parseQuantity} from '../bank/units'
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
  return m.mistakes.find(([value], i)=>{
    const distances = m.mistakes.map(([n],j)=>i===j ? Infinity : Math.abs(n-value))
    const gap = Math.min(Math.abs(value-m.answer)-m.tolerance,...distances)
    const abs = Math.max(0,Math.min(Math.abs(value)*0.003,gap/4))
    return close(x,value,{abs,rel:0})
  })
}

export function checkMath(m: MathExercise, field: Reading, raw: string): MathFeedback {
  const parsed = parseQuantity(raw, m.unit)
  if ('error' in parsed) {
    return {kind: parsed.pattern === 'unit' ? 'unit' : 'format', message: parsed.error}
  }
  const x = parsed.value
  const estimate = field === 'estimate'
  const wrong = estimate ? undefined : matchMistake(m, x)
  if (m.domain === 'phase' && (x < 0 || x >= 360)) return {
    kind: 'domain', message: wrong?.[1] ?? 'Add or remove whole turns until the lag is at least 0° and below 360°.',
  }
  if (m.domain === 'nonnegative' && x < 0) return {
    kind: 'domain', message: 'This amount cannot fall below zero. ' + m.scale,
  }
  if ((m.domain === 'positive' || m.domain === 'count') && x <= 0) return {
    kind: 'domain', message: wrong?.[1] ?? 'This quantity must be positive. ' + m.scale,
  }
  if (!estimate && m.domain === 'count' && !Number.isSafeInteger(x)) return {
    kind: 'domain', message: wrong?.[1] ?? 'Only whole paths are available. Compare the adjacent integers against the minimum width.',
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
  if (wrong) return {kind: 'likely', message: wrong[1]}
  if (x * m.answer < 0) return {kind:'retry', message:'Check the sign. ' + m.scale}
  if (x >= m.range[0] && x <= m.range[1]) {
    const direction = x < m.answer ? 'above' : 'below'
    return {kind:'retry', message:'That fits the rough scale. The calculated result lies ' + direction + ' this value. Check the arithmetic before rounding.'}
  }
  return {kind:'retry', message:'Check the scale. ' + m.scale}
}
