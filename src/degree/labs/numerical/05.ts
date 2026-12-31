import drawing from '../../figures/labs/numerical/05'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Which pump command survives a bounded root search?',
  question:
    'The test stand needs a 12.000 kPa pressure drop. Can a solver respect the measured bracket and produce a usable command when the drive accepts only hundredths of a litre per minute?',
  predict:
    'A steepening pressure curve brackets the target. Starting at the lower pressure, will a tangent estimate tend to overshoot or undershoot the crossing? Explain before looking at the log.',
  context: [
    t(
      'Use q in L/min and p in kPa. The calibration model on 1 to 5 L/min is p = a q + b q³. Infer a and b from the rows at 1 and 2. Check the other whole-number settings and form the tightest whole-number sign bracket.',
    ),
    t(
      'For f = p − 12, start Newton at the left endpoint. Replace any proposal outside the current bracket by its midpoint. Update the sign bracket after each accepted value.',
      String.raw`q_{\rm trial}=q-\frac{a q+b q^3-12}{a+3b q^2}`,
    ),
    t(
      'Stop the continuous search when the absolute pressure residual is below 0.010 kPa. Round the resulting flow to the nearest 0.01 L/min. Accept a command only if its independent pressure reading is within 0.025 kPa of the 12.000 kPa target. Report signed error as the reading minus the target.',
    ),
  ],
  record: {
    title: 'Bench curve and drive check',
    method:
      'Synthetic whole-number settings use an exact cubic law. Three separate drive checks include small offsets, rounded to 0.001 kPa. Hold out the last three rows until the continuous solve is complete.',
    columns: ['Flow (L/min)', 'Drop (kPa)'],
    rows: [
      [1, 2.25],
      [2, 6],
      [3, 12.75],
      [4, 24],
      [5, 41.25],
      [2.9, 11.898],
      [2.91, 11.978],
      [2.92, 12.066],
    ],
  },
  tasks: [
    num(
      'Determine the cubic coefficient b using the two lowest whole-number settings.',
      'Cubic coefficient',
      'kPa/(L/min)³',
      0.25,
      0.0001,
      'Divide pressure by flow and take a slope against flow squared.',
      [
        t('At q = 1 and 2 the ratios p/q are 2.25 and 3.00. The squared flows differ by 3.'),
        t(
          'Their ratio change gives b = 0.75/3 = 0.25. The intercept is a = 2. The other whole-number predictions are 12.75, 24 and 41.25 kPa.',
        ),
      ],
      'The positive slope of pressure throughout the bracket gives a unique crossing.',
      [[0.75, 'The two ratios differ by 0.75. Divide by the change of q squared.']],
    ),
    num(
      'Compute the first Newton proposal before any bracket safeguard.',
      'Raw proposal',
      'L/min',
      3.2,
      0.0005,
      'The last whole-number point below the target is the starting value. Use the derivative there.',
      [
        t(
          'Pressure increases through 12 kPa between q = 2 and 3. At 2 the residual is −6 kPa and the slope is 5 kPa per L/min.',
        ),
        t('Adding 6/5 gives 3.2 L/min. The rule rejects that value because it lies above 3.'),
      ],
      'The first accepted value must therefore be the midpoint, 2.5 L/min.',
      [[2.5, 'This is the safeguarded value. Find the tangent proposal before replacing it.']],
    ),
    num(
      'Continue the safeguarded search. Give the first accepted iterate meeting the continuous residual criterion to five decimal places.',
      'Continuous stop',
      'L/min',
      2.91297948587443,
      0.0000055,
      'Use full precision through the iterations and stop at the first qualifying residual.',
      [
        t(
          'At 2.5 the residual is −3.09375 kPa. The next accepted flow is 2.96261682 with a +0.42603 kPa residual.',
        ),
        t(
          'A further update gives 2.91297949 L/min. Its residual of +0.00544 kPa is below 0.010 kPa, so report 2.91298 L/min.',
        ),
      ],
      'The exact root lies just below this estimate. Stopping accuracy and drive resolution are separate requirements.',
      [[2.91233, 'That value comes from continuing to a tighter root. Follow the stated first-stop rule.']],
    ),
    decide(
      'What should the drive file contain?',
      [
        [
          '2.91 L/min with a recorded pressure discrepancy of −0.022 kPa.',
          'The rounded command meets the separate drive gate on the held record.',
        ],
        [
          '2.91298 L/min because the small numerical residual guarantees the reading.',
          'The controller cannot accept that resolution and the residual concerns the model.',
        ],
        [
          '2.92 L/min to avoid falling short of the target.',
          'The acceptance band is two-sided. A positive error of 0.066 kPa is outside it.',
        ],
      ],
      0,
      'Inspect the held measured drop for the nearest permitted command.',
      [
        t(
          'The first qualifying iterate rounds to 2.91. Its measured drop of 11.978 kPa leaves an absolute discrepancy of 0.022 kPa.',
        ),
        t('The other two recorded settings miss by 0.102 and 0.066 kPa. Neither qualifies.'),
      ],
      'A reading rounded by up to 0.0005 kPa cannot erase the remaining 0.003 kPa margin.',
    ),
  ],
  report: assignment(
    'Document the stopping rule',
    'Deliver a reproducible search trace and decide whether tightening only the numerical residual to 0.00001 kPa would change the tested command.',
    [
      'Record a bracket rejection and the accepted residuals.',
      'Show the first tighter stop and rounded command.',
      'Compare model pressure, observed pressure and acceptance margin at that command.',
    ],
    [
      t(
        'The 3.2 proposal is replaced by 2.5. Subsequent accepted values stay in the bracket. This trace prints accepted flows and signed residuals.',
      ),
      python(
        'Retain the sign bracket while refining.',
        `lo, hi = 2.0, 3.0
q = lo
def f(x):
    return 2*x + 0.25*x**3 - 12
for _ in range(12):
    x = q - f(q)/(2 + 0.75*q*q)
    q = x if lo < x < hi else (lo + hi)/2
    print(round(q, 7), round(f(q), 7))
    if abs(f(q)) < 1e-5:
        break
    if f(q) < 0:
        lo = q
    else:
        hi = q`,
        `2.5 -3.09375
2.9626168 0.4260285
2.9129795 0.005444
2.9123286 9e-07`,
        'The next step reaches the tighter tolerance at 2.9123286. Rounding still gives 2.91 L/min.',
      ),
      t(
        'The command predicts 11.98054 kPa and gives 11.978 kPa in the record. The 0.003 kPa margin belongs to the observed gate. Repetition would be needed to estimate run-to-run variation.',
      ),
    ],
  ),
  readings: [
    reading(
      'Driscoll & Braun · Newton’s method',
      'https://fncbook.com/python/newton/',
      'Connect the tangent estimate to the slope of the residual function.',
    ),
    reading(
      'University of Illinois CS 357 · Solving nonlinear equations',
      'https://cs357.cs.illinois.edu/textbook/notes/solve_nd.html',
      'Review how sign changes constrain a continuous root.',
    ),
  ],
} satisfies Investigation
