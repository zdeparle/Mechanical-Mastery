import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  title: 'Can a zero check miss a drifting scale?',
  question:
    'A length comparator repeats closely on two standards. Its operator proposes a single offset adjustment. Does the time-ordered record support that remedy?',
  predict:
    'Suppose the instrument scale stretches about its midpoint. Predict what happens to the difference of errors on two separated standards and what a midpoint check might miss.',
  context: [
    t(
      'Two stable standards have reference lengths 20 and 80 mm. Each row gives two repeat errors at each length in μm, defined as indicated minus reference. Conditions and operator are fixed. Treat the standards as exact for this check.',
    ),
    t(
      'Average the two errors at each length within a session. Form the span error D as upper mean error minus lower mean error. It rejects any additive error shared within that session. For estimating scale change only, assume an affine error between the two lengths.',
      String.raw`D=\bar e_{80}-\bar e_{20},\qquad e(\ell)=\bar e_{20}+D\frac{\ell-20}{60}`,
    ),
    t(
      'Use sessions 1 through 6 as a provisional baseline. Compute the sample mean and sample standard deviation of D. Freeze the limits at mean ± three sample standard deviations. Flag a later session only if D lies outside this interval. These limits are for a stability check, separate from part tolerances.',
    ),
  ],
  record: {
    title: 'Signed errors on a short and a long standard',
    method:
      'Synthetic errors with repeat variation and session-dependent offsets. Use the printed micrometres as observed. Columns A and B are repeat contacts, all by one operator. Hold out sessions 7 through 9 in time order.',
    columns: ['Session', '20 A (μm)', '20 B (μm)', '80 A (μm)', '80 B (μm)'],
    rows: [
      [1, 0, 2, -2, 0],
      [2, -2, 0, -2, 0],
      [3, -1, 1, 0, 2],
      [4, -1, 1, -2, 0],
      [5, -2, 0, 0, 2],
      [6, 0, 2, 0, 2],
      [7, -2, 0, 1, 3],
      [8, -3, -1, 2, 4],
      [9, -4, -2, 2, 4],
    ],
  },
  tasks: [
    num(
      'Compute the sample standard deviation of the six baseline span errors.',
      'Baseline span scatter',
      'μm',
      Math.SQRT2,
      0.00055,
      'Calculate one difference of means per session, in time order. Use five degrees of freedom.',
      [
        t('The six signed span errors are −2, 0, +1, −1, +2 and 0 μm. Their mean is zero.'),
        t('The squared sum is 10 μm². Dividing by five and taking the square root gives 1.414 μm.'),
      ],
      'A constant adjustment to all four contacts of a session would leave its span error unchanged.',
      [
        [
          Math.sqrt(10 / 6),
          'The center was estimated from these six baseline sessions. Use a sample variance.',
        ],
      ],
    ),
    num(
      'Find the positive upper limit for this provisional span chart.',
      'Upper limit',
      'μm',
      3 * Math.SQRT2,
      0.00055,
      'Keep the unrounded baseline scatter. Each plotted point is already one session span error.',
      [
        t('The center is zero and one baseline standard deviation is √2 μm.'),
        t('The upper limit is 3√2 = 4.243 μm. The lower limit is its negative.'),
      ],
      'Dividing by √6 would target a mean of six sessions, a different monitored quantity.',
      [
        [
          Math.sqrt(3),
          'This uses uncertainty in the six-session average. The check monitors one new session at a time.',
        ],
      ],
    ),
    num(
      'At the first flagged session, estimate the fractional change in scale across the standards. Report parts per million.',
      'Scale error in ppm',
      '',
      250 / 3,
      0.0055,
      'Divide D by the 60 mm reference separation after expressing both lengths in the same unit.',
      [
        t('The reserved spans are +3, +5 and +6 μm. Session 8 is first outside the frozen limits.'),
        t('An excess of 5 μm on 60,000 μm gives 5/60,000 × 10⁶ = +83.33 parts per million.'),
      ],
      'At that session the measured span is 60.005 mm.',
      [[62.5, 'The comparison spans 60 mm between standards. The upper standard’s length is 80 mm.']],
    ),
    decide(
      'Which response follows from the span check?',
      [
        [
          'Offset the instrument by the average error and restart the chart.',
          'Subtracting the same constant from both lengths cannot reduce their error difference.',
        ],
        [
          'Investigate length-dependent behavior and verify with independent standards before using a new correction.',
          'Two successive span errors exceed the frozen limit while the repeat spreads stay similar.',
        ],
        [
          'Mark every production part since session 7 as undersized.',
          'The chart is evidence about the measurement process. No part measurements or size acceptance limits are supplied.',
        ],
      ],
      1,
      'Compare each pair’s internal spread with the difference between the two standards.',
      [
        t(
          'Each pair of contacts differs by 2 μm throughout. That repeat pattern coexists with increasing span error.',
        ),
        t(
          'Investigate the two standards, environment and comparator response separately. Repeated contact alone cannot distinguish these sources.',
        ),
      ],
      'A six-session baseline gives provisional limits. It cannot establish a precise long-run false alarm rate.',
    ),
  ],
  report: assignment(
    'Design a third-standard check',
    'At session 9, predict errors at 35 and 50 mm using the affine model. Then suppose the comparator is zeroed on the 20 mm standard. Recalculate errors at 35, 50 and 80 mm and propose an independent check.',
    [
      'List baseline limits and the first signal.',
      'Compare both error profiles and identify any hidden issue at the midpoint.',
      'Describe what a third standard can test and what remains unknown.',
    ],
    [
      t(
        'Baseline limits are about ±4.243 μm and the first flag is session 8. At session 9 the endpoint mean errors are −3 and +3 μm.',
      ),
      t(
        'The unadjusted predictions at 35 and 50 mm are −1.5 and 0 μm. Zeroing at 20 mm adds 3 μm everywhere. The adjusted errors at 35, 50 and 80 mm become +1.5, +3 and +6 μm.',
      ),
      t(
        'A midpoint reading alone could look perfect before adjustment. Check an independent 35 mm reference against the predicted value as a test for curvature. A single added check cannot establish linearity over the entire range.',
      ),
    ],
  ),
  readings: [
    reading(
      'NIST · Shewhart control chart',
      'https://www.itl.nist.gov/div898/handbook/mpc/section2/mpc221.htm',
      'Review the difference between a historical process baseline and a later control observation.',
    ),
    reading(
      'NIST · Gauge repeatability and reproducibility studies',
      'https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc4.htm',
      'Separate repeatability at one point from stability over time and across the measurement range.',
    ),
  ],
} satisfies Investigation
