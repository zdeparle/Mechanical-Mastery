import drawing from '../../figures/labs/computing/08'
import {withWords} from '../../unitWords'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'How can two clocks appear to have zero jitter?',
  question:
    'Two loggers timestamp the same events with a large difference in clock origins. A report claims zero spread after subtracting two moments. Does the raw record support that claim?',
  predict:
    'Predict what happens to a true timing spread if the same whole second is added to every offset. Explain why a floating-point implementation might fail that test.',
  context: [
    t(
      'Each row contains two timestamps for one event. Assume simultaneous input at the two channels and exact integer nanosecond ticks. Define d as logger B minus logger A. Estimate a constant origin difference b from the first eight rows only.',
    ),
    t(
      'For this finite record use the population divisor n. The root mean square of the deviations d − b measures calibration spread. An algebraically equivalent calculation subtracts two large numbers when b is the calibration mean.',
      String.raw`s^2=\frac1n\sum_{j=1}^n(d_j-b)^2=\frac{\sum_j d_j^2}{n}-b^2`,
    ),
    t(
      'Preserve integer differences before converting to floating point. Ordinary binary64 numbers near 10¹⁸ are separated by 128, while the variance of interest can be a few ns². On the reserved events keep b fixed and require every corrected timestamp difference to have magnitude at most 8 ns.',
    ),
  ],
  record: {
    title: 'Matched timestamps from two synthetic loggers',
    method:
      'The synthetic timestamps combine a shared event schedule, a fixed clock-origin shift and integer timing perturbations. There is no extra rounding beyond the supplied ticks. Use rows 1 through 8 to estimate b. Reserve rows 9 through 12 for testing the frozen correction.',
    columns: ['Event ID', 'A (ns)', 'B (ns)'],
    rows: [
      [1, 10000, 1000009997],
      [2, 20000, 1000020001],
      [3, 30000, 1000030002],
      [4, 40000, 1000040000],
      [5, 50000, 1000050003],
      [6, 60000, 1000059998],
      [7, 70000, 1000069999],
      [8, 80000, 1000080000],
      [9, 90000, 1000090007],
      [10, 100000, 1000100009],
      [11, 110000, 1000109993],
      [12, 120000, 1000119991],
    ],
  },
  tasks: [
    withWords(num(
      'Using only the eight calibration events, find the mean of B minus A in nanoseconds.',
      'Origin difference',
      'ns',
      1e9,
      0.0001,
      'Subtract the two timestamps within each event before averaging across events.',
      [
        t('The offsets relative to one billion ns are −3, +1, +2, 0, +3, −2, −1 and 0 ns.'),
        t('Those deviations sum to zero. The mean origin difference is exactly 1000000000 ns.'),
      ],
      'Applying the correction translates the mean difference to zero without changing the spread.',
      [[-1e9, 'The requested offset is B minus A. The sign reverses when applying it as a correction to B.']],
    )),
    num(
      'Compute the calibration RMS spread about that mean to three decimals using the centered values.',
      'Calibration spread',
      'ns',
      Math.sqrt(3.5),
      0.00055,
      'Sum squared residuals first. Use eight as the divisor in this finite-record calculation.',
      [
        t('The squared deviations total 28 ns². Dividing by eight yields 3.5 ns².'),
        t(
          'The RMS spread is √3.5 ≈ 1.871 ns. Direct subtraction of rounded uncentered moments may instead give zero.',
        ),
      ],
      'A nonconstant list cannot have exactly zero variance.',
      [
        [0, 'Check whether the uncentered moment lost the small increment when represented near 10¹⁸.'],
        [2, 'Dividing by seven estimates sample variance. The specified record statistic uses eight.'],
      ],
    ),
    num(
      'Apply the frozen correction to the last four events. Find their RMS residual about the calibration mean to three decimals.',
      'Reserved RMS',
      'ns',
      Math.sqrt(65),
      0.00055,
      'Form the signed residual for each reserved row before squaring.',
      [
        t('The residuals are +7, +9, −7 and −9 ns. Their squared sum is 260 ns².'),
        t('Divide by four and take the square root to obtain √65 ≈ 8.062 ns.'),
      ],
      'The mean signed residual is zero even though large errors remain.',
      [[0, 'Signed cancellation cannot measure the size of deviations.']],
    ),
    decide(
      'Can the correction be accepted under the reserved-event rule?',
      [
        [
          'Yes, the signed mean is zero.',
          'The rule applies to each event and large opposite errors can cancel in the mean.',
        ],
        [
          'No, two reserved events exceed the permitted magnitude.',
          'The +9 and −9 ns errors both exceed 8 ns.',
        ],
        [
          'Yes, the pooled RMS of all twelve events is below 8 ns.',
          'The pooled statistic answers a different question and mixes calibration with verification.',
        ],
      ],
      1,
      'Compare absolute residuals with the bound one event at a time.',
      [
        t('Events 10 and 12 fail. The other two reserved events have magnitude 7 ns.'),
        t(
          'Report the failed check. This short record does not distinguish drift, changing jitter or a channel timing fault.',
        ),
      ],
      'The RMS of all twelve residuals is about 4.899 ns, illustrating why the pooled number cannot replace the requirement.',
    ),
  ],
  report: assignment(
    'Write a regression test for the timing library',
    'Show a failing uncentered computation and a stable replacement. Require invariance under a shared shift of all offsets and preservation of the individual-event screen.',
    [
      'Calculate both squared spreads from the calibration record.',
      'Repeat after subtracting one billion ns before squaring.',
      'Report which reserved IDs fail and what remains unknown about their cause.',
    ],
    [
      python(
        'Use exact integer sums before the divisions. Predict which mean square loses the small offset when divided into binary64.',
        `d = [1000000000+k for k in [-3,1,2,0,3,-2,-1,0]]
def variance(v):
    return sum(x*x for x in v)/len(v) - (sum(v)/len(v))**2
z = [x-1000000000 for x in d]
print(variance(d), variance(z), sum(x*x for x in z)/len(z))`,
        '0.0 3.5 3.5',
        'The uncentered second moment rounds to the same binary64 value as the squared mean. The shifted data preserve the 3.5 ns² difference.',
      ),
      t(
        'For a general implementation subtract an integer reference before conversion and compute the mean and squared deviations on the shifted values. Test a constant record, these nonconstant offsets and a translated copy.',
      ),
      t(
        'Retain the two failing IDs 10 and 12. Compare a longer synchronized reference sequence across the two channels to distinguish isolated deviations from time-dependent behavior.',
      ),
    ],
  ),
  readings: [
    reading(
      'Python tutorial · Floating-point arithmetic',
      'https://docs.python.org/3/tutorial/floatingpoint.html',
      'Relate binary precision and representable spacing to subtraction of nearly equal values.',
    ),
    reading(
      'Python standard library · isclose and fsum',
      'https://docs.python.org/3/library/math.html',
      'Inspect accurate summation and distinguish error in a sum from rounding that occurs during a later division.',
    ),
  ],
} satisfies Investigation
