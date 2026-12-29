import type { Stand } from './contact'
import type { Spot, SurveyDraft } from './stations'

export type Rule = '' | 'equal' | 'balance' | 'position' | 'skip'
export type StandDraft = {
  version: 1
  rule: Rule
  estimate: string
  opened: boolean
  worked: boolean
  trial: Stand
}
const record = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value)
const num = (x: unknown, min: number, max: number) =>
  typeof x === 'number' && Number.isFinite(x) && x >= min && x <= max
const text = (x: unknown, max: number) => typeof x === 'string' && x.length <= max
function spot(x: unknown): x is Spot {
  return (
    record(x) &&
    Object.keys(x).length === 3 &&
    num(x.carriage, 0, 1000) &&
    num(x.probe, 0, 1000) &&
    typeof x.edge === 'boolean'
  )
}
export function validSurvey(x: unknown): x is SurveyDraft {
  return (
    record(x) &&
    Object.keys(x).length === 7 &&
    x.version === 1 &&
    typeof x.opened === 'boolean' &&
    typeof x.checked === 'boolean' &&
    typeof x.prediction === 'string' &&
    ['', 'neither', 'camera', 'span', 'both', 'unsure'].includes(x.prediction) &&
    (!x.opened || !!x.prediction) &&
    spot(x.spot) &&
    (x.baseline === null || spot(x.baseline)) &&
    text(x.mark, 100) &&
    (!x.checked || x.opened)
  )
}
export function validStand(x: unknown): x is StandDraft {
  if (
    !record(x) ||
    Object.keys(x).length !== 6 ||
    x.version !== 1 ||
    typeof x.rule !== 'string' ||
    !['', 'equal', 'balance', 'position', 'skip'].includes(x.rule) ||
    typeof x.worked !== 'boolean' ||
    typeof x.opened !== 'boolean' ||
    (x.opened && !x.rule) ||
    !text(x.estimate, 100)
  )
    return false
  const v = x.trial
  return (
    record(v) &&
    Object.keys(v).length === 5 &&
    typeof v.edge === 'boolean' &&
    num(v.loadAt, 1, 999) &&
    num(v.stopAt, 100, 900) &&
    num(v.gap, 0, 4) &&
    (v.stiffness === 'rigid' || v.stiffness === 0 || num(v.stiffness, 1, 10000))
  )
}
