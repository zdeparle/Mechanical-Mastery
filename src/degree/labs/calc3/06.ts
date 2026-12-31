import drawing from '../../figures/labs/calc3/06'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Divide flow between two coupled branches',
  question:
    'A process needs a fixed total flow. Does splitting the demand equally minimize loss, or should one branch operate at its permitted limit?',
  predict:
    'Predict how a penalty proportional to the product of two branch flows changes the appeal of an equal split. State how a branch limit can move the minimum away from a stationary point.',
  context: [
    t(
      'Let x and y be nonnegative branch flows entered numerically in L/min. The loss meter includes a constant operating load and a quadratic response. Calibration can vary the total freely. During the requested service x + y = 6, with x at most 3.5 and y at most 5 L/min.',
    ),
    t(
      'Use the supplied polynomial family for power in watts. Determine the constant and squared terms from the zero and single-branch trials. Use the mixed calibration trial for c.',
      String.raw`P=P_0+a x^2+b y^2+cxy`,
    ),
    t(
      'Find the stationary point along the equality by setting the two partial derivatives equal. Enforce both capacity bounds and check the restricted curvature and endpoints. Require predicted loss at most 71 W and absolute residual at each independent check no larger than 0.25 W.',
    ),
  ],
  record: {
    title: 'Operating load by branch allocation',
    method:
      'The synthetic calibration points use exact values of a quadratic loss model. Check rows include small constructed deviations and are rounded to 0.1 W. Flow settings are exact. Fit only the rows flagged 0, then use the rows flagged 1 to check transfer to the required total.',
    columns: ['x (L/min)', 'y (L/min)', 'Loss (W)', 'Check'],
    rows: [
      [0, 0, 10, 0],
      [2, 0, 18, 0],
      [0, 2, 22, 0],
      [2, 2, 38, 0],
      [1, 5, 97.2, 1],
      [3, 3, 73.1, 1],
      [3.5, 2.5, 70.6, 1],
    ],
  },
  tasks: [
    num(
      'Estimate the coefficient c from the four calibration points. Enter its numerical value in W per (L/min)².',
      'Mixed coefficient',
      'W/(L/min)²',
      2,
      0.0005,
      'Remove the common offset once and the two separate branch increments from the mixed trial.',
      [
        t(
          'The zero trial gives 10 W. The branch increments at flow 2 are 8 and 12 W, yielding a = 2 and b = 3.',
        ),
        t(
          'The mixed trial adds 38 − 10 − 8 − 12 = 8 W beyond those contributions. Divide by xy = 4 to get c = 2.',
        ),
      ],
      'Reconstruction gives 10 + 8 + 12 + 8 = 38 W.',
      [[8, 'This is the mixed contribution in the calibration trial. Divide it by the flow product.']],
    ),
    num(
      'Ignore the two upper limits temporarily and impose only x + y = 6. Find the stationary x value along that line.',
      'Stationary branch x',
      'L/min',
      4,
      0.0005,
      'A feasible movement raises x and lowers y by the same amount. Its first derivative is Pₓ − Pᵧ.',
      [
        t('The partial derivatives are 4x + 2y and 6y + 2x. Equating them gives 2x = 4y.'),
        t('The total then requires 3y = 6. This gives y = 2 and x = 4 L/min.'),
      ],
      'The stationary x exceeds the installed capacity and cannot be selected directly.',
      [[3, 'An equal split ignores the different squared-flow coefficients.']],
    ),
    num(
      'With the actual capacities enforced, find the smallest modeled loss over all permissible continuous splits.',
      'Constrained minimum',
      'W',
      70.75,
      0.005,
      'Replace y with 6 − x and complete the square before selecting a feasible point.',
      [
        t(
          'The restricted polynomial is 70 + 3(x − 4)². The y cap requires x ≥ 1, while the x cap requires x ≤ 3.5.',
        ),
        t(
          'The function decreases over this interval. Its minimum at x = 3.5 and y = 2.5 is 70 + 3·0.5² = 70.75 W.',
        ),
      ],
      'At the opposite endpoint x = 1 the model gives 97 W.',
      [[70, 'This minimum belongs to the larger domain with no upper branch limits.']],
    ),
    decide(
      'Does the bounded candidate satisfy the specified model and record screen?',
      [
        [
          'No, the two partial derivatives differ at the candidate.',
          'At an active capacity bound the equality-only stationary condition need not hold.',
        ],
        [
          'No, readings elsewhere exceed the ceiling.',
          'The power ceiling concerns the chosen setting. The other checks test prediction error.',
        ],
        [
          'Yes, the record checks corroborate a feasible candidate.',
          'The active bound determines the feasible optimum and the largest displayed residual is 0.20 W.',
        ],
      ],
      2,
      'Use measured minus predicted at the three withheld splits. Apply the power condition to the chosen split.',
      [
        t('Check residuals are +0.20, +0.10 and −0.15 W. All absolute values are within 0.25 W.'),
        t(
          'The choice at 3.5 and 2.5 L/min has modeled loss 70.75 W and indicated loss 70.6 W. Both are below 71 W.',
        ),
      ],
      'This is a screen on the stated model and specific records. A capacity change or a different total flow requires a new analysis.',
    ),
  ],
  report: assignment(
    'Assess a tighter branch cap',
    'The supplier now proposes a maximum x of 3.3 L/min. Keep the y limit and total unchanged. Apply the same 71 W model ceiling before recommending acceptance.',
    [
      'Show why the active endpoint remains optimal.',
      'Calculate the revised loss and the smallest x capacity that makes the ceiling attainable.',
      'Explain which original check lies outside the new hardware limit and how to collect relevant new evidence in a future study.',
    ],
    [
      t(
        'The derivative of the restricted polynomial is 6(x − 4), still negative over the new interval 1 through 3.3. The revised optimum is x = 3.3 and y = 2.7.',
      ),
      t(
        'Loss becomes 70 + 3·0.7² = 71.47 W. The cap must reach at least 4 − 1/√3 ≈ 3.423 L/min. Decline the proposed reduction under the stated criterion.',
      ),
      t(
        'The prior check at x = 3.5 is outside the revised capacity. A new independent record near the allowed upper endpoint would test transfer of the loss law to that configuration.',
      ),
    ],
  ),
  readings: [
    reading(
      'OpenStax Calculus Volume 3, 4.8 · Lagrange Multipliers',
      'https://openstax.org/books/calculus-volume-3/pages/4-8-lagrange-multipliers',
      'Relate the equality-constrained stationary condition to gradients of loss and total flow.',
    ),
    reading(
      'OpenStax Calculus Volume 3, 4.7 · Maxima/Minima Problems',
      'https://openstax.org/books/calculus-volume-3/pages/4-7-maxima-minima-problems',
      'Compare interior candidates with feasible boundary points when seeking an absolute minimum.',
    ),
  ],
} satisfies Investigation
