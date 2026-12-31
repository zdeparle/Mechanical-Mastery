import drawing from '../../figures/labs/statistics/05'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading, python } from '../../instruction'
export default {
  drawing,
  title: 'Can two noisy supports weigh a quiet load?',
  question:
    'A reference platform rests on two force cells. Individual readings swing by tens of newtons when the load shifts. Should the designer budget that same scatter for the total?',
  predict:
    'A fixed weight moves toward the right support. Predict the sign of the covariance between the reactions and its effect on their sum.',
  context: [
    t(
      'The supported weight is 800 N in every trial. Upward reaction readings L and R are positive. Both cells sample simultaneously. Small readout differences are present. The quantity reported by the platform is L + R.',
    ),
    t(
      'Estimate sample variances and covariance across the first six placements using denominator n − 1. Work with deviations from each channel’s own sample mean. Keep every placement paired.',
      String.raw`s^2_{L+R}=s_L^2+s_R^2+2s_{LR},\qquad s_{LR}=\frac{\sum_i(L_i-\bar L)(R_i-\bar R)}{n-1}`,
    ),
    t(
      'For a provisional platform check, require sample standard deviation of the sum no greater than 2 N across the first six placements and absolute error no greater than 3 N at each of two held placements. No distributional model is required.',
    ),
  ],
  record: {
    title: 'Concurrent force readings at eight placements',
    method:
      'Synthetic reaction pairs with load transfer and small additive errors. Use integer newtons exactly as logged. Keep placements 7 and 8 out of all sample moment estimates.',
    columns: ['Placement', 'L (N)', 'R (N)'],
    rows: [
      [1, 370, 431],
      [2, 380, 418],
      [3, 390, 411],
      [4, 410, 391],
      [5, 420, 378],
      [6, 430, 371],
      [7, 365, 437],
      [8, 435, 362],
    ],
  },
  tasks: [
    num(
      'What sample covariance links the two reaction readings over the six calibration placements?',
      'Covariance',
      'N²',
      -560,
      0.01,
      'Center each column on its own mean before multiplying the deviations by row.',
      [
        t(
          'Each channel averages 400 N. The first three deviation products are −930, −360 and −110 N². The next three are −90, −440 and −870 N².',
        ),
        t('The sum is −2800 N². Dividing by five gives −560 N².'),
      ],
      'The signs reflect transfer of load from one support to the other.',
      [
        [
          -2800 / 6,
          'Use the sample denominator. Both channel means were estimated from the six paired records.',
        ],
      ],
    ),
    num(
      'What scatter would a budget that incorrectly assumes independent reactions predict for the sum? Report one sample standard deviation.',
      'Independent budget',
      'N',
      Math.sqrt(1122.4),
      0.0055,
      'Discard just the covariance term and retain the observed channel variances.',
      [
        t(
          'The centered sums of squares are 2800 and 2812 N². With denominator five these yield sample variances of 560 and 562.4 N².',
        ),
        t('An independent sum would have variance 1122.4 N², or standard deviation 33.50 N.'),
      ],
      'This hypothetical budget retains load transfer as a source of scatter in each channel.',
      [[1122.4, 'The sum of the two variances is still in squared newtons.']],
    ),
    num(
      'Restore the measured covariance. What is the sample standard deviation of the reported total?',
      'Paired scatter',
      'N',
      Math.sqrt(2.4),
      0.00055,
      'Keep both cross terms when squaring a sum of two deviations.',
      [
        t('With pairing the variance falls to 1122.4 + 2 × (−560) = 2.4 N².'),
        t(
          'Its square root is 1.549 N. Directly summing each pair gives deviations of +1, −2, +1, +1, −2 and +1 N.',
        ),
      ],
      'The deviations of the totals sum to zero, and their squared sum is 12 N².',
      [
        [
          Math.sqrt(562.4),
          'The variance of a sum includes twice the covariance. One copy leaves too much variation.',
        ],
      ],
    ),
    decide(
      'How should the platform result be recorded?',
      [
        [
          'The result passes when the measured pairs are retained.',
          'The paired scatter is small and both held errors meet the inclusive 3 N limit. A shared offset could still affect accuracy.',
        ],
        [
          'It fails because either support alone varies by more than 2 N.',
          'The specified reported quantity combines both supports in the same placement.',
        ],
        [
          'It passes for any future placement because the covariance was negative.',
          'A six-placement covariance estimate cannot establish the behavior of every possible future load.',
        ],
      ],
      0,
      'Compare each held sum with 800 N and distinguish an inclusive limit from a strict one.',
      [
        t('The final sums are 802 and 797 N, so the errors are +2 and −3 N.'),
        t(
          'Both are allowed. The calibration scatter also passes, provided the paired measurement arrangement is preserved.',
        ),
      ],
      'A common +2 N offset on each channel would shift every total by +4 N without changing its standard deviation.',
    ),
  ],
  report: assignment(
    'Specify timing for the two force channels',
    'Evaluate a data-logging fault that pairs each of the first six left readings with the following right reading, wrapping the sixth to the first. Compare scatter and mean with the correct pairing.',
    [
      'Give both six-reading totals or their signed errors.',
      'Compute the two means and sample standard deviations.',
      'Explain why a mean check alone misses this fault and specify a prevention.',
    ],
    [
      t(
        'Correct total errors are 1, −2, 1, 1, −2 and 1 N. The shifted pair errors become −12, −9, −19, −12, −9 and 61 N.',
      ),
      python(
        'Reassign the right channel by one placement and check the moments.',
        `from statistics import mean, stdev
left = [370, 380, 390, 410, 420, 430]
right = [431, 418, 411, 391, 378, 371]
for b in (right, right[1:]+right[:1]):
    totals = [x+y for x, y in zip(left, b)]
    print(mean(totals), round(stdev(totals), 3))`,
        `800 1.549
800 30.106`,
        'Both means are unchanged because every reading appears once. The time shift destroys cancellation.',
      ),
      t(
        'The shifted record fails the 2 N scatter gate. Preserve the placement identifier and reject mismatched channel pairs before computing totals or uncertainty.',
      ),
    ],
  ),
  readings: [
    reading(
      'NIST · Propagation of error',
      'https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm',
      'Look for the covariance terms that enter uncertainty propagation for a linear sum.',
    ),
  ],
} satisfies Investigation
