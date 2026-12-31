import drawing from '../../figures/labs/statistics/13'
import type { Investigation } from '../types'
import { text as t, numerical as num, decide, assignment, reading } from '../../instruction'
export default {
  drawing,
  title: 'Should the coating study buy more batches or more coupons?',
  question:
    'A lab can measure 24 coupons next month. Which allocation estimates the long-run process mean more precisely when coupons from the same cure share a batch effect?',
  predict:
    'Two coupons cured together may be very similar. Predict when measuring another coupon in that batch would contribute less information than sampling a new batch.',
  context: [
    t(
      'Each row represents an independent random batch. Three distinct coupons are measured once per batch. Model thickness as a common mean plus an independent random batch effect and an independent coupon residual, each with zero mean and constant variance.',
    ),
    t(
      'Use the first six batches. With m = 3 coupons each, estimate residual variance W by pooling within-batch squared deviations over 6(m − 1) degrees of freedom. Estimate batch variance B from the sample variance of the six batch means.',
      String.raw`\widehat B=s^2_{\rm means}-\frac{\widehat W}{m},\qquad \widehat{\mathrm{Var}}(\bar Y)=\frac{\widehat B}{b}+\frac{\widehat W}{bm}`,
    ),
    t(
      'Two future plans fit the same budget. Plan A samples b = 8 batches with m = 3 coupons. Plan B samples 12 batches with 2 coupons each. Choose the smaller estimated standard error if it is at most 1.30 μm. Keep at least two coupons in every batch.',
    ),
  ],
  record: {
    title: 'Cured coating thickness on distinct coupons',
    method:
      'Synthetic batch shifts and coupon deviations in integer micrometres. Treat printed numbers as the observations. Reserve batches 7 and 8 for a check of the estimated within-batch scatter.',
    columns: ['Batch', 'Coupon 1 (μm)', 'Coupon 2 (μm)', 'Coupon 3 (μm)'],
    rows: [
      [1, 74, 76, 75],
      [2, 76, 75, 77],
      [3, 79, 78, 77],
      [4, 81, 83, 82],
      [5, 84, 85, 83],
      [6, 86, 84, 85],
      [7, 77, 81, 79],
      [8, 82, 81, 80],
    ],
  },
  tasks: [
    num(
      'Estimate the common within-batch residual variance W.',
      'Residual variance',
      'μm²',
      1,
      0.0005,
      'Use each row mean as the center when computing the residual sum of squares.',
      [
        t('Every calibration row has deviations −1, 0 and +1 μm in some order. Each contributes 2 μm².'),
        t('Divide 12 μm² by 6 × (3 − 1) = 12 degrees of freedom to obtain 1 μm².'),
      ],
      'Pooling the six unbiased row variances gives the same result for a balanced record.',
      [[2 / 3, 'Estimating six separate row means leaves twelve within-batch degrees of freedom.']],
    ),
    num(
      'Estimate the variance B attributable to batch effects alone.',
      'Batch variance',
      'μm²',
      53 / 3,
      0.00055,
      'Subtract the contribution of averaged residuals from the sample variance of the row means.',
      [
        t(
          'The row means 75, 76, 78, 82, 84 and 85 μm average 80 μm. Their squared deviations sum to 90 μm². Dividing by five gives 18 μm².',
        ),
        t('The mean of three residuals contributes 1/3 μm², leaving 17.667 μm² for the batch effect.'),
      ],
      'Three times the variance of the row means gives a between-batch mean square of 54 μm².',
      [[18, 'The batch means still contain an average of three coupon residuals.']],
    ),
    num(
      'Estimate the standard error of the overall mean under plan B.',
      'Plan B standard error',
      'μm',
      Math.sqrt((53 / 3 + 0.5) / 12),
      0.00055,
      'The independent units for the batch term are the twelve cures. All 24 coupons contribute to the residual term.',
      [
        t('The variance estimate is (53/3)/12 + 1/24 = 1.513889 μm².'),
        t('Its square root is 1.2304 μm, below the planning threshold.'),
      ],
      'If all 24 coupons came from independent batches the estimated standard error would be about 0.882 μm.',
      [
        [
          Math.sqrt((53 / 3 + 1) / 24),
          'Two coupons share each batch effect. Dividing that contribution by 24 overstates the information.',
        ],
      ],
    ),
    decide(
      'What is the defensible recommendation using the six calibration batches?',
      [
        [
          'Choose A because it has three coupons per batch.',
          'A smaller within-batch contribution per mean comes with fewer independent batches.',
        ],
        [
          'Choose B because more independent cures reduce the estimated standard error.',
          'Its estimated standard error meets the threshold while A gives 1.50 μm. The variance components are estimates.',
        ],
        [
          'Treat the two plans as equivalent because both measure 24 coupons.',
          'The independent batch term changes with the number of distinct cures.',
        ],
      ],
      1,
      'Compare the batch term first. The residual contribution to the overall variance is the same for both plans.',
      [
        t('Plan A has estimated variance (53/3 + 1/3)/8 = 2.25 μm². Its standard error exceeds 1.30 μm.'),
        t(
          'Plan B reduces batch sampling error. The expected advantage depends on independent, representative batches.',
        ),
      ],
      'With zero batch variance the same total coupon count would give equal predicted precision.',
    ),
  ],
  report: assignment(
    'Challenge the sampling plan',
    'Compute the pooled within-batch variance of the two reserved batches alone. Replace W with that value while keeping the original B estimate fixed for sensitivity analysis. Then solve for the largest W consistent with plan B’s threshold.',
    [
      'Show the two held residual sums and degrees of freedom.',
      'Recalculate the plan B standard error at the revised W.',
      'Solve the W limit and recommend a check on the random batch model.',
    ],
    [
      t(
        'Row 7 has deviations −2, +2 and 0 μm. Row 8 has +1, 0 and −1 μm. Their combined 10 μm² over four degrees of freedom gives W = 2.5 μm².',
      ),
      t(
        'At fixed B the revised variance is (53/3)/12 + 2.5/24 = 1.576389 μm², yielding 1.256 μm standard error. The planning choice survives.',
      ),
      t(
        'Solving B/12 + W/24 ≤ 1.30² gives W ≤ 392/75 μm², so 5.226 μm² clears the limit while 5.227 μm² just exceeds it. Check for drift or shared cure conditions across successive batches. These two held batches alone do not establish a stable variance.',
      ),
    ],
  ),
  readings: [
    reading(
      'NIST · Variance components',
      'https://www.itl.nist.gov/div898/handbook/prc/section4/prc44.htm',
      'Use expected mean squares to separate within-group variation from a random group effect.',
    ),
  ],
} satisfies Investigation
