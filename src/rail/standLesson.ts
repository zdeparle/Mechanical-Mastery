import { parseQuantity } from '../bank/units'
import { stand, startStand, type Stand } from './contact'
import type { Rule, StandDraft } from './benchSchema'

export const startingDraft: StandDraft = {
  version: 1,
  rule: '',
  estimate: '',
  opened: false,
  worked: false,
  trial: startStand,
}

export const models: [Rule, string][] = [
  ['equal', 'Split 100 N equally among the three supports.'],
  ['balance', 'Use vertical force balance and moments about both ends.'],
  ['position', 'Match the rail’s displacement to the stop, then check that every contact can push.'],
  ['skip', 'I don’t know yet.'],
]

export function ruleFeedback(rule: Rule) {
  if (rule === 'equal')
    return 'Reflection swaps A and B. It leaves C in the middle. Symmetry gives A = B and says nothing about C’s share.'
  if (rule === 'balance')
    return 'Once vertical balance and moments about A hold, moments about B give the same information. Which support sets an extra displacement condition?'
  if (rule === 'position')
    return 'With three loaded contacts, the rail must meet the stop at its displaced height. Check for contact before enforcing that condition.'
  return 'Three vertical forces need three independent conditions. Balance gives two. If the stop touches, its height supplies the missing condition.'
}

export function forceFeedback(text: string) {
  if (!text.trim()) return 'You left the numerical prediction open.'
  const value = parseQuantity(text, 'N')
  if ('error' in value) return value.error
  const v = value.value,
    solve = stand(startStand)
  if (v < 0) return 'The stop would have to pull the rail down. This contact can only push upward.'
  if (v > 100)
    return 'The upward forces at A and B must be nonnegative. Even if both end forces were zero, C could carry at most 100 N.'
  if (Math.abs(v - solve.C) <= 0.05 + Number.EPSILON * solve.C)
    return 'Your prediction agrees with the upward force at C to within 0.05 N.'
  if (Math.abs(v - 100 / 3) < 0.1)
    return 'A three-way split balances the forces. It leaves too much deflection at C for a rigid stop.'
  if (Math.abs(v - 100) < 0.05)
    return 'The stop could take all 100 N if it started flush. Here the rail has to bend through a gap first.'
  if (Math.abs(v - 50) < 0.05)
    return 'Each end carries 50 N before adding the stop. Once C pushes upward, both end reactions change.'
  if (Math.abs(v - 16) < 0.05)
    return 'That is the load left on the span after C pushes back. Subtract it from the full camera load.'
  if (Math.abs(v - 8) < 0.05)
    return 'That is one end reaction. Subtract both end reactions from the downward load to find C.'
  if (v === 0)
    return 'With C unloaded, the rail would move 3.125 mm into a 0.50 mm gap. The stop must push back.'
  return 'Compare the available 0.50 mm gap with the free drop. How much of that drop must the reaction at C cancel?'
}

export const experiments: [string, Stand][] = [
  ['Rigid center stop', startStand],
  ['Spring at the center', { ...startStand, stiffness: 32 }],
  ['Turn the rail on edge', { ...startStand, edge: true }],
  ['Just touching', { ...startStand, gap: 3.125 }],
  ['Camera at the quarter mark', { ...startStand, loadAt: 250, gap: 0 }],
  ['No stop', { ...startStand, stiffness: 0 }],
]
