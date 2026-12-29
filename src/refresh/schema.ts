/** Only learner input and disclosure state cross the sync boundary. */
export type MathDraft = {
  version: 1
  estimate: string
  answer: string
  estimated: boolean
  checked: boolean
  hint: boolean
  solution: boolean
}

export const blankMath: MathDraft = {
  version: 1, estimate: '', answer: '', estimated: false, checked: false, hint: false, solution: false,
}

export function validMath(value: unknown): value is MathDraft {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const v = value as Record<string, unknown>
  return Object.keys(v).length === 7 && Object.keys(blankMath).every(key => Object.hasOwn(v, key))
    && v.version === 1
    && typeof v.estimate === 'string' && v.estimate.length <= 100
    && typeof v.answer === 'string' && v.answer.length <= 100
    && typeof v.estimated === 'boolean' && (!v.estimated || !!v.estimate.trim())
    && typeof v.checked === 'boolean' && (!v.checked || !!v.answer.trim())
    && typeof v.hint === 'boolean' && typeof v.solution === 'boolean'
}
