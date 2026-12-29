import { parseQuantity, close } from '../bank/units'
import { fixed, readable } from '../rigs/format'
import type { Rig, Values } from '../rigs/types'
import { calculations } from './calculations'
import { priorityFor } from './priorities'
import { probes } from './probes'
import { inspection } from './moment'
import { trial, proposal, quantityText } from './trial'
import { type Assessment, type Decision, type Disposition, type ProposalEdition, currentProposal, validDecision } from './schema'

export const labels = {
  a: 'Keep A',
  b: 'Choose B',
  equal: 'Both pass and tie',
  reject: 'Neither passes',
} as const
export const emptyDecision = (): Decision => ({ choice: '', numeric: '', probe: '' })
export function evaluate(
  r: Rig,
  input: Values,
  twist = false,
  edition: ProposalEdition = currentProposal,
  recorded?: Values,
) {
  const k = twist ? 1 : 0
  const a = trial(r, input, twist)
  const b = edition === 2 && recorded ? trial(r, recorded, twist) : proposal(r, a, twist, edition)
  const priority = priorityFor(r.id, a, b)
  const { criterion, higher } = priority
  // Tie at the exact displayed resolution. Never round an engineering limit.
  const x = Number(fixed(criterion.at(a), criterion.places)),
    y = Number(fixed(criterion.at(b), criterion.places))
  const preferred: Exclude<Disposition, ''> =
    !a.feasible && !b.feasible
      ? 'reject'
      : !a.feasible
        ? 'b'
        : !b.feasible
          ? 'a'
          : x === y
            ? 'equal'
            : x > y === higher
              ? 'a'
              : 'b'
  return {
    a,
    b,
    edition,
    twist,
    priority,
    preferred,
    quantity: calculations[r.id][k](b),
    counterpart: calculations[r.id][k](a).target,
    probe: probes[r.id][k],
    moment: inspection(r.id, a, twist),
  }
}
export type Evaluation = ReturnType<typeof evaluate>

export function assess(ev: Evaluation, answer: Decision, supported = false): Assessment {
  if (!validDecision(answer)) throw new RangeError('Unknown review response.')
  const value = parseQuantity(answer.numeric, ev.quantity.unit)
  const calculation =
    'value' in value && close(value.value, ev.quantity.target, { abs: ev.quantity.tolerance, rel: 0 })
  return {
    ...(ev.edition === 1 ? { version: 1 as const } : { version: 2 as const, candidate: { ...ev.b.values } }),
    values: { ...ev.a.values },
    answer: { ...answer },
    supported,
    feasible: ev.a.feasible,
    comparison: ev.preferred === answer.choice,
    calculation,
    tested: answer.probe === ev.probe.correct,
    at: ev.moment.at,
  }
}

export const checked = (s: Assessment) => Number(s.comparison) + Number(s.calculation) + Number(s.tested)
export const justified = (s: Assessment) => s.feasible && checked(s) === 3

export function numericalFeedback(ev: Evaluation, s: Assessment) {
  const { unit, tolerance, target, method } = ev.quantity
  const input = s.answer.numeric
  const parsed = parseQuantity(input, unit)
  if (!input.trim())
    return 'No quantity recorded. Use B’s full run, including a negative margin if the limit is exceeded.'
  if ('error' in parsed) return parsed.error
  const places = Math.max(1, 1 + Math.ceil(-Math.log10(tolerance)))
  const exact = quantityText(target, unit, places)
  const matches = (y: number) => close(parsed.value, y, { abs: tolerance, rel: 0 })
  const tip = s.calculation
    ? 'Within tolerance. '
    : matches(ev.counterpart)
      ? 'This result fits A. Apply the proposed change before calculating B. '
      : matches(-target)
        ? 'The magnitude fits, but the sign is reversed. '
        : Math.abs(target) > tolerance &&
            [1e-3, 1e3, 1e-6, 1e6].some((z) => matches(target * z) && Math.abs(target * z) > tolerance)
          ? 'Check the metric prefix. Include your original unit to let the workshop convert it. '
          : 'After conversion, the entry is ' + quantityText(parsed.value, unit, 7) + '. '
  return tip + method + ' For B, that gives ' + exact + '.'
}

export function decisionFeedback(ev: Evaluation, s: Assessment) {
  const { criterion, higher } = ev.priority
  const display = (n: number) =>
    quantityText(Number(fixed(n, criterion.places)), criterion.unit, criterion.places)
  const message = s.comparison
    ? ''
    : !s.answer.choice
      ? 'No recommendation recorded. '
      : s.answer.choice === 'reject'
        ? 'At least one setup clears the brief. '
        : s.answer.choice === 'equal' && !ev.b.feasible
          ? 'B misses a requirement. '
          : s.answer.choice === 'equal' && !ev.a.feasible
            ? 'A misses a requirement. '
            : (s.answer.choice === 'a' && !ev.a.feasible) || (s.answer.choice === 'b' && !ev.b.feasible)
              ? 'That setup misses a requirement. '
              : ''
  const explanation =
    ev.preferred === 'reject'
      ? 'Both setups miss at least one requirement.'
      : !ev.a.feasible || !ev.b.feasible
        ? 'Only ' + (ev.a.feasible ? 'A' : 'B') + ' passes.'
        : ev.preferred === 'equal'
          ? 'The two readings tie at the stated precision.'
          : criterion.label +
            ' · ' +
            display(criterion.at(ev.a)) +
            ' for A and ' +
            display(criterion.at(ev.b)) +
            ' for B. Choose the ' +
            (higher ? 'higher' : 'lower') +
            ' reading.'
  return message + explanation + ' ' + ev.priority.explanation
}

export function probeFeedback(ev: Evaluation, s: Assessment) {
  const { probe } = ev
  const chosen = s.answer.probe
  if (!chosen) return 'No test selected. Which observation would differ between the two proposed mechanisms?'
  const reason = probe.options[chosen][1]
  if (s.tested) return reason
  const [action, why] = probe.options[probe.correct]
  return reason + ' ' + action + ' ' + why
}

export const goal = (ev: Evaluation) =>
  ev.priority.instruction +
  ' If both pass, round the ' +
  ev.priority.criterion.label.toLowerCase() +
  ' to the nearest ' +
  readable(1 / 10 ** ev.priority.criterion.places, 8) +
  (ev.priority.criterion.unit === '°' ? '' : ' ') +
  ev.priority.criterion.unit +
  '. Equal readings count as a tie.'
