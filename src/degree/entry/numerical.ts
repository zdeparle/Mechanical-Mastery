import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Choose a scale for an error',
    repair: {
      title: 'Write the absolute error before forming a ratio',
      why: 'Floating-point comparisons in Computing use a reference scale. The same choice governs how a numerical solver should report small discrepancies.',
      url: '/courses/computing/08',
      steps: [
        text('A length estimate is 39.8 mm and its reference is 40 mm. The absolute error is 0.2 mm. The relative error against that reference is 0.2/40 = 0.005, or 0.5%.'),
        text('In meters the absolute error is 0.0002 m, but the ratio stays fixed.'),
        text('If the reference were exactly zero, an absolute limit or a separately specified scale would be needed.')
      ]
    },
    checks: [
      decide('A solver predicts a reaction of 0.003 N at a support whose exact reaction is zero. Which report uses only the information given?',
        [['The relative error is 0.3%.', 'That percentage silently uses 1 N as a scale. No such reference was specified.'],
         ['The absolute error is 0.003 N.', 'The absolute difference is defined even when the reference vanishes.'],
         ['The relative error is exactly zero.', 'Relative error against a zero reference requires division by zero.']],
        1, 'List the denominator needed by each relative claim.',
        [text('Subtracting the reference from the prediction gives 0.003 N.'),text('The usual relative error against the exact value is undefined here. A tolerance decision needs another scale or an absolute limit.')],
        'Changing units gives 3 mN. The numerical size alone cannot establish acceptability.'),
      numerical('A reference displacement is −2.50 mm. A model returns −2.44 mm. Find the absolute error divided by the magnitude of the reference, expressed as a percentage.',
        'Relative error', '%', 2.4, 0.001, 'Both the numerator and denominator are magnitudes.',
        [text('The absolute difference is 0.06 mm and the reference magnitude is 2.50 mm.'),
         text('The ratio is 0.024. Multiplying by 100 gives 2.4%.')],
        '2.4% of 2.50 mm restores the 0.06 mm discrepancy.',
        [[0.024, '0.024 is the ratio before expressing it as a percentage.'], [-2.4, 'Error magnitude divided by reference magnitude is nonnegative.']])
    ]
  },
  {
    skill: 'Check a candidate solution by substitution',
    repair: {
      title: 'Evaluate all the equations at the same candidate',
      why: 'A computed linear solution is checked against the original equations. Linear Algebra explains why satisfying only a transformed row can miss an error.',
      url: '/courses/linear/01',
      steps: [
        text('Take x + y = 8 and 2x − y = 1. At the trial pair (4, 4) the two left sides are 8 and 4.'),
        text('Using right side minus left side gives residuals 0 and −3. The first equation alone would accept the trial.'),
        text('Adding the original equations gives 3x = 9, so the corrected solution (3, 5) satisfies both.')
      ]
    },
    checks: [
      numerical('The equations are 2x − y = 1 and x + 4y = 10. For the trial vector (3, 1), find the second component of the residual defined as right side minus left side.',
        'Second residual', '', 3, 0.001, 'Use the second row of the original system.',
        [text('At x = 3 and y = 1 the second row evaluates to 3 + 4 = 7.'),text('The defined residual is 10 − 7 = 3.')],
        'Adding 3 to the trial left side recovers the stated right side.',
        [[-3, 'Reversing the subtraction changes the residual sign.'], [-4, '−4 belongs to the first equation.']]),
      decide('A two-equation system has rows x + 2y = 6 and 3x + 6y = 18. A candidate makes both residuals zero. What follows?',
        [['That candidate is the unique solution.', 'The second equation repeats the first with a factor of three.'],
         ['The equations contradict one another.', 'The same row multiplier applies to the right side.'],
         ['The candidate is one of infinitely many solutions.', 'The single independent equation leaves a free coordinate.']],
        2, 'Compare each coefficient and right side in the second row with the corresponding first-row entry.',
        [text('Subtracting three times row one from row two gives 0 = 0.'),text('Every real y paired with x = 6 − 2y gives zero residuals.')],
        'Both (6, 0) and (0, 3) solve the system exactly.')
    ]
  },
  {
    skill: 'Apply one first-order step to a state',
    repair: {
      title: 'Evaluate the slope at the stated time and state',
      why: 'The first Euler step in Differential Equations is a local linear prediction. More accurate methods still need the time, state and step size to agree.',
      url: '/courses/diffeq/01',
      steps: [
        text('For y′ = t − y, take y(1) = 3 and a step of 0.1 in dimensionless time. The initial slope is −2.'),
        text('The predicted increment is −0.2. Adding it to the old value gives 2.8 at t = 1.1.'),
        text('A second step would use the updated slope 1.1 − 2.8 = −1.7. Holding the first slope for both steps changes the calculation.')
      ]
    },
    checks: [
      decide('Take one forward Euler step for y′ = −2y from y = 4 using step size 0.25. Which update uses the specified method?',
        [['4 + 0.25(−2 × 4)', 'Forward Euler uses the old value to evaluate the slope.'],
         ['4/(1 + 2 × 0.25)', 'This solves a step with the slope taken at the new value.'],
         ['4 exp(−2 × 0.25)', 'This gives the exact decay, which need not equal the one-step approximation.']],
        0, 'Write the increment as step size times the starting slope.',
        [text('The starting slope is −8. Over a quarter step the predicted increment is −2.'),text('The forward Euler value is 4 − 2 = 2.')],
        'The exact value is about 2.43. The tangent lies below this decreasing, upward-curving exponential.'),
      numerical('For y′ = t + y and y(0) = 1, take two forward Euler steps of size 0.2. What is the computed value at t = 0.4?',
        'Computed state', '', 1.48, 0.0001, 'Update the time and the state before finding the second slope.',
        [text('The first slope is 1, giving y₁ = 1 + 0.2 = 1.2.'),
         text('The second slope is 0.2 + 1.2 = 1.4. Add 0.2 × 1.4 to 1.2 to get 1.48.')],
        'One long step would give 1.4. Two steps rise farther because the second slope is steeper.',
        [[1.4, 'Holding the first slope for the whole interval gives 1.4.'], [1.44, 'Using the new state but keeping t at zero gives 1.44.']])
    ]
  }
] satisfies Entry[]
